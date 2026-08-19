/* ============================================================================
 * HEEVA Clinic — EmailJS helper (client-side email automation)
 * ----------------------------------------------------------------------------
 * - Official SDK: @emailjs/browser (v4)
 * - Credentials come ONLY from env vars (never hardcoded secrets):
 *     NEXT_PUBLIC_EMAILJS_SERVICE_ID
 *     NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
 *     NEXT_PUBLIC_EMAILJS_APPOINTMENT_TEMPLATE_ID  (clinic notification)
 *     NEXT_PUBLIC_EMAILJS_PATIENT_TEMPLATE_ID      (patient acknowledgement)
 *     NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID      (contact form)
 * - TWO separate templates: clinic notification + patient acknowledgement.
 * - Emails are fired AFTER the backend/database save succeeds. A failing
 *   email NEVER breaks the form submission (errors are logged, not thrown).
 * - When env vars are empty (not configured yet), sending is skipped with a
 *   console warning — the website behaves exactly as before.
 * ========================================================================== */
import emailjs from '@emailjs/browser';

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';
const APPOINTMENT_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_APPOINTMENT_TEMPLATE_ID || '';
const PATIENT_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_PATIENT_TEMPLATE_ID || '';
const CONTACT_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID || '';

/** Clinic contact info for email templates (client-safe, public info) */
export const CLINIC_EMAIL =
  process.env.NEXT_PUBLIC_EMAILJS_CLINIC_EMAIL || 'heevaClinic@gmail.com';
export const CLINIC_PHONE =
  process.env.NEXT_PUBLIC_EMAILJS_CLINIC_PHONE || '+91 98765 43210';

export const EMAILJS_CONFIGURED = Boolean(
  SERVICE_ID && PUBLIC_KEY && APPOINTMENT_TEMPLATE_ID && PATIENT_TEMPLATE_ID && CONTACT_TEMPLATE_ID,
);

/** Base template params shared by every EmailJS template */
export interface EmailjsBaseParams {
  to_email: string;
  to_name: string;
  clinic_name: string;
  clinic_phone: string;
  clinic_email: string;
  reply_to?: string;
}

/** Appointment emails — patient confirmation + clinic notification */
export interface EmailjsAppointmentParams extends EmailjsBaseParams {
  booking_ref?: string;
  patient_name?: string;
  patient_phone?: string;
  patient_email?: string;
  patient_age?: string;
  patient_gender?: string;
  service?: string;
  date?: string;
  time?: string;
  reason?: string;
  status?: string;
}

/** Contact emails — user acknowledgement + clinic notification */
export interface EmailjsContactParams extends EmailjsBaseParams {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

/**
 * Single send entry point. Never throws:
 * - env not configured  → warn + skip
 * - EmailJS rejects     → error logged, silent for the user
 */
async function send(templateId: string, params: Record<string, unknown>, label: string): Promise<void> {
  if (!SERVICE_ID || !PUBLIC_KEY || !templateId) {
    console.warn(
      `[EmailJS] ${label} skipped — add NEXT_PUBLIC_EMAILJS_* vars to frontend/.env.local (service ID, public key, template IDs)`,
    );
    return;
  }
  try {
    await emailjs.send(SERVICE_ID, templateId, params, { publicKey: PUBLIC_KEY });
    console.log(`[EmailJS] ${label} sent ✅`);
  } catch (err) {
    // Email failure must NOT affect the saved appointment/message
    const detail = (err as { text?: string })?.text || (err as Error)?.message || String(err);
    console.error(`[EmailJS] ${label} failed (form data already saved):`, detail);
  }
}

/* ── Appointment: PATIENT acknowledgement (patient template) ─────────────── */
export async function sendAppointmentPatientEmail(p: EmailjsAppointmentParams): Promise<void> {
  await send(
    PATIENT_TEMPLATE_ID,
    {
      to_email: p.to_email,
      to_name: p.to_name,
      patient_name: p.patient_name || p.to_name,
      reply_to: p.clinic_email, // patient replies → clinic inbox
      service: p.service || 'General Consultation',
      date: p.date || '',
      time: p.time || '',
      booking_ref: p.booking_ref || '',
      status: p.status || 'PENDING',
      clinic_name: p.clinic_name,
      clinic_phone: p.clinic_phone,
      clinic_email: p.clinic_email,
    },
    'Appointment → patient',
  );
}

/* ── Appointment: CLINIC notification (appointment template) ─────────────── */
export async function sendAppointmentClinicEmail(p: EmailjsAppointmentParams): Promise<void> {
  await send(
    APPOINTMENT_TEMPLATE_ID,
    {
      to_email: p.to_email,
      to_name: p.to_name,
      reply_to: p.patient_email || '', // clinic replies → patient
      patient_name: p.patient_name || p.to_name,
      patient_phone: p.patient_phone || '',
      patient_email: p.patient_email || '',
      patient_age: p.patient_age || '',
      patient_gender: p.patient_gender || '',
      service: p.service || 'General Consultation',
      date: p.date || '',
      time: p.time || '',
      reason: p.reason || '',
      booking_ref: p.booking_ref || '',
      status: p.status || 'PENDING',
      clinic_name: p.clinic_name,
      clinic_phone: p.clinic_phone,
      clinic_email: p.clinic_email,
    },
    'Appointment → clinic',
  );
}

/* ── Contact: user acknowledgement ───────────────────────────────────────── */
export async function sendContactUserEmail(p: EmailjsContactParams): Promise<void> {
  await send(
    CONTACT_TEMPLATE_ID,
    {
      to_email: p.to_email,
      to_name: p.to_name,
      reply_to: p.clinic_email,
      subject: p.subject || '',
      clinic_name: p.clinic_name,
      clinic_phone: p.clinic_phone,
      clinic_email: p.clinic_email,
    },
    'Contact → user ack',
  );
}

/* ── Contact: clinic notification ────────────────────────────────────────── */
export async function sendContactClinicEmail(p: EmailjsContactParams): Promise<void> {
  await send(
    CONTACT_TEMPLATE_ID,
    {
      to_email: p.to_email,
      to_name: p.to_name,
      name: p.name || '',
      email: p.email || '',
      phone: p.phone || '',
      subject: p.subject || '',
      message: p.message || '',
      clinic_name: p.clinic_name,
      clinic_phone: p.clinic_phone,
      clinic_email: p.clinic_email,
    },
    'Contact → clinic',
  );
}
