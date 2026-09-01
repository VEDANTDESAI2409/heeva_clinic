import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BadgeCheck, CalendarCheck, HeartPulse, Phone, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import { fetchSiteSettings } from '@/lib/site-settings';

export default async function Hero() {
  const site = await fetchSiteSettings();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-32 lg:pt-40">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-24 top-64 h-72 w-72 rounded-full bg-accent-100/60 blur-3xl" aria-hidden />

      <div className="container-x relative grid items-center gap-12 pb-16 lg:grid-cols-2 lg:pb-24">
        <div className="animate-fade-up">
          <span className="chip mb-5 !bg-white !text-brand-700 shadow-card">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-700" />
            Physician-Led · Evidence-Based · Surat
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl xl:text-6xl">
            Healthcare that
            <span className="relative mx-2 inline-block text-brand-700">
              listens
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 120 8" fill="none" aria-hidden>
                <path d="M2 6C30 1 60 1 118 5" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            before it treats.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500">
            At <strong className="font-semibold text-ink-800">HEEVA Clinic</strong>, Dr. Meet Naik provides honest,
            evidence-based medical care — the right diagnosis, the right treatment,
            and nothing you don&apos;t need. {site.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/book" className="btn-primary !px-7 !py-3.5">
              <CalendarCheck className="h-4 w-4" /> Book Appointment
            </Link>
            <Link href="/services" className="btn-secondary !px-7 !py-3.5">
              Explore Services <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-brand-700">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                <Phone className="h-4 w-4" />
              </span>
              {site.phone}
            </a>
          </div>

          {/* Trust stats */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-ink-100 pt-6">
            {[
              { icon: Stethoscope, value: '9+', label: 'Clinical Services' },
              { icon: BadgeCheck, value: '100%', label: 'Evidence-Based Care' },
              { icon: Users, value: '1:1', label: 'Personal Attention' },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <s.icon className="h-5 w-5 text-brand-700" />
                <div>
                  <div className="font-display text-lg font-extrabold text-ink-900">{s.value}</div>
                  <div className="text-xs text-ink-500">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative overflow-hidden rounded-3xl shadow-lift">
            <Image
              src="/images/hero-consult.webp"
              alt="Doctor consultation at HEEVA Clinic"
              width={570}
              height={712}
              sizes="(max-width: 768px) 100vw, 570px"
              className="aspect-[4/5] w-full object-cover"
              priority
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <HeartPulse className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink-900">Dr. Meet Naik</p>
                <p className="text-xs text-ink-500">MBBS · MD (Emergency Medicine) · IDCCM</p>
              </div>
              <span className="ml-auto rounded-full bg-brand-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-700">
                Accepting Patients
              </span>
            </div>
          </div>

          {/* floating card */}
          <div className="absolute -left-4 -top-6 hidden animate-float rounded-2xl bg-white p-4 shadow-lift sm:block">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-50 text-accent-500">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-ink-900">No Unnecessary Tests</p>
                <p className="text-[10px] text-ink-500">Trust before treatment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
