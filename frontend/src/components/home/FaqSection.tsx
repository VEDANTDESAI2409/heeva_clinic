'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

export default function FaqSection({ faqs }: { faqs: any[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section>
      <div className="container-x max-w-3xl">
        <SectionHeading eyebrow="FAQs" title="Common Questions, Honest Answers" />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.id} className="card overflow-hidden">
              <button
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-semibold text-ink-800">{f.question}</span>
                <ChevronDown className={cn('h-5 w-5 shrink-0 text-brand-700 transition-transform', open === i && 'rotate-180')} />
              </button>
              {open === i && (
                <div className="border-t border-ink-100 px-6 py-4 text-sm leading-relaxed text-ink-600">
                  {f.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
