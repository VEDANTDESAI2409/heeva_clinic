import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, GraduationCap, HeartPulse } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { DOCTOR } from '@/lib/constants';

export default function DoctorSection({ doctor }: { doctor: any }) {
  const d = doctor || DOCTOR;
  const education: string[] =
    typeof d.education === 'string' ? JSON.parse(d.education || '[]') : d.education || DOCTOR.education;
  return (
    <Section className="bg-gradient-to-b from-brand-950 to-brand-900 text-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {/* Monogram / photo placeholder — swap with real photo when provided */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-8 shadow-lift">
            {d.photoUrl ? (
              <Image src={d.photoUrl} alt={`${d.name} — ${d.title}`} fill className="object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="flex h-28 w-28 items-center justify-center rounded-full bg-white/10 font-display text-4xl font-extrabold text-white ring-4 ring-white/20">
                  MN
                </span>
                <p className="mt-6 font-display text-2xl font-bold">{d.name}</p>
                <p className="mt-1 text-sm text-brand-200">{d.title}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
                  <span className="rounded-full bg-white/10 px-3 py-1.5">Consultant Intensivist</span>
                  <span className="rounded-full bg-white/10 px-3 py-1.5">Vesu, Surat</span>
                </div>
              </div>
            )}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/10 p-3 text-center text-xs backdrop-blur-md">
              <HeartPulse className="mx-auto mb-1 h-4 w-4 text-accent-400" />
              &ldquo;Treat every patient as I would my own family.&rdquo;
            </div>
          </div>
        </div>

        <div>
          <SectionHeading
            align="left"
            dark
            eyebrow="Know Your Doctor"
            title={`Meet ${d.name}`}
            subtitle={d.title}
          />
          <p className="mt-2 max-w-xl leading-relaxed text-brand-100/90">{d.bioPreview}</p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <GraduationCap className="h-5 w-5 text-brand-300" />
              </span>
              <div>
                <p className="text-sm font-bold">Education</p>
                <ul className="mt-1 space-y-1 text-sm text-brand-100/80">
                  {education.map((e: string) => (
                    <li key={e}>• {e}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <Award className="h-5 w-5 text-brand-300" />
              </span>
              <div>
                <p className="text-sm font-bold">Currently</p>
                <p className="mt-1 text-sm text-brand-100/80">
                  Consultant Intensivist, Maitreya Multispeciality Hospital, Vesu — managing complex
                  emergencies, acute infections, cardiac emergencies, poisoning and trauma.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/doctor" className="btn-accent">
              Full Profile <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/book" className="btn-primary !bg-white !text-brand-800 hover:!bg-brand-50">
              Consult Dr. Meet
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
