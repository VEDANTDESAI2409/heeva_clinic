'use client';
import { useCallback, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import ServiceIcon from '@/components/site/ServiceIcon';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, FormField, StatusBadge } from '@/components/admin/AdminUI';

const EMPTY = { name: '', shortDescription: '', description: '', icon: 'Stethoscope', features: '', isActive: true, sortOrder: 1, seoTitle: '', seoDescription: '' };

export default function ServicesAdminPage() {
  const { call } = useAdminApi();
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchList = useCallback(() => call('/services/admin/all'), [call]);
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() { setIsNew(true); setEditing({ ...EMPTY }); setMsg(''); }
  function openEdit(s: any) {
    setIsNew(false);
    setEditing({ ...s, features: Array.isArray(s.features) ? s.features.join('\n') : '' });
    setMsg('');
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      const payload = {
        ...editing,
        features: JSON.stringify(editing.features.split('\n').map((f: string) => f.trim()).filter(Boolean)),
        isActive: Boolean(editing.isActive),
      };
      delete payload.id; delete payload.createdAt; delete payload.updatedAt; delete payload.appointments;
      if (isNew) {
        const created = await call('/services', { method: 'POST', body: payload });
        setData((d: any) => ({ ...d, items: [...d.items, created] }));
      } else {
        const updated = await call(`/services/${editing.id}`, { method: 'PATCH', body: payload });
        setData((d: any) => ({ ...d, items: d.items.map((i: any) => (i.id === updated.id ? updated : i)) }));
      }
      setEditing(null);
    } catch (e: any) { setMsg(`Error: ${e.message}`); }
    finally { setSaving(false); }
  }

  async function remove(s: any) {
    if (!confirm(`Delete service "${s.name}"?`)) return;
    try {
      await call(`/services/${s.id}`, { method: 'DELETE' });
      setData((d: any) => ({ ...d, items: d.items.filter((i: any) => i.id !== s.id) }));
    } catch { /* ignore */ }
  }

  return (
    <div>
      <PageHeader title="Services" subtitle={`${data?.total ?? 0} services — these power the public Services page.`}
        action={<button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}><Plus className="h-4 w-4" /> Add Service</button>} />

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.items?.length ? (
            <div className="card"><EmptyState message="No services." /></div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.items.map((s: any) => (
                <div key={s.id} className="card flex flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <ServiceIcon name={s.icon} className="h-5 w-5" />
                    </span>
                    <StatusBadge status={s.isActive ? 'Active' : 'Hidden'} />
                  </div>
                  <h3 className="mt-3 font-display font-bold text-ink-900">{s.name}</h3>
                  <p className="mt-1 line-clamp-2 flex-1 text-xs text-ink-500">{s.shortDescription}</p>
                  <div className="mt-4 flex justify-end gap-1.5 border-t border-ink-50 pt-3">
                    <button className="btn-secondary !px-3 !py-1.5 text-xs" onClick={() => openEdit(s)}><Pencil className="h-3.5 w-3.5" /> Edit</button>
                    <button className="btn-secondary !px-3 !py-1.5 !text-red-600 !border-red-200 hover:!bg-red-50 text-xs" onClick={() => remove(s)}><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'Add Service' : 'Edit Service'} wide>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Name *"><input className="input-field" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></FormField>
              <FormField label="Icon (lucide name)">
                <select className="input-field" value={editing.icon} onChange={(e) => setEditing({ ...editing, icon: e.target.value })}>
                  {['Stethoscope', 'Activity', 'ShieldCheck', 'HeartPulse', 'ClipboardCheck', 'BedDouble', 'Microscope', 'HeartHandshake', 'BookOpen'].map((i) => <option key={i}>{i}</option>)}
                </select>
              </FormField>
            </div>
            <FormField label="Short Description *"><input className="input-field" required value={editing.shortDescription} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} /></FormField>
            <FormField label="Full Description *"><textarea className="input-field" rows={4} required value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></FormField>
            <FormField label="Features / What's included" hint="One item per line">
              <textarea className="input-field" rows={6} value={editing.features} onChange={(e) => setEditing({ ...editing, features: e.target.value })} />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField label="Sort Order"><input type="number" className="input-field" value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} /></FormField>
              <FormField label="SEO Title"><input className="input-field" value={editing.seoTitle || ''} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} /></FormField>
              <FormField label="SEO Description"><input className="input-field" value={editing.seoDescription || ''} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} /></FormField>
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-600">
              <input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
              Active (visible on website)
            </label>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save Service'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
