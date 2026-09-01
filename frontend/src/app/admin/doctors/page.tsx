'use client';
import { useCallback, useState } from 'react';
import { Pencil, Plus } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, FormField, StatusBadge } from '@/components/admin/AdminUI';

const EMPTY_DOCTOR = {
  name: '', title: '', specialty: '', bio: '',
  education: '', experience: 0, photoUrl: '', isActive: true,
};

export default function DoctorsAdminPage() {
  const { call } = useAdminApi();
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchList = useCallback(() => call('/doctors/admin/all'), [call]);
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() {
    setIsNew(true);
    setEditing({ ...EMPTY_DOCTOR });
    setMsg('');
  }

  function openEdit(d: any) {
    setIsNew(false);
    setEditing({
      ...d,
      education: Array.isArray(d.education) ? d.education.join('\n') : d.education || '',
    });
    setMsg('');
  }

  async function remove(d: any) {
    if (!confirm(`Delete doctor "${d.name}"? This cannot be undone.`)) return;
    try {
      await call(`/doctors/${d.id}`, { method: 'DELETE' });
      setData((prev: any) => prev.filter((i: any) => i.id !== d.id));
    } catch { /* ignore */ }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      const payload: any = {
        name: editing.name, title: editing.title, specialty: editing.specialty,
        bio: editing.bio, experience: Number(editing.experience) || 0,
        education: JSON.stringify(editing.education.split('\n').map((x: string) => x.trim()).filter(Boolean)),
        photoUrl: editing.photoUrl || null, isActive: Boolean(editing.isActive),
      };
      if (isNew) {
        const created = await call('/doctors', { method: 'POST', body: payload });
        setData((d: any) => [...d, created]);
      } else {
        const updated = await call(`/doctors/${editing.id}`, { method: 'PATCH', body: payload });
        setData((d: any) => d.map((i: any) => (i.id === updated.id ? updated : i)));
      }
      setEditing(null);
    } catch (e: any) { setMsg(`Error: ${e.message}`); }
    finally { setSaving(false); }
  }

  return (
    <div>
      <PageHeader
        title="Doctors"
        subtitle="Doctor profiles shown on the website."
        action={
          <button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}>
            <Plus className="h-4 w-4" /> Add Doctor
          </button>
        }
      />

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.length ? (
            <div className="card"><EmptyState message="No doctors." /></div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {data.map((d: any) => (
                <div key={d.id} className="card flex items-start gap-4 p-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 font-display text-lg font-bold text-white">
                    {d.name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-ink-900">{d.name}</h3>
                      <StatusBadge status={d.isActive ? 'Active' : 'Hidden'} />
                    </div>
                    <p className="text-xs text-ink-500">{d.title}</p>
                    <p className="mt-2 line-clamp-2 text-xs text-ink-500">{d.bio}</p>
                  </div>
                  <button className="btn-secondary !px-3 !py-1.5 text-xs" onClick={() => openEdit(d)}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'Add Doctor' : 'Edit Doctor'} wide>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Name *"><input className="input-field" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></FormField>
              <FormField label="Title (degrees) *"><input className="input-field" required value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></FormField>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Specialty *"><input className="input-field" required value={editing.specialty} onChange={(e) => setEditing({ ...editing, specialty: e.target.value })} /></FormField>
              <FormField label="Experience (years)"><input type="number" className="input-field" value={editing.experience} onChange={(e) => setEditing({ ...editing, experience: e.target.value })} /></FormField>
            </div>
            <FormField label="Photo URL" hint="Optional — until provided, the site shows a monogram card">
              <input className="input-field" value={editing.photoUrl || ''} onChange={(e) => setEditing({ ...editing, photoUrl: e.target.value })} />
            </FormField>
            <FormField label="Bio *"><textarea className="input-field" rows={6} required value={editing.bio} onChange={(e) => setEditing({ ...editing, bio: e.target.value })} /></FormField>
            <FormField label="Education" hint="One degree per line"><textarea className="input-field" rows={3} value={editing.education} onChange={(e) => setEditing({ ...editing, education: e.target.value })} /></FormField>
            <label className="flex items-center gap-2 text-sm text-ink-600">
              <input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
              Active (visible on website)
            </label>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save Doctor'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
