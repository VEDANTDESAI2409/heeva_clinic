import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarCheck, GraduationCap, HeartPulse, Hospital, Phone } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { apiServerPublic } from '@/lib/api-server';
import { DOCTOR } from '@/lib/constants';
import { fetchSiteSettings } from '@/lib/site-settings';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Dr. Meet Naik — MBBS, MD (Emergency Medicine), IDCCM',
  description:
    'Meet Dr. Meet Naik — Emergency Physician & Critical Care Specialist at HEEVA Clinic, Surat. MBBS (Civil Hospital, Sola), MD Emergency Medicine (B.J. Medical College, Ahmedabad), IDCCM (Venus Hospital, Surat).',
};

export default async function DoctorPage() {
  const site = await fetchSiteSettings();
  let doctor = DOCTOR;
  try {
    const data = await apiServerPublic.doctors();
    if (data.length) doctor = data[0];
  } catch { /* demo mode */ }

  const education: string[] =
    typeof doctor.education === 'string' ? JSON.parse(doctor.education || '[]') : doctor.education || DOCTOR.education;

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pb-8 pt-36 lg:pt-40">
        <div className="container-x text-center">
          <span className="chip mx-auto mb-4">Know Your Doctor</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            Dr. Meet Naik
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-500">{doctor.title}</p>
        </div>
      </section>

      <Section className="!pt-8">
        <div className="container-x grid gap-12 lg:grid-cols-[380px_1fr]">
          {/* Photo card */}
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 shadow-lift">
              {doctor.photoUrl ? (
                <Image src={doctor.photoUrl.replace('.jpg', '.webp')} alt={doctor.name} fill sizes="(max-width: 640px) 100vw, 380px" priority fetchPriority="high" className="object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center text-white">
                  <span className="flex h-32 w-32 items-center justify-center rounded-full bg-white/10 font-display text-5xl font-extrabold ring-4 ring-white/20">
                    MN
                  </span>
                  <p className="mt-8 font-display text-2xl font-bold">{doctor.name}</p>
                  <p className="mt-2 text-sm text-brand-200">{doctor.title}</p>
                  <p className="mt-6 rounded-full bg-white/10 px-4 py-1.5 text-xs">HEEVA Clinic · Vesu, Surat</p>
                </div>
              )}
            </div>
            <div className="card mt-5 p-5 text-sm">
              <div className="flex items-center justify-between border-b border-ink-100 pb-3">
                <span className="text-ink-500">Experience</span>
                <span className="font-bold text-ink-900">{doctor.experience || 8}+ years</span>
              </div>
              <div className="flex items-center justify-between pt-3">
                <span className="text-ink-500">Specialty</span>
                <span className="font-bold text-ink-900">{doctor.specialty}</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="About"
              title="A Doctor Who Listens First"
            />
            <div className="prose-heeva">
              {(doctor.bio || DOCTOR.bio).split('\n\n').map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-brand-700" />
                  <h3 className="font-display font-bold text-ink-900">Education</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-ink-600">
                  {education.map((e: string) => (
                    <li key={e} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <Hospital className="h-5 w-5 text-brand-700" />
                  <h3 className="font-display font-bold text-ink-900">Current Role</h3>
                </div>
                <p className="text-sm leading-relaxed text-ink-600">
                  <strong className="text-ink-900">Consultant Intensivist</strong> — Maitreya
                  Multispeciality Hospital, Vesu. Manages complex emergencies, acute infections,
                  respiratory & cardiac emergencies, poisoning, trauma, and critically ill patients.
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="mt-6 rounded-3xl bg-brand-950 p-8 text-white">
              <div className="flex items-center gap-3">
                <HeartPulse className="h-6 w-6 text-accent-400" />
                <h3 className="font-display text-xl font-bold">His Philosophy</h3>
              </div>
              <p className="mt-4 max-w-2xl leading-relaxed text-brand-100/90">
                &ldquo;Provide ethical, honest, and compassionate care while treating every patient
                with the same attention and respect he would offer his own family.&rdquo;
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/book" className="btn-accent">
                  <CalendarCheck className="h-4 w-4" /> Consult Dr. Meet
                </Link>
                <a href={`tel:${site.phoneRaw}`} className="btn-secondary !border-white/30 !bg-white/10 !text-white hover:!bg-white/20">
                  <Phone className="h-4 w-4" /> {site.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
