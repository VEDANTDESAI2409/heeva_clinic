'use client';
import { useCallback, useState } from 'react';
import {
  CheckCircle2, ExternalLink, FileSpreadsheet, KeyRound, Link2, PlayCircle, RefreshCcw, Table2, XCircle,
} from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, Panel, ErrorBox, TableLoading } from '@/components/admin/AdminUI';

export default function SheetsPage() {
  const { call } = useAdminApi();
  const [testing, setTesting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  const fetchStatus = useCallback(() => call('/admin/sheets/status'), [call]);
  const { data, loading, error, setError } = useFetch<any>(fetchStatus);

  async function test() {
    setTesting(true);
    setResult(null);
    try {
      const r = await call('/admin/sheets/test', { method: 'POST' });
      setResult(r);
    } catch (e: any) {
      setResult({ ok: false, message: e.message || 'Test failed' });
    } finally {
      setTesting(false);
    }
  }

  async function sync() {
    if (!confirm('This will overwrite the sheet with ALL appointments. Continue?')) return;
    setSyncing(true);
    setResult(null);
    try {
      const r = await call('/admin/sheets/sync', { method: 'POST' });
      setResult({ ok: true, message: `Sync complete — ${r.synced} appointment rows written to the sheet.` });
    } catch (e: any) {
      setResult({ ok: false, message: e.message || 'Sync failed' });
    } finally {
      setSyncing(false);
    }
  }

  if (loading) return <TableLoading />;
  if (error || !data) return <ErrorBox message={error || 'Failed to load status'} onRetry={() => setError('')} />;

  const steps = [
    { icon: KeyRound, title: '1 · Create a Google Cloud project', text: 'console.cloud.google.com → New Project → name it "heeva-sheets".' },
    { icon: FileSpreadsheet, title: '2 · Enable the Sheets API', text: 'APIs & Services → Library → search "Google Sheets API" → Enable.' },
    { icon: KeyRound, title: '3 · Create a Service Account + Key', text: 'Credentials → Create Credentials → Service Account → then create a JSON key for it. Open the JSON and copy client_email and private_key.' },
    { icon: Link2, title: '4 · Create your Google Sheet', text: 'sheets.new → rename it (e.g. "HEEVA Appointments"). Copy the SPREADSHEET ID from the URL: docs.google.com/spreadsheets/d/<THIS-IS-THE-ID>/edit' },
    { icon: ExternalLink, title: '5 · Share the sheet with the service account', text: 'Sheet → Share → paste the client_email (from step 3) → Editor → Send.' },
    { icon: PlayCircle, title: '6 · Add values to backend/.env', text: 'GOOGLE_SHEETS_ENABLED=true + CLIENT_EMAIL + PRIVATE_KEY + SPREADSHEET_ID → restart backend.' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Google Sheets Sync"
        subtitle="Every appointment is automatically added to your Google Sheet — no manual copying."
      />

      {/* Status */}
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Connection Status">
          {data.enabled ? (
            <div className="flex items-center gap-2.5 text-sm font-semibold text-brand-700">
              <CheckCircle2 className="h-5 w-5 text-brand-600" /> Connected
            </div>
          ) : (
            <div className="flex items-center gap-2.5 text-sm font-semibold text-red-600">
              <XCircle className="h-5 w-5" /> Not configured
            </div>
          )}
          <p className="mt-2 text-xs text-ink-400">
            Auto-sync is {data.enabled ? 'ON — new bookings & status changes flow to the sheet.' : 'OFF — follow the 6 setup steps below.'}
          </p>
        </Panel>

        <Panel title="Actions">
          <div className="flex flex-wrap gap-2.5">
            <button className="btn-secondary !px-4 !py-2 text-xs" onClick={test} disabled={testing}>
              <RefreshCcw className="h-3.5 w-3.5" /> {testing ? 'Testing…' : 'Test Connection'}
            </button>
            <button className="btn-primary !px-4 !py-2 text-xs" onClick={sync} disabled={syncing}>
              <Table2 className="h-3.5 w-3.5" /> {syncing ? 'Syncing…' : 'Sync All Now'}
            </button>
          </div>
          {result && (
            <p className={`mt-3 rounded-xl px-3 py-2 text-xs font-medium ${result.ok ? 'bg-brand-50 text-brand-700' : 'bg-red-50 text-red-600'}`}>
              {result.message}
            </p>
          )}
        </Panel>

        <Panel title="Sheet ID">
          <p className="break-all font-mono text-xs text-ink-600">{data.spreadsheetId || '— not set —'}</p>
          <p className="mt-2 text-xs text-ink-400">Set via GOOGLE_SHEETS_SPREADSHEET_ID in backend/.env</p>
        </Panel>
      </div>

      {/* Setup guide */}
      <Panel title="Setup Guide (one-time, ~10 minutes)" subtitle="You only need to do this once — after that, everything is automatic">
        <ol className="grid gap-4 md:grid-cols-2">
          {steps.map((s) => (
            <li key={s.title} className="flex items-start gap-3 rounded-xl border border-ink-100 bg-ink-50/50 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-600 shadow-card">
                <s.icon className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink-800">{s.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-500">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-xl bg-brand-50 p-4 text-xs leading-relaxed text-brand-800">
          <strong>How it works:</strong> New booking → row added instantly. Admin changes status → that row's Status column updates.
          The sheet is read-only for the website (your source of truth stays the database). Full guide with screenshots:
          <code className="ml-1 rounded bg-white px-1.5 py-0.5 font-semibold">docs/google-sheets-setup.md</code>
        </div>
      </Panel>
    </div>
  );
}
