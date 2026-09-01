'use client';
import { useCallback, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import ExportButton from '@/components/admin/ExportButton';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, Pagination, FormField, Panel } from '@/components/admin/AdminUI';
import { formatDate } from '@/lib/utils';

const EMPTY = { firstName: '', lastName: '', email: '', phone: '', gender: '', bloodGroup: '', city: '', notes: '' };

/** Map a patient to Excel columns */
const patientToRow = (p: any) => ({
  'First Name': p.firstName,
  'Last Name': p.lastName,
  Email: p.email || '',
  Phone: p.phone,
  Gender: p.gender || '',
  'Blood Group': p.bloodGroup || '',
  City: p.city || '',
  Appointments: p._count?.appointments ?? 0,
  'Registered At': p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-IN') : '',
});

export default function PatientsAdminPage() {
  const { call } = useAdminApi();
  const [page, setPage] = useState(1);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchList = useCallback(
    () => call(`/patients?page=${page}&limit=15${q ? `&q=${q}` : ''}`),
    [call, page, q],
  );
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() { setIsNew(true); setEditing({ ...EMPTY }); setMsg(''); }
  function openEdit(p: any) { setIsNew(false); setEditing({ ...p }); setMsg(''); }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const payload = {
        firstName: editing.firstName, lastName: editing.lastName, email: editing.email || undefined,
        phone: editing.phone, gender: editing.gender || undefined, bloodGroup: editing.bloodGroup || undefined,
        city: editing.city || undefined, notes: editing.notes || undefined,
      };
      if (isNew) {
        const created = await call('/patients', { method: 'POST', body: payload });
        setData((d: any) => ({ ...d, items: [created, ...d.items], total: d.total + 1 }));
      } else {
        const updated = await call(`/patients/${editing.id}`, { method: 'PATCH', body: payload });
        setData((d: any) => ({ ...d, items: d.items.map((i: any) => (i.id === updated.id ? updated : i)) }));
      }
      setEditing(null);
    } catch (e: any) {
      setMsg(`Error: ${e.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function remove(p: any) {
    if (!confirm(`Delete patient ${p.firstName} ${p.lastName}? This cannot be undone.`)) return;
    try {
      await call(`/patients/${p.id}`, { method: 'DELETE' });
      setData((d: any) => ({ ...d, items: d.items.filter((i: any) => i.id !== p.id), total: d.total - 1 }));
    } catch { /* ignore */ }
  }

  return (
    <div>
      <PageHeader
        title="Patients"
        subtitle="Patient directory — auto-created from bookings, editable here."
        action={
          <>
            <ExportButton
              filename={`HEEVA-Patients-${new Date().toISOString().slice(0, 10)}`}
              fetchAll={() => call('/patients?limit=10000').then((r: any) => r.items)}
              mapRow={patientToRow}
            />
            <button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}>
              <Plus className="h-4 w-4" /> Add Patient
            </button>
          </>
        }
      />

      <div className="card mb-5 p-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input className="input-field !pl-9" placeholder="Search name, phone, email…"
            value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        </div>
      </div>

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.items?.length ? (
            <div className="card"><EmptyState message="No patients yet." /></div>
          ) : (
            <Panel padded={false} className="!overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-500">
                    <th className="px-5 py-3">Patient</th>
                    <th className="px-5 py-3">Contact</th>
                    <th className="px-5 py-3">Gender</th>
                    <th className="px-5 py-3">Blood Group</th>
                    <th className="px-5 py-3">Appointments</th>
                    <th className="px-5 py-3">Joined</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((p: any) => (
                    <tr key={p.id} className="border-b border-ink-50 hover:bg-ink-50/50">
                      <td className="px-5 py-3.5 font-semibold text-ink-800">{p.firstName} {p.lastName}</td>
                      <td className="px-5 py-3.5">
                        <p className="text-ink-600">{p.phone}</p>
                        {p.email && <p className="text-xs text-ink-500">{p.email}</p>}
                      </td>
                      <td className="px-5 py-3.5 text-ink-600">{p.gender || '—'}</td>
                      <td className="px-5 py-3.5 text-ink-600">{p.bloodGroup || '—'}</td>
                      <td className="px-5 py-3.5 text-ink-600">{p._count?.appointments ?? 0}</td>
                      <td className="px-5 py-3.5 text-xs text-ink-500">{formatDate(p.createdAt)}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-1.5">
                          <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" onClick={() => openEdit(p)}><Pencil className="h-4 w-4" /></button>
                          <button className="rounded-lg p-1.5 text-ink-500 hover:bg-red-50 hover:text-red-600" onClick={() => remove(p)}><Trash2 className="h-4 w-4" /></button>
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

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'Add Patient' : 'Edit Patient'}>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="First Name *"><input className="input-field" required value={editing.firstName} onChange={(e) => setEditing({ ...editing, firstName: e.target.value })} /></FormField>
              <FormField label="Last Name *"><input className="input-field" required value={editing.lastName} onChange={(e) => setEditing({ ...editing, lastName: e.target.value })} /></FormField>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Phone *"><input className="input-field" required value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} /></FormField>
              <FormField label="Email"><input type="email" className="input-field" value={editing.email || ''} onChange={(e) => setEditing({ ...editing, email: e.target.value })} /></FormField>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <FormField label="Gender">
                <select className="input-field" value={editing.gender || ''} onChange={(e) => setEditing({ ...editing, gender: e.target.value })}>
                  <option value="">—</option><option>MALE</option><option>FEMALE</option><option>OTHER</option>
                </select>
              </FormField>
              <FormField label="Blood Group">
                <select className="input-field" value={editing.bloodGroup || ''} onChange={(e) => setEditing({ ...editing, bloodGroup: e.target.value })}>
                  <option value="">—</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((b) => <option key={b}>{b}</option>)}
                </select>
              </FormField>
              <FormField label="City"><input className="input-field" value={editing.city || ''} onChange={(e) => setEditing({ ...editing, city: e.target.value })} /></FormField>
            </div>
            <FormField label="Notes"><textarea className="input-field" rows={3} value={editing.notes || ''} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} /></FormField>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save Patient'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
