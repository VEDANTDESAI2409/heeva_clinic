import Link from 'next/link';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { fetchSiteSettings } from '@/lib/site-settings';

export default async function CtaSection() {
  const site = await fetchSiteSettings();
  return (
    <Section className="!py-0">
      <div className="container-x pb-16 sm:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950 px-6 py-14 text-center text-white shadow-lift sm:px-12">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-accent-400/20 blur-2xl" aria-hidden />
          <h2 className="relative font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your Health. Your Trust. Our Commitment.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-brand-100">
            Book a consultation today — honest advice, evidence-based treatment, and care that treats
            you like family. No unnecessary tests. No unnecessary stress.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/book" className="btn-accent !px-8 !py-3.5">
              <CalendarCheck className="h-4 w-4" /> Book Appointment
            </Link>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
            <a href={`tel:${site.phoneRaw}`} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
