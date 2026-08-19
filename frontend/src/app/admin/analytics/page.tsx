'use client';
import { useCallback } from 'react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, StatCard, TableLoading, ErrorBox } from '@/components/admin/AdminUI';
import { CalendarCheck, MessageSquare, TrendingUp, Users } from 'lucide-react';

export default function AnalyticsPage() {
  const { call } = useAdminApi();
  const { data: summary } = useFetch<any>(useCallback(() => call('/admin/dashboard/summary'), [call]));
  const { data: perDay, loading } = useFetch<any>(useCallback(() => call('/admin/dashboard/appointments-per-day?days=30'), [call]));
  const { data: months } = useFetch<any>(useCallback(() => call('/admin/dashboard/messages-per-month?months=6'), [call]));
  const { data: byStatus } = useFetch<any>(useCallback(() => call('/admin/dashboard/appointments-by-status'), [call]));
  const { data: popular } = useFetch<any>(useCallback(() => call('/admin/dashboard/popular-services'), [call]));

  if (loading) return <TableLoading />;
  if (!summary) return <ErrorBox message="Failed to load analytics" />;

  const maxDay = Math.max(1, ...(perDay || []).map((d: any) => d.count));
  const maxMonth = Math.max(1, ...(months || []).map((m: any) => m.count));

  return (
    <div>
      <PageHeader title="Analytics" subtitle="Booking trends and engagement over time." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Appointments (30d)" value={(perDay || []).reduce((s: number, d: any) => s + d.count, 0)} icon={CalendarCheck} tone="brand" />
        <StatCard label="Total Patients" value={summary.totalPatients} icon={Users} tone="ink" />
        <StatCard label="Messages (6mo)" value={(months || []).reduce((s: number, m: any) => s + m.count, 0)} icon={MessageSquare} tone="amber" />
        <StatCard label="Conversion to Confirmed" value={byStatus?.length ? `${Math.round(((byStatus.find((s: any) => s.status === 'CONFIRMED')?.count || 0) / Math.max(1, summary.totalAppointments)) * 100)}%` : '0%'} icon={TrendingUp} tone="brand" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="mb-5 font-display font-bold text-ink-900">Appointments — Last 30 Days</h2>
          <div className="flex h-48 items-end gap-1">
            {(perDay || []).map((d: any) => (
              <div key={d.date} className="group relative flex-1" title={`${d.date}: ${d.count}`}>
                <div className="rounded-t bg-gradient-to-t from-brand-600 to-brand-400 transition group-hover:from-brand-700" style={{ height: `${Math.max(3, (d.count / maxDay) * 100)}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-ink-500">
            <span>{perDay?.[0]?.date}</span><span>{perDay?.[perDay.length - 1]?.date}</span>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="mb-5 font-display font-bold text-ink-900">Contact Messages — Last 6 Months</h2>
          <div className="space-y-3">
            {(months || []).map((m: any) => (
              <div key={m.month} className="flex items-center gap-3">
                <span className="w-16 text-xs font-semibold text-ink-500">{m.month}</span>
                <div className="h-5 flex-1 rounded-full bg-ink-100">
                  <div className="h-5 rounded-full bg-gradient-to-r from-brand-500 to-brand-600" style={{ width: `${Math.max(4, (m.count / maxMonth) * 100)}%` }} />
                </div>
                <span className="w-6 text-right text-sm font-bold text-ink-800">{m.count}</span>
              </div>
            ))}
            {!months?.length && <p className="text-sm text-ink-500">No messages yet</p>}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="mb-5 font-display font-bold text-ink-900">Status Breakdown</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {(byStatus || []).map((s: any) => (
              <div key={s.status} className="rounded-xl bg-ink-50 p-4 text-center">
                <p className="font-display text-2xl font-extrabold text-ink-900">{s.count}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{s.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="mb-5 font-display font-bold text-ink-900">Top Services</h2>
          {(popular || []).map((p: any, i: number) => {
            const max = Math.max(1, ...(popular || []).map((x: any) => x.count));
            return (
              <div key={p.service} className="mb-3 flex items-center gap-3">
                <span className="w-5 text-sm font-bold text-ink-500">{i + 1}</span>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-ink-700">{p.service}</p>
                  <div className="mt-1 h-3 rounded-full bg-ink-100">
                    <div className="h-3 rounded-full bg-gradient-to-r from-accent-400 to-accent-500" style={{ width: `${(p.count / max) * 100}%` }} />
                  </div>
                </div>
                <span className="text-sm font-bold text-ink-800">{p.count}</span>
              </div>
            );
          })}
          {!popular?.length && <p className="text-sm text-ink-500">No data yet</p>}
        </div>
      </div>
    </div>
  );
}
