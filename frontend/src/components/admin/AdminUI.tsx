'use client';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';

// Lazy modal — its code joins the bundle only when a modal is first opened
const Modal = dynamic(() => import('./Modal'), { ssr: false });

/* ── Page header with consistent spacing ─────────────────────────────────── */
export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
}

/* ── Stat card — consistent icon chip + label/value ──────────────────────── */
const TONES = {
  brand: 'bg-brand-50 text-brand-700',
  navy: 'bg-[#E8EEF9] text-[#002966]',
  teal: 'bg-[#E0F5F4] text-[#019F99]',
  amber: 'bg-accent-50 text-accent-500',
  red: 'bg-red-50 text-red-500',
  ink: 'bg-ink-100 text-ink-500',
} as const;

export function StatCard({
  label, value, icon: Icon, tone = 'brand', hint,
}: {
  label: string; value: string | number; icon: any; tone?: keyof typeof TONES; hint?: string;
}) {
  return (
    <div className="card flex items-center gap-4 p-5 transition hover:shadow-lift">
      <span className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-xl', TONES[tone])}>
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <p className="font-display text-2xl font-extrabold leading-tight text-ink-900">{value}</p>
        <p className="truncate text-xs text-ink-500">{label}</p>
        {hint && <p className="truncate text-[10px] text-ink-300">{hint}</p>}
      </div>
    </div>
  );
}

/* ── Card wrapper for tables/panels with a title bar ─────────────────────── */
export function Panel({
  title, subtitle, action, children, className, padded = true,
}: {
  title?: string; subtitle?: string; action?: React.ReactNode; children: React.ReactNode;
  className?: string; padded?: boolean;
}) {
  return (
    <div className={cn('card overflow-hidden', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 border-b border-ink-100 px-5 py-4">
          <div>
            {title && <h2 className="font-display text-sm font-bold text-ink-900">{title}</h2>}
            {subtitle && <p className="mt-0.5 text-xs text-ink-500">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={padded ? 'p-5' : ''}>{children}</div>
    </div>
  );
}

/* ── Filter bar — consistent search + filter row ─────────────────────────── */
export function FilterBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="card mb-5 flex flex-wrap items-center gap-3 p-4">{children}</div>
  );
}

/* ── Status badges ───────────────────────────────────────────────────────── */
const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-accent-50 text-accent-600 border-accent-200',
  CONFIRMED: 'bg-brand-50 text-brand-700 border-brand-200',
  COMPLETED: 'bg-ink-100 text-ink-600 border-ink-200',
  CANCELLED: 'bg-red-50 text-red-600 border-red-200',
  NO_SHOW: 'bg-red-50 text-red-600 border-red-200',
  NEW: 'bg-accent-50 text-accent-600 border-accent-200',
  IN_PROGRESS: 'bg-brand-50 text-brand-700 border-brand-200',
  RESOLVED: 'bg-ink-100 text-ink-600 border-ink-200',
  CLOSED: 'bg-ink-100 text-ink-500 border-ink-200',
  Active: 'bg-brand-50 text-brand-700 border-brand-200',
  Hidden: 'bg-ink-100 text-ink-500 border-ink-200',
  Published: 'bg-brand-50 text-brand-700 border-brand-200',
  Draft: 'bg-ink-100 text-ink-500 border-ink-200',
  Approved: 'bg-brand-50 text-brand-700 border-brand-200',
  ADMIN: 'bg-brand-800 text-white border-brand-800',
  EDITOR: 'bg-[#E8EEF9] text-[#002966] border-[#C9D8F0]',
  VIEWER: 'bg-ink-100 text-ink-600 border-ink-200',
  true: 'bg-brand-50 text-brand-700 border-brand-200',
  false: 'bg-ink-100 text-ink-500 border-ink-200',
};

export function StatusBadge({ status }: { status: string | boolean }) {
  const key = String(status);
  return (
    <span className={cn(
      'inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide whitespace-nowrap',
      STATUS_STYLES[key] || 'bg-ink-100 text-ink-600 border-ink-200',
    )}>
      {key}
    </span>
  );
}

/* ── Status filter pills ─────────────────────────────────────────────────── */
export function StatusTabs({ options, value, onChange }: {
  options: { value: string; label: string; count?: number }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {options.map((o) => {
        const active = value === o.value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
              active
                ? 'bg-brand-800 text-white shadow-lift'
                : 'bg-ink-100 text-ink-500 hover:bg-ink-200 hover:text-ink-700',
            )}
          >
            {o.label}
            {typeof o.count === 'number' && (
              <span className={cn('ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold', active ? 'bg-white/20' : 'bg-white')}>
                {o.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export { Modal };

export function EmptyState({ message, icon }: { message: string; icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 py-14 text-center text-sm text-ink-500">
      {icon}
      {message}
    </div>
  );
}

export function TableLoading({ rows = 6 }: { rows?: number }) {
  return (
    <div className="card divide-y divide-ink-50">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-5">
          <div className="h-9 w-9 animate-pulse rounded-full bg-ink-100" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-1/3 animate-pulse rounded bg-ink-100" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-ink-100/70" />
          </div>
          <div className="h-6 w-20 animate-pulse rounded-full bg-ink-100" />
        </div>
      ))}
    </div>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="card flex flex-col items-center gap-3 border-red-200 bg-red-50/50 p-8 text-center">
      <p className="text-sm text-red-700">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary !px-4 !py-2 text-xs">Retry</button>
      )}
    </div>
  );
}

export function FormField({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label className="label-field">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-ink-500">{hint}</p>}
    </div>
  );
}

export function Pagination({ page, pages, onPage }: { page: number; pages: number; onPage: (p: number) => void }) {
  if (pages <= 1) return null;
  return (
    <div className="mt-5 flex items-center justify-center gap-2 text-sm">
      <button className="btn-secondary !px-3 !py-1.5 text-xs" disabled={page <= 1} onClick={() => onPage(page - 1)}>← Prev</button>
      <span className="px-3 text-xs text-ink-500">Page {page} of {pages}</span>
      <button className="btn-secondary !px-3 !py-1.5 text-xs" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next →</button>
    </div>
  );
}
