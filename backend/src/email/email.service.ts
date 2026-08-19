import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

/**
 * Email service — uses Resend when RESEND_API_KEY is set,
 * otherwise logs the email to console (dev mode).
 */
@Injectable()
export class EmailService {
  private readonly logger = new Logger('Email');
  private resend: Resend | null = null;

  constructor(private config: ConfigService) {
    const key = this.config.get<string>('RESEND_API_KEY');
    if (key) {
      this.resend = new Resend(key);
      this.logger.log('Resend email enabled ✅');
    } else {
      this.logger.warn('RESEND_API_KEY not set — emails will be logged to console (dev mode)');
    }
  }

  async send(payload: EmailPayload) {
    if (!this.resend) {
      this.logger.log(`📧 [DEV] To: ${payload.to} | Subject: ${payload.subject}\n${payload.html.slice(0, 400)}...`);
      return { dev: true, to: payload.to, subject: payload.subject };
    }
    const fromEmail =
      this.config.get<string>('EMAIL_FROM') || 'onboarding@resend.dev';
    const { error } = await this.resend.emails.send({
      from: `${this.config.get('CLINIC_NAME') || 'HEEVA Clinic'} <${fromEmail}>`,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
    });
    if (error) {
      this.logger.error(`Resend error: ${error.message}`);
      throw error;
    }
    this.logger.log(`📧 Sent to ${payload.to}: ${payload.subject}`);
    return { ok: true, to: payload.to };
  }
}
