import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import ServiceIcon from '@/components/site/ServiceIcon';
import { Section, SectionHeading } from '@/components/ui/Section';
import { apiServerPublic } from '@/lib/api-server';
import { SERVICES_FALLBACK } from '@/lib/constants';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'HEEVA Clinic services in Surat: general medical consultation, chronic disease management, preventive & lifestyle medicine, cardiac evaluation, medical fitness, day care, diagnostics, geriatric care & patient education.',
};

export default async function ServicesPage() {
  let services = SERVICES_FALLBACK;
  try {
    const data = await apiServerPublic.services();
    if (data.length) services = data;
  } catch { /* demo mode */ }

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pb-8 pt-36 lg:pt-40">
        <div className="container-x text-center">
          <span className="chip mx-auto mb-4">Our Services</span>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            Healthcare That Feels Personal
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-500">
            Every consultation is an opportunity to understand your concerns, identify the root
            cause, and create a treatment plan that fits your life — not just your symptoms.
          </p>
        </div>
      </section>

      <Section className="!pt-10">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.slug}`}
              className="group card flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <h2 className="font-display text-lg font-bold text-ink-900">{s.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{s.shortDescription}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-brand-50 p-8 text-center sm:p-12">
          <SectionHeading
            eyebrow="Not sure what you need?"
            title="Tell us what's bothering you — we'll guide you."
            subtitle="A consultation starts with listening. Book a visit and let Dr. Meet help you understand what your health needs."
          />
          <Link href="/book" className="btn-primary">
            <CalendarCheck className="h-4 w-4" /> Book a Consultation
          </Link>
        </div>
      </Section>
    </>
  );
}
