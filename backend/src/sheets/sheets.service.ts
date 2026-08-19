import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

// googleapis has huge type definitions that can stall tsc builds —
// load it lazily (runtime require) so builds stay fast.
// eslint-disable-next-line @typescript-eslint/no-var-requires
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { google } = require('googleapis');

/**
 * Google Sheets sync service (Volume 16 — see docs/google-sheets-setup.md)
 * ----------------------------------------------------------------------------
 * After every appointment create/status change, a row is appended/updated in
 * the clinic's Google Sheet. Uses a Google Cloud SERVICE ACCOUNT (server-side
 * auth — no OAuth popup, no user consent, fully automatic).
 *
 * Env vars (backend/.env):
 *   GOOGLE_SHEETS_ENABLED=true
 *   GOOGLE_SHEETS_CLIENT_EMAIL=heeva-sheets@xxx.iam.gserviceaccount.com
 *   GOOGLE_SHEETS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
 *   GOOGLE_SHEETS_SPREADSHEET_ID=1abc... (from the sheet URL)
 *
 * NEVER hardcode credentials. If unconfigured, all methods no-op safely.
 * ========================================================================== */

export const SHEET_HEADERS = [
  'Timestamp',
  'Booking Ref',
  'Patient Name',
  'Phone / WhatsApp',
  'Email',
  'Age',
  'Gender',
  'Service',
  'Date',
  'Time',
  'Status',
  'Source',
  'Reason',
  'Admin Notes',
];

@Injectable()
export class SheetsService {
  private readonly logger = new Logger('Sheets');
  private sheets: any = null; // googleapis sheets client
  private spreadsheetId: string | null = null;

  constructor(private prisma: PrismaService) {
    const enabled = process.env.GOOGLE_SHEETS_ENABLED === 'true';
    const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
    this.spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID || null;

    if (enabled && clientEmail && privateKey && this.spreadsheetId) {
      try {
        const auth = new google.auth.JWT(clientEmail, undefined, privateKey, [
          'https://www.googleapis.com/auth/spreadsheets',
        ]);
        this.sheets = google.sheets({ version: 'v4', auth });
        this.logger.log('Google Sheets enabled ✅');
      } catch (e) {
        this.logger.error('Google Sheets init failed:', (e as Error).message);
      }
    } else {
      this.logger.warn('Google Sheets NOT configured — set GOOGLE_SHEETS_* vars to enable');
    }
  }

  isEnabled(): boolean {
    return !!this.sheets && !!this.spreadsheetId;
  }

  /** Ensure a header row exists (called on first sync/test). */
  private async ensureHeaders(): Promise<void> {
    if (!this.sheets || !this.spreadsheetId) return;
    try {
      const res = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: 'A1:N1',
      });
      const firstRow = res.data.values?.[0] || [];
      const hasHeaders = firstRow.length > 0 && firstRow[0] === SHEET_HEADERS[0];
      if (!hasHeaders) {
        await this.sheets.spreadsheets.values.update({
          spreadsheetId: this.spreadsheetId,
          range: 'A1:N1',
          valueInputOption: 'RAW',
          requestBody: { values: [SHEET_HEADERS] },
        });
        this.logger.log('Sheet headers written ✅');
      }
    } catch (e) {
      this.logger.error('ensureHeaders failed:', (e as Error).message);
    }
  }

  /** Convert an appointment row into sheet columns (order must match SHEET_HEADERS). */
  private toRow(a: any): (string | number)[] {
    return [
      a.createdAt ? new Date(a.createdAt).toLocaleString('en-IN') : '',
      a.bookingRef || '',
      a.patientName || '',
      a.patientPhone || '',
      a.patientEmail || '',
      a.patientAge ?? '',
      a.patientGender || '',
      a.serviceName || 'General Consultation',
      a.date || '',
      a.time || '',
      a.status || 'PENDING',
      a.source || 'WEBSITE',
      a.reason || '',
      a.adminNotes || '',
    ];
  }

  /** Append one appointment row (new booking). Never throws to caller. */
  async appendAppointment(a: any): Promise<boolean> {
    if (!this.isEnabled()) return false;
    try {
      await this.ensureHeaders();
      await this.sheets!.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId!,
        range: 'A:N',
        valueInputOption: 'RAW',
        insertDataOption: 'INSERT_ROWS',
        requestBody: { values: [this.toRow(a)] },
      });
      this.logger.log(`Sheets: appended ${a.bookingRef}`);
      return true;
    } catch (e) {
      this.logger.error(`Sheets append failed (${a.bookingRef}):`, (e as Error).message);
      return false;
    }
  }

  /** Update the status (+admin notes) of an existing row by booking ref. */
  async updateAppointmentStatus(bookingRef: string, status: string, adminNotes?: string | null): Promise<boolean> {
    if (!this.isEnabled()) return false;
    try {
      await this.ensureHeaders();
      const res = await this.sheets!.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId!,
        range: 'A2:N',
      });
      const rows = res.data.values || [];
      const idx = rows.findIndex((r) => r[1] === bookingRef); // col B = Booking Ref
      if (idx === -1) {
        this.logger.warn(`Sheets: ${bookingRef} not found — skipping status update`);
        return false;
      }
      const rowNum = idx + 2; // +1 header, +1 zero-index
      await this.sheets!.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId!,
        range: `K${rowNum}:N${rowNum}`, // K=Status, N=Admin Notes
        valueInputOption: 'RAW',
        requestBody: { values: [[status, adminNotes || '']] },
      });
      this.logger.log(`Sheets: updated ${bookingRef} → ${status}`);
      return true;
    } catch (e) {
      this.logger.error(`Sheets status update failed (${bookingRef}):`, (e as Error).message);
      return false;
    }
  }

  /** Full re-sync: clear sheet and write ALL appointments (used by "Sync Now"). */
  async syncAll(): Promise<{ synced: number; failed: boolean }> {
    if (!this.isEnabled()) throw new Error('Google Sheets is not configured (set GOOGLE_SHEETS_* env vars)');
    try {
      const all = await this.prisma.appointment.findMany({ orderBy: { createdAt: 'desc' } });
      const values = [SHEET_HEADERS, ...all.map((a) => this.toRow(a))];
      await this.sheets!.spreadsheets.values.clear({
        spreadsheetId: this.spreadsheetId!,
        range: 'A:N',
      });
      await this.sheets!.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId!,
        range: 'A1:N1',
        valueInputOption: 'RAW',
        requestBody: { values },
      });
      this.logger.log(`Sheets: full sync — ${all.length} rows`);
      return { synced: all.length, failed: false };
    } catch (e) {
      this.logger.error('Sheets syncAll failed:', (e as Error).message);
      throw new Error(`Sync failed: ${(e as Error).message}`);
    }
  }

  /** Connection test: write a test row. */
  async testConnection(): Promise<{ ok: boolean; message: string }> {
    if (!this.isEnabled()) {
      return { ok: false, message: 'Google Sheets not configured — see Admin → Google Sheets → Setup guide' };
    }
    try {
      await this.ensureHeaders();
      await this.sheets!.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId!,
        range: 'A:N',
        valueInputOption: 'RAW',
        insertDataOption: 'INSERT_ROWS',
        requestBody: {
          values: [[new Date().toLocaleString('en-IN'), 'TEST', 'Connection Test', '', '', '', '', '', '', '', 'TEST', 'SYSTEM', 'Google Sheets connected ✅', '']],
        },
      });
      return { ok: true, message: 'Connection OK — a TEST row was added to your sheet' };
    } catch (e) {
      return { ok: false, message: `Connection failed: ${(e as Error).message}` };
    }
  }
}
