import Link from 'next/link';
import { Clock, HeartPulse, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import type { SiteSettings } from '@/lib/settings-shared';

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-brand-950 text-brand-100">
      {/* Emergency strip */}
      <div className="border-b border-white/10 bg-brand-900/60">
        <div className="container-x flex flex-col items-center gap-2 py-4 text-center text-sm sm:flex-row sm:justify-center sm:gap-3">
          <ShieldCheck className="h-4 w-4 text-brand-300" />
          <span>{settings.emergencyNote}</span>
        </div>
      </div>

      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-brand-200/80">
            Physician-led healthcare with honest advice, evidence-based treatment,
            and compassionate care. The right care, at the right time — for every individual.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
            {settings.tagline}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              ['About Us', '/about'],
              ['Our Services', '/services'],
              ['Meet the Doctor', '/doctor'],
              ['Clinic Gallery', '/gallery'],
              ['Health Blog', '/blog'],
              ['Book Appointment', '/book'],
              ['Contact Us', '/contact'],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-brand-200/80 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Contact</h3>
          <ul className="space-y-3.5 text-sm text-brand-200/80">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              <span>{settings.address}<br />{settings.addressLine2}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-brand-400" />
              <a href={`tel:${settings.phoneRaw}`} className="hover:text-white">{settings.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-brand-400" />
              <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Clinic Timings</h3>
          <ul className="space-y-3 text-sm">
            {settings.timings.map((t) => (
              <li key={t.day} className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  <span className="block font-medium text-white">{t.day}</span>
                  <span className="text-brand-200/80">{t.hours}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/book" className="btn-primary mt-5 !py-2.5 text-xs">
            <HeartPulse className="h-4 w-4" /> Book a Consultation
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-brand-300/70 sm:flex-row">
          <p>© {new Date().getFullYear()} HEEVA Clinic. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
            <Link href="/admin/login" className="hover:text-white">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
