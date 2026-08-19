import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const styles: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-lift',
  secondary: 'border border-ink-200 bg-white text-ink-700 hover:border-brand-400 hover:text-brand-700',
  accent: 'bg-accent-500 text-white hover:bg-accent-600 shadow-lift',
  ghost: 'text-ink-600 hover:bg-ink-100 hover:text-ink-900',
  danger: 'bg-red-500 text-white hover:bg-red-600',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export function Button({
  href, variant = 'primary', size = 'md', className, children, ...props
}: {
  href?: string; variant?: Variant; size?: Size; className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }) {
  const cls = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none',
    styles[variant], sizes[size], className,
  );
  if (href) {
    return (
      <Link href={href} className={cls}>{children}</Link>
    );
  }
  return <button className={cls} {...props}>{children}</button>;
}
