'use client';
import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { apiPublic } from '@/lib/api';
import { useSiteSettings } from '@/lib/use-site-settings';
import { sendContactClinicEmail, sendContactUserEmail } from '@/lib/emailjs';
import Spinner from '@/components/ui/Spinner';

export default function ContactPage() {
  const site = useSiteSettings();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiPublic.sendMessage(form);
      setSent(true);

      // ── EmailJS (client-side) — ONLY after the backend saved the message ──
      // Email failure is logged inside the helper and never affects the result.
      const clinicEmail = site.email || '';
      const clinicPhone = site.phone || '';
      const base = {
        clinic_name: 'HEEVA Clinic',
        clinic_phone: clinicPhone,
        clinic_email: clinicEmail,
        subject: form.subject,
      };
      if (clinicEmail) {
        void sendContactClinicEmail({
          ...base,
          to_email: clinicEmail,
          to_name: 'HEEVA Clinic Team',
          name: form.name,
          email: form.email,
          phone: form.phone || '',
          message: form.message,
        });
      }
      void sendContactUserEmail({
        ...base,
        to_email: form.email,
        to_name: form.name,
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again or call us.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pb-8 pt-36 lg:pt-40">
        <div className="container-x text-center">
          <span className="chip mx-auto mb-4">Contact Us</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            We&apos;re Here to Help
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-500">
            Questions, appointments, or just not sure what you need? Reach out — a real person
            will get back to you.
          </p>
        </div>
      </section>

      <section className="pb-20 pt-8">
        <div className="container-x grid gap-10 lg:grid-cols-[380px_1fr]">
          {/* Info cards */}
          <div className="space-y-4">
            {[
              { icon: MapPin, title: 'Visit Us', lines: [site.address, site.addressLine2] },
              { icon: Phone, title: 'Call Us', lines: [site.phone, 'Mon–Sat, 9 AM – 9 PM'] },
              { icon: Mail, title: 'Email Us', lines: [site.email, 'We reply within 24 hours'] },
              { icon: Clock, title: 'Clinic Timings', lines: [site.timings?.[0]?.hours || '', site.timings?.[1] ? `${site.timings[1].day}: ${site.timings[1].hours}` : 'Sunday: By appointment only'] },
            ].map((c) => (
              <div key={c.title} className="card flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ink-900">{c.title}</h2>
                  {c.lines.map((l) => (
                    <p key={l} className="mt-0.5 text-sm text-ink-500">{l}</p>
                  ))}
                </div>
              </div>
            ))}
            <div className="card overflow-hidden">
              {site.mapEmbed ? (
                <iframe src={site.mapEmbed} title="HEEVA Clinic location" className="h-44 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              ) : (
                <div className="flex h-44 items-center justify-center bg-ink-100 p-4 text-center text-sm text-ink-500">
                  📍 Map — set <code className="rounded bg-ink-200 px-1">site.mapEmbed</code> in Admin → Settings
                  <br />(Google Maps → Share → Embed a map → copy URL)
                </div>
              )}
            </div>
          </div>

          {/* Form */}
          <div className="card p-8">
            {sent ? (
              <div className="flex flex-col items-center py-16 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold text-ink-900">Message Sent!</h2>
                <p className="mt-2 max-w-sm text-ink-500">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button className="btn-secondary mt-6" onClick={() => setSent(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label-field" htmlFor="name">Full Name *</label>
                    <input id="name" className="input-field" required minLength={2}
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-field" htmlFor="email">Email *</label>
                    <input id="email" type="email" className="input-field" required
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="label-field" htmlFor="phone">Phone</label>
                    <input id="phone" type="tel" className="input-field"
                      value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-field" htmlFor="subject">Subject *</label>
                    <input id="subject" className="input-field" required minLength={3}
                      value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="label-field" htmlFor="message">Message *</label>
                  <textarea id="message" rows={6} className="input-field" required minLength={10}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>

                {error && (
                  <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? <Spinner className="!py-0 text-white" label="Sending…" /> : (<><Send className="h-4 w-4" /> Send Message</>)}
                </button>
                <p className="text-center text-xs text-ink-500">
                  Your message goes directly to the clinic team. We never share your details.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
