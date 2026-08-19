import ServiceIcon from '@/components/site/ServiceIcon';
import { Section, SectionHeading } from '@/components/ui/Section';
import { VALUES } from '@/lib/constants';

export default function ValuesSection() {
  return (
    <Section>
      <div className="container-x">
        <SectionHeading
          eyebrow="Why HEEVA"
          title="Six Values. One Promise: Your Trust."
          subtitle="Every conversation, every decision, every step of your healthcare journey is guided by these principles."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <div key={v.title} className="card p-6 transition hover:shadow-lift">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lift">
                <ServiceIcon name={v.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-ink-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
