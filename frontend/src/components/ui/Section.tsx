import { cn } from '@/lib/utils';

export function Section({ className, children, id }: { className?: string; children: React.ReactNode; id?: string }) {
  return <section id={id} className={cn('py-16 sm:py-24', className)}>{children}</section>;
}

export function SectionHeading({
  eyebrow, title, subtitle, align = 'center', dark = false,
}: {
  eyebrow?: string; title: string; subtitle?: string; align?: 'center' | 'left'; dark?: boolean;
}) {
  return (
    <div className={cn('mb-12 max-w-2xl', align === 'center' ? 'mx-auto text-center' : 'text-left')}>
      {eyebrow && (
        <span className={cn('chip mb-4', dark && 'bg-white/10 text-brand-200')}>{eyebrow}</span>
      )}
      <h2 className={cn('font-display text-3xl font-extrabold tracking-tight sm:text-4xl', dark ? 'text-white' : 'text-ink-900')}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', dark ? 'text-ink-300' : 'text-ink-500')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
