import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * HEEVA Clinic logo — official logo image (public/images/logo.png).
 * Rendered inside a white tile so it looks clean on both light & dark backgrounds.
 */
export default function Logo({ dark = false, size = 'md' }: { dark?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const tile = {
    sm: 'h-9 w-9 rounded-lg',
    md: 'h-11 w-11 rounded-xl',
    lg: 'h-14 w-14 rounded-2xl',
  }[size];

  const word = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  }[size];

  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="HEEVA Clinic — Home">
      <span
        className={cn(
          'relative flex shrink-0 items-center justify-center overflow-hidden bg-white p-1 shadow-card ring-1 ring-ink-100 transition group-hover:scale-105',
          tile,
        )}
      >
        <Image
          src="/images/logo.webp"
          alt="HEEVA Clinic logo"
          width={96}
          height={96}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="leading-tight">
        <span className={cn('block font-display font-extrabold tracking-tight', word, dark ? 'text-white' : 'text-ink-900')}>
          HEEVA<span className={dark ? 'text-brand-400' : 'text-brand-800'}> Clinic</span>
        </span>
        <span className={cn('block text-[10px] font-medium uppercase tracking-[0.18em]', dark ? 'text-ink-300' : 'text-ink-500')}>
          Trust · Care · Evidence
        </span>
      </span>
    </Link>
  );
}
