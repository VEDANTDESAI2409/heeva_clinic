'use client';
/* ============================================================================
 * Admin charts — extracted so they can be code-split with next/dynamic
 * (ssr: false). Kept out of the initial route bundle to reduce TBT.
 * ========================================================================== */

export function BarChart({ data }: { data: { date: string; count: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <div className="flex h-40 items-end gap-1.5">
      {data.map((d) => (
        <div key={d.date} className="group relative flex-1" title={`${d.date}: ${d.count}`}>
          <div
            className="rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400 transition group-hover:from-brand-700"
            style={{ height: `${Math.max(4, (d.count / max) * 100)}%` }}
          />
          <div className="mt-1 hidden text-center text-[9px] text-ink-500 group-hover:block">{d.count}</div>
        </div>
      ))}
    </div>
  );
}

export function Donut({ data }: { data: { status: string; count: number }[] }) {
  const total = data.reduce((s, d) => s + d.count, 0) || 1;
  const colors: Record<string, string> = {
    PENDING: '#F59E0B', CONFIRMED: '#019F99', COMPLETED: '#64748B', CANCELLED: '#EF4444', NO_SHOW: '#94A3B8',
  };
  let acc = 0;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div
        className="h-36 w-36 shrink-0 rounded-full"
        style={{
          background: `conic-gradient(${data
            .map((d) => `${colors[d.status] || '#94a3b8'} ${(acc / total) * 360}deg ${(acc += d.count) / total * 360}deg`)
            .join(', ')})`,
        }}
      />
      <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-xs">
        {data.map((d) => (
          <div key={d.status} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[d.status] || '#94a3b8' }} />
            <span className="font-medium text-ink-600">{d.status}</span>
            <span className="font-bold text-ink-900">{d.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Lightweight horizontal bars used on the Analytics page. */
export function HBar({ label, value, max, tone = 'teal' }: { label: string; value: number; max: number; tone?: 'teal' | 'amber' }) {
  const pct = Math.max(4, (value / Math.max(1, max)) * 100);
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="w-5 text-sm font-bold text-ink-500">{label}</span>
      <div className="flex-1">
        <div className="mt-1 h-3 rounded-full bg-ink-100">
          <div
            className={`h-3 rounded-full ${tone === 'teal' ? 'bg-gradient-to-r from-brand-400 to-brand-600' : 'bg-gradient-to-r from-accent-400 to-accent-500'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
