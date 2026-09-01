'use client';
import { useCallback, useState } from 'react';
import { CalendarCheck, Eye, Search, Trash2 } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import ExportButton from '@/components/admin/ExportButton';
import {
  PageHeader, StatusBadge, Modal, EmptyState, TableLoading, ErrorBox,
  Pagination, FormField, Panel, FilterBar, StatusTabs,
} from '@/components/admin/AdminUI';
import { formatDateLong } from '@/lib/utils';

const STATUSES = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'];

/** Map an appointment to Excel columns (column order = header order) */
const appointmentToRow = (a: any) => ({
  'Booking Ref': a.bookingRef,
  'Patient Name': a.patientName,
  Phone: a.patientPhone,
  Email: a.patientEmail || '',
  Age: a.patientAge ?? '',
  Gender: a.patientGender || '',
  Service: a.serviceName || 'General Consultation',
  Date: a.date,
  Time: a.time,
  Status: a.status,
  Source: a.source,
  Reason: a.reason || '',
  'Admin Notes': a.adminNotes || '',
  'Booked At': a.createdAt ? new Date(a.createdAt).toLocaleString('en-IN') : '',
});

export default function AppointmentsAdminPage() {
  const { call } = useAdminApi();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [view, setView] = useState<any>(null);
  const [edit, setEdit] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  const fetchList = useCallback(
    () => call(`/appointments?page=${page}&limit=15${status ? `&status=${status}` : ''}${q ? `&q=${q}` : ''}`),
    [call, page, status, q],
  );
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  async function removeAppointment(a: any) {
    if (!confirm(`Delete appointment ${a.bookingRef} (${a.patientName})? This cannot be undone.`)) return;
    try {
      await call(`/appointments/${a.id}`, { method: 'DELETE' });
      setData((d: any) => ({ ...d, items: d.items.filter((i: any) => i.id !== a.id), total: d.total - 1 }));
    } catch { /* ignore */ }
  }

  async function saveStatus(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveMsg('');
    try {
      const updated = await call(`/appointments/${edit.id}`, {
        method: 'PATCH',
        body: { status: edit.status, adminNotes: edit.adminNotes, date: edit.date, time: edit.time },
      });
      setData((d: any) => ({
        ...d,
        items: d.items.map((i: any) => (i.id === updated.id ? updated : i)),
      }));
      setSaveMsg('Saved ✅');
      setTimeout(() => { setEdit(null); setSaveMsg(''); }, 700);
    } catch (e: any) {
      setSaveMsg(`Error: ${e.message}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Appointments"
        subtitle="Manage booking requests and update statuses."
        action={
          <ExportButton
            filename={`HEEVA-Appointments-${new Date().toISOString().slice(0, 10)}`}
            fetchAll={() => call('/appointments?limit=10000').then((r: any) => r.items)}
            mapRow={appointmentToRow}
          />
        }
      />

      {/* Filters — status tabs + search */}
      <FilterBar>
        <StatusTabs
          value={status}
          onChange={(v) => { setStatus(v); setPage(1); }}
          options={[
            { value: '', label: 'All' },
            ...STATUSES.map((s) => ({ value: s, label: s })),
          ]}
        />
        <div className="relative ml-auto min-w-56 flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            className="input-field !pl-9"
            placeholder="Search name, phone, ref…"
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
          />
        </div>
      </FilterBar>

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.items?.length ? (
            <div className="card"><EmptyState message="No appointments found." /></div>
          ) : (
            <Panel padded={false} className="!overflow-x-auto">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-500">
                    <th className="px-5 py-3">Booking Ref</th>
                    <th className="px-5 py-3">Patient</th>
                    <th className="px-5 py-3">Service</th>
                    <th className="px-5 py-3">Date & Time</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Source</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((a: any) => (
                    <tr key={a.id} className="border-b border-ink-50 transition hover:bg-ink-50/50">
                      <td className="px-5 py-3.5 font-mono text-xs font-bold text-brand-700">{a.bookingRef}</td>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-ink-800">{a.patientName}</p>
                        <p className="text-xs text-ink-500">{a.patientPhone}{a.patientEmail ? ` · ${a.patientEmail}` : ''}</p>
                      </td>
                      <td className="px-5 py-3.5 text-ink-600">{a.serviceName || 'General Consultation'}</td>
                      <td className="px-5 py-3.5 text-ink-600">
                        <p>{a.date}</p>
                        <p className="text-xs text-ink-500">{a.time}</p>
                      </td>
                      <td className="px-5 py-3.5"><StatusBadge status={a.status} /></td>
                      <td className="px-5 py-3.5 text-xs text-ink-500">{a.source}</td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" onClick={() => setView(a)} title="View">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" onClick={() => { setEdit({ ...a, status: a.status, adminNotes: a.adminNotes || '', date: a.date, time: a.time }); setSaveMsg(''); }} title="Update status">
                            <CalendarCheck className="h-4 w-4" />
                          </button>
                          <button className="rounded-lg p-1.5 text-ink-500 hover:bg-red-50 hover:text-red-600" onClick={() => removeAppointment(a)} title="Delete">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          )}
          <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={setPage} />
        </>
      )}

      {/* View modal */}
      <Modal open={!!view} onClose={() => setView(null)} title={`Appointment — ${view?.bookingRef || ''}`}>
        {view && (
          <dl className="space-y-3 text-sm">
            {[
              ['Patient', view.patientName],
              ['Phone', view.patientPhone],
              ['Email', view.patientEmail || '—'],
              ['Age / Gender', `${view.patientAge ?? '—'} / ${view.patientGender || '—'}`],
              ['Service', view.serviceName || 'General Consultation'],
              ['Date', formatDateLong(view.date)],
              ['Time', view.time],
              ['Reason', view.reason || '—'],
              ['Admin Notes', view.adminNotes || '—'],
              ['Status', view.status],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4 border-b border-ink-50 pb-2">
                <dt className="w-32 shrink-0 font-semibold text-ink-500">{k}</dt>
                <dd className="text-ink-700">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </Modal>

      {/* Edit status modal */}
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Update Appointment">
        {edit && (
          <form onSubmit={saveStatus} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Status *">
                <select className="input-field" value={edit.status} onChange={(e) => setEdit({ ...edit, status: e.target.value })}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </FormField>
              <FormField label="Date *">
                <input type="date" className="input-field" value={edit.date} onChange={(e) => setEdit({ ...edit, date: e.target.value })} />
              </FormField>
              <FormField label="Time *">
                <input type="time" className="input-field" value={edit.time} onChange={(e) => setEdit({ ...edit, time: e.target.value })} />
              </FormField>
            </div>
            <FormField label="Admin Notes (internal)">
              <textarea className="input-field" rows={3} value={edit.adminNotes} onChange={(e) => setEdit({ ...edit, adminNotes: e.target.value })} />
            </FormField>
            {saveMsg && <p className="text-sm text-brand-700">{saveMsg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
            <p className="text-xs text-ink-500">
              Setting status to <strong>CONFIRMED</strong> sends the patient a confirmation email automatically.
            </p>
          </form>
        )}
      </Modal>
    </div>
  );
}
