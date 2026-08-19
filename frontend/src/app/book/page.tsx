'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CalendarCheck, CheckCircle2, Clock, Info, Phone } from 'lucide-react';
import { apiPublic } from '@/lib/api';
import { useSiteSettings } from '@/lib/use-site-settings';
import { sendAppointmentClinicEmail, sendAppointmentPatientEmail, CLINIC_EMAIL, CLINIC_PHONE } from '@/lib/emailjs';
import Spinner from '@/components/ui/Spinner';

function BookFormInner() {
  const searchParams = useSearchParams();
  const site = useSiteSettings();
  const [services, setServices] = useState<any[]>([]);
  const [form, setForm] = useState({
    patientName: '', patientPhone: '', patientEmail: '', patientAge: '',
    patientGender: '', serviceId: '', date: '', time: '', reason: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    apiPublic.services().then(setServices).catch(() => {});
    const svc = searchParams.get('service');
    if (svc) setForm((f) => ({ ...f, serviceId: svc }));
  }, [searchParams]);

  // Min date = today (clinic timezone)
  const today = new Date().toISOString().slice(0, 10);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload: any = {
        patientName: form.patientName,
        patientPhone: form.patientPhone,
        patientEmail: form.patientEmail || undefined,
        patientAge: form.patientAge ? Number(form.patientAge) : undefined,
        patientGender: form.patientGender || undefined,
        serviceId: form.serviceId || undefined,
        date: form.date,
        time: form.time,
        reason: form.reason || undefined,
      };
      const res = await apiPublic.bookAppointment(payload);
      setResult(res);

      // ── EmailJS (client-side) — ONLY after the backend saved the booking ──
      // Email failure is logged inside the helper and never affects the result.
      const clinicEmail = CLINIC_EMAIL || site.email || '';
      const clinicPhone = CLINIC_PHONE || site.phone || '';
      const base = {
        clinic_name: 'HEEVA Clinic',
        clinic_phone: clinicPhone,
        clinic_email: clinicEmail,
        service: res.serviceName || 'General Consultation',
        date: res.date,
        time: res.time,
        booking_ref: res.bookingRef,
        status: res.status,
      };
      if (form.patientEmail) {
        void sendAppointmentPatientEmail({
          ...base,
          to_email: form.patientEmail,
          to_name: form.patientName,
        });
      }
      if (clinicEmail) {
        void sendAppointmentClinicEmail({
          ...base,
          to_email: clinicEmail,
          to_name: 'HEEVA Clinic Team',
          patient_name: form.patientName,
          patient_phone: form.patientPhone,
          patient_email: form.patientEmail || '',
          patient_age: form.patientAge ? String(form.patientAge) : '',
          patient_gender: form.patientGender || '',
          reason: form.reason || '',
        });
      }
    } catch (err: any) {
      const msg = Array.isArray(err.message) ? err.message.join(', ') : err.message;
      setError(msg || 'Booking failed. Please call us directly.');
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <div className="card mx-auto max-w-xl p-10 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-extrabold text-ink-900">Request Received!</h2>
        <p className="mt-2 text-ink-500">
          Thank you, <strong className="text-ink-800">{result.patientName}</strong>. Our team will
          call you shortly to confirm your slot.
        </p>
        <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-ink-50 p-5 text-left text-sm">
          <div className="flex justify-between py-1"><span className="text-ink-500">Booking Ref</span><strong className="text-ink-900">{result.bookingRef}</strong></div>
          <div className="flex justify-between py-1"><span className="text-ink-500">Service</span><strong className="text-ink-900">{result.serviceName || 'General Consultation'}</strong></div>
          <div className="flex justify-between py-1"><span className="text-ink-500">Date</span><strong className="text-ink-900">{result.date}</strong></div>
          <div className="flex justify-between py-1"><span className="text-ink-500">Time</span><strong className="text-ink-900">{result.time}</strong></div>
          <div className="flex justify-between py-1"><span className="text-ink-500">Status</span><strong className="text-brand-700">Pending Confirmation</strong></div>
        </div>
        <p className="mt-5 text-sm text-ink-500">
          Need to check your booking later? Use your booking reference{' '}
          <strong className="text-ink-800">{result.bookingRef}</strong>.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={`tel:${site.phoneRaw}`} className="btn-secondary"><Phone className="h-4 w-4" /> {site.phone}</a>
          <Link href="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card mx-auto max-w-2xl p-8">
      <h2 className="font-display text-xl font-extrabold text-ink-900">Patient Details</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label-field">Full Name *</label>
          <input className="input-field" required minLength={2} placeholder="e.g. Rameshbhai Patel"
            value={form.patientName} onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
        </div>
        <div>
          <label className="label-field">Phone (WhatsApp preferred) *</label>
          <input className="input-field" required placeholder="+91 98765 43210"
            value={form.patientPhone} onChange={(e) => setForm({ ...form, patientPhone: e.target.value })} />
        </div>
        <div>
          <label className="label-field">Email</label>
          <input type="email" className="input-field" placeholder="you@example.com"
            value={form.patientEmail} onChange={(e) => setForm({ ...form, patientEmail: e.target.value })} />
        </div>
        <div>
          <label className="label-field">Age</label>
          <input type="number" min={0} max={120} className="input-field" placeholder="e.g. 45"
            value={form.patientAge} onChange={(e) => setForm({ ...form, patientAge: e.target.value })} />
        </div>
        <div>
          <label className="label-field">Gender</label>
          <select className="input-field" value={form.patientGender}
            onChange={(e) => setForm({ ...form, patientGender: e.target.value })}>
            <option value="">Prefer not to say</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
      </div>

      <h2 className="mt-8 font-display text-xl font-extrabold text-ink-900">Appointment Details</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label-field">Service</label>
          <select className="input-field" value={form.serviceId}
            onChange={(e) => setForm({ ...form, serviceId: e.target.value })}>
            <option value="">General Consultation</option>
            {services.map((s) => (
              <option key={s.id} value={s.slug}>{s.name}</option>
            ))}
          </select>
          <p className="mt-1 text-xs text-ink-500">
            Tip: service names work too — e.g. &ldquo;Chronic Disease Management&rdquo;
          </p>
        </div>
        <div>
          <label className="label-field">Preferred Date *</label>
          <input type="date" className="input-field" required min={today}
            value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </div>
        <div>
          <label className="label-field">Preferred Time *</label>
          <input type="time" className="input-field" required
            value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className="label-field">Reason for Visit</label>
          <textarea rows={3} className="input-field" maxLength={500} placeholder="Briefly describe your concern (optional)"
            value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        </div>
      </div>

      {error && <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <button type="submit" disabled={loading} className="btn-primary mt-7 w-full">
        {loading ? <Spinner className="!py-0 text-white" label="Booking…" /> : (<><CalendarCheck className="h-4 w-4" /> Request Appointment</>)}
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-ink-500">
        <Info className="h-3.5 w-3.5" />
        No payment needed now. Our team will call to confirm your slot.
      </p>
    </form>
  );
}

export default function BookPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pb-8 pt-36 lg:pt-40">
        <div className="container-x text-center">
          <span className="chip mx-auto mb-4">Book Appointment</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            Book Your Consultation
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-500">
            Fill in your details and choose a convenient slot. Confirmation within a few hours —
            faster if you call us directly.
          </p>
        </div>
      </section>

      <section className="pb-20 pt-6">
        <div className="container-x">
          <Suspense fallback={<div className="text-center"><Spinner /></div>}>
            <BookFormInner />
          </Suspense>
        </div>
      </section>
    </>
  );
}
