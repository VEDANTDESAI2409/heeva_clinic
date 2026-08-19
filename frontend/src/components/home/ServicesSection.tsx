import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceIcon from '@/components/site/ServiceIcon';
import { Section, SectionHeading } from '@/components/ui/Section';

export default function ServicesSection({ services }: { services: any[] }) {
  return (
    <Section className="bg-ink-50/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Services"
          title="Healthcare That Feels Personal. Care That Inspires Confidence."
          subtitle="From acute illness to chronic conditions, preventive health to cardiac evaluation — every consultation is an opportunity to understand your concerns and create a plan that fits your life."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 9).map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.slug}`}
              className="group card flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-ink-900">{s.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{s.shortDescription}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
