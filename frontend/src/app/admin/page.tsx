'use client';
import { useCallback, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight, CalendarCheck, Clock, FileSpreadsheet, FileText, Inbox, Mail, Users,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, StatCard, ErrorBox, TableLoading, Panel, StatusBadge } from '@/components/admin/AdminUI';
import { formatDateLong } from '@/lib/utils';

// Code-split charts — loaded on demand (not part of initial dashboard bundle)
const BarChart = dynamic(() => import('@/components/admin/charts').then((m) => m.BarChart), {
  ssr: false,
  loading: () => <div className="flex h-40 items-center justify-center text-xs text-ink-500">Loading chart…</div>,
});
const Donut = dynamic(() => import('@/components/admin/charts').then((m) => m.Donut), {
  ssr: false,
  loading: () => <div className="flex h-36 items-center justify-center text-xs text-ink-500">Loading chart…</div>,
});

export default function DashboardPage() {
  const { call } = useAdminApi();
  // refresh counter — bump it to re-fetch everything (Retry button)
  const [refresh, setRefresh] = useState(0);

  const { data: summary, loading, error } = useFetch<any>(
    () => call('/admin/dashboard/summary'),
    [call, refresh],
  );
  // Secondary sections are independent — one failure never blocks the rest.
  const { data: byStatus } = useFetch<any>(
    () => call('/admin/dashboard/appointments-by-status'),
    [call, refresh],
  );
  const { data: perDay } = useFetch<any>(
    () => call('/admin/dashboard/appointments-per-day?days=14'),
    [call, refresh],
  );
  const { data: recent } = useFetch<any>(
    () => call('/appointments?limit=6'),
    [call, refresh],
  );

  if (loading) return <TableLoading />;
  if (error || !summary) {
    return (
      <ErrorBox
        message={
          error ||
          'Failed to load dashboard data. Make sure the backend is running (cd backend && npm run start:dev) and refresh.'
        }
        onRetry={() => setRefresh((r) => r + 1)}
      />
    );
  }

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-950 via-brand-900 to-brand-800 p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/5 blur-2xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-20 right-32 h-40 w-40 rounded-full bg-brand-500/20 blur-2xl" aria-hidden />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-200">{today}</p>
            <h2 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
              Welcome back{summary.todayAppointments > 0 ? ` — ${summary.todayAppointments} appointment${summary.todayAppointments > 1 ? 's' : ''} today` : ' 👋'}
            </h2>
            <p className="mt-1 text-sm text-brand-200/80">Here&apos;s what&apos;s happening at the clinic.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/appointments" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-900 transition hover:bg-brand-50">
              <CalendarCheck className="h-4 w-4" /> Appointments
            </Link>
            <Link href="/admin/exports" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">
              <FileSpreadsheet className="h-4 w-4" /> Excel Exports
            </Link>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Appointments Today" value={summary.todayAppointments} icon={CalendarCheck} tone="teal" hint="for today's date" />
        <StatCard label="Pending Approval" value={summary.pendingAppointments} icon={Clock} tone="amber" hint="awaiting confirmation" />
        <StatCard label="Total Patients" value={summary.totalPatients} icon={Users} tone="navy" hint="in clinic records" />
        <StatCard label="Unread Messages" value={summary.unreadMessages} icon={Inbox} tone="red" hint="contact form inbox" />
      </div>

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Appointments — Last 14 Days" subtitle="Bookings per day">
          {perDay ? <BarChart data={perDay} /> : <p className="text-sm text-ink-500">No data</p>}
        </Panel>
        <Panel title="By Status" subtitle="Distribution of all bookings">
          {byStatus?.length ? <Donut data={byStatus} /> : <p className="text-sm text-ink-500">No data yet</p>}
        </Panel>
      </div>

      {/* Recent appointments + quick actions */}
      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <Panel
          title="Recent Appointments"
          subtitle="Latest booking requests"
          padded={false}
          action={
            <Link href="/admin/appointments" className="text-xs font-semibold text-brand-700 hover:text-brand-700">
              View all →
            </Link>
          }
        >
          {!recent?.items?.length ? (
            <p className="p-6 text-sm text-ink-500">No appointments yet.</p>
          ) : (
            <ul className="divide-y divide-ink-50">
              {recent.items.map((a: any) => (
                <li key={a.id} className="flex items-center gap-3 px-5 py-3 transition hover:bg-ink-50/60">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                    {a.patientName.split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink-800">{a.patientName}</p>
                    <p className="truncate text-xs text-ink-500">
                      {a.serviceName || 'General Consultation'} · {a.date} {a.time}
                    </p>
                  </div>
                  <StatusBadge status={a.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Quick Actions" subtitle="Common tasks">
          <div className="grid gap-2.5">
            {[
              ['New Appointment', '/admin/appointments', CalendarCheck],
              ['Add Patient', '/admin/patients', Users],
              ['Write Blog', '/admin/blogs', FileText],
              ['Review Testimonials', '/admin/testimonials', Mail],
              ['Clinic Inbox', '/admin/messages', Inbox],
              ['Excel Exports', '/admin/exports', FileSpreadsheet],
            ].map(([label, href, Icon]: any) => (
              <Link key={href} href={href} className="group flex items-center justify-between rounded-xl border border-ink-100 bg-ink-50/60 px-4 py-2.5 text-sm font-semibold text-ink-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700">
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" /> {label}
                </span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
