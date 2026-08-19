import { Quote } from 'lucide-react';
import Stars from '@/components/ui/Stars';
import { Section, SectionHeading } from '@/components/ui/Section';
import { initials } from '@/lib/utils';

export default function TestimonialsSection({ testimonials }: { testimonials: any[] }) {
  return (
    <Section className="bg-ink-50/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Patient Stories"
          title="Trusted by Families Across Surat"
          subtitle="Real experiences from patients who chose honesty over hype."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t) => (
            <figure key={t.id} className="card relative flex flex-col p-6 transition hover:shadow-lift">
              <Quote className="absolute right-5 top-5 h-8 w-8 text-brand-100" aria-hidden />
              <Stars rating={t.rating} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">
                &ldquo;{t.content}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-ink-100 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white">
                  {initials(t.patientName)}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-900">{t.patientName}</p>
                  {t.service && <p className="text-xs text-ink-500">{t.service}</p>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
