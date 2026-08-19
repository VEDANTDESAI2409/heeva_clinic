import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2 } from 'lucide-react';
import ServiceIcon from '@/components/site/ServiceIcon';
import { Section, SectionHeading } from '@/components/ui/Section';
import { apiServerPublic } from '@/lib/api-server';
import { SERVICES_FALLBACK } from '@/lib/constants';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let service;
  try {
    service = await apiServerPublic.serviceBySlug(slug);
  } catch { /* fallback below */ }
  if (!service) service = SERVICES_FALLBACK.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: service.seoTitle || `${service.name} | HEEVA Clinic`,
    description: service.seoDescription || service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  let service;
  let all = SERVICES_FALLBACK;
  try {
    service = await apiServerPublic.serviceBySlug(slug);
    const list = await apiServerPublic.services();
    if (list.length) all = list;
  } catch { /* demo mode */ }
  if (!service) service = SERVICES_FALLBACK.find((s) => s.slug === slug);
  if (!service) notFound();

  const features: string[] =
    typeof service.features === 'string' ? JSON.parse(service.features || '[]') : service.features || [];
  const others = all.filter((s: any) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pb-10 pt-36 lg:pt-40">
        <div className="container-x">
          <Link href="/services" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800">
            <ArrowLeft className="h-4 w-4" /> All Services
          </Link>
          <div className="flex items-start gap-5">
            <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lift sm:flex">
              <ServiceIcon name={service.icon} className="h-8 w-8" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                {service.name}
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-ink-500">{service.shortDescription}</p>
            </div>
          </div>
        </div>
      </section>

      <Section className="!pt-8">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="prose-heeva text-ink-700">
              {(service.description || '').split('\n\n').map((p: string, i: number) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {features.length > 0 && (
              <div className="mt-10">
                <SectionHeading align="left" eyebrow="What's Included" title="We Cover" />
                <ul className="grid gap-3 sm:grid-cols-2">
                  {features.map((f: string) => (
                    <li key={f} className="flex items-start gap-2.5 rounded-xl bg-ink-50 px-4 py-3 text-sm text-ink-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <aside className="h-fit space-y-5 lg:sticky lg:top-28">
            <div className="card overflow-hidden">
              <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white">
                <h3 className="font-display text-lg font-bold">Book This Service</h3>
                <p className="mt-1 text-sm text-brand-100">
                  Reserve your slot — our team will call to confirm.
                </p>
              </div>
              <div className="space-y-3 p-6">
                <Link href={`/book?service=${service.slug}`} className="btn-primary w-full">
                  <CalendarCheck className="h-4 w-4" /> Book Appointment
                </Link>
                <Link href="/contact" className="btn-secondary w-full">
                  Ask a Question
                </Link>
                <p className="pt-2 text-center text-xs text-ink-500">
                  Walk-ins also welcome during clinic hours
                </p>
              </div>
            </div>
            <div className="card p-6">
              <h4 className="text-sm font-bold text-ink-900">Other Services</h4>
              <ul className="mt-3 space-y-2">
                {others.map((s: any) => (
                  <li key={s.id}>
                    <Link href={`/services/${s.slug}`} className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-ink-600 transition hover:bg-brand-50 hover:text-brand-700">
                      {s.name}
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
