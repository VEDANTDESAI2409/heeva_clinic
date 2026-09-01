'use client';
import { useCallback, useState } from 'react';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import Stars from '@/components/ui/Stars';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, FormField, StatusBadge, Pagination } from '@/components/admin/AdminUI';

const EMPTY = { patientName: '', rating: 5, content: '', service: '', isApproved: false, isFeatured: false };

export default function TestimonialsAdminPage() {
  const { call } = useAdminApi();
  const [page, setPage] = useState(1);
  const [approved, setApproved] = useState('');
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchList = useCallback(
    () => call(`/testimonials/admin/all?page=${page}&limit=12${approved ? `&approved=${approved}` : ''}`),
    [call, page, approved],
  );
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() { setIsNew(true); setEditing({ ...EMPTY }); setMsg(''); }
  function openEdit(t: any) { setIsNew(false); setEditing({ ...t }); setMsg(''); }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      const payload = { patientName: editing.patientName, rating: Number(editing.rating), content: editing.content, service: editing.service || undefined, isApproved: Boolean(editing.isApproved), isFeatured: Boolean(editing.isFeatured) };
      if (isNew) {
        const created = await call('/testimonials', { method: 'POST', body: payload });
        setData((d: any) => ({ ...d, items: [created, ...d.items], total: d.total + 1 }));
      } else {
        const updated = await call(`/testimonials/${editing.id}`, { method: 'PATCH', body: payload });
        setData((d: any) => ({ ...d, items: d.items.map((i: any) => (i.id === updated.id ? updated : i)) }));
      }
      setEditing(null);
    } catch (e: any) { setMsg(`Error: ${e.message}`); }
    finally { setSaving(false); }
  }

  async function toggleApprove(t: any, value: boolean) {
    try {
      const updated = await call(`/testimonials/${t.id}`, { method: 'PATCH', body: { isApproved: value } });
      setData((d: any) => ({ ...d, items: d.items.map((i: any) => (i.id === updated.id ? updated : i)) }));
    } catch { /* ignore */ }
  }

  async function remove(t: any) {
    if (!confirm('Delete this testimonial?')) return;
    try {
      await call(`/testimonials/${t.id}`, { method: 'DELETE' });
      setData((d: any) => ({ ...d, items: d.items.filter((i: any) => i.id !== t.id), total: d.total - 1 }));
    } catch { /* ignore */ }
  }

  return (
    <div>
      <PageHeader title="Testimonials" subtitle="Approve reviews before they appear on the website."
        action={<button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}><Plus className="h-4 w-4" /> Add Testimonial</button>} />

      <div className="card mb-5 flex items-center gap-2 p-4">
        <span className="text-sm text-ink-500">Filter:</span>
        <select className="input-field !w-auto" value={approved} onChange={(e) => { setApproved(e.target.value); setPage(1); }}>
          <option value="">All</option>
          <option value="true">Approved</option>
          <option value="false">Pending approval</option>
        </select>
      </div>

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.items?.length ? (
            <div className="card"><EmptyState message="No testimonials found." /></div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.items.map((t: any) => (
                <div key={t.id} className="card flex flex-col p-5">
                  <div className="flex items-center justify-between">
                    <Stars rating={t.rating} />
                    <StatusBadge status={t.isApproved ? 'Approved' : 'Pending'} />
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">“{t.content}”</p>
                  <div className="mt-4 flex items-center justify-between border-t border-ink-50 pt-3">
                    <div>
                      <p className="text-sm font-bold text-ink-900">{t.patientName}</p>
                      {t.service && <p className="text-xs text-ink-500">{t.service}</p>}
                    </div>
                    <div className="flex gap-1.5">
                      {!t.isApproved ? (
                        <button className="rounded-lg bg-brand-50 p-1.5 text-brand-700 hover:bg-brand-100" onClick={() => toggleApprove(t, true)} title="Approve"><Check className="h-4 w-4" /></button>
                      ) : (
                        <button className="rounded-lg bg-ink-50 p-1.5 text-ink-500 hover:bg-ink-100" onClick={() => toggleApprove(t, false)} title="Unapprove"><X className="h-4 w-4" /></button>
                      )}
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" onClick={() => openEdit(t)}><Pencil className="h-4 w-4" /></button>
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-red-50 hover:text-red-600" onClick={() => remove(t)}><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={setPage} />
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'Add Testimonial' : 'Edit Testimonial'}>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Patient Name *"><input className="input-field" required value={editing.patientName} onChange={(e) => setEditing({ ...editing, patientName: e.target.value })} /></FormField>
              <FormField label="Rating *">
                <select className="input-field" value={editing.rating} onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}>
                  {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} ★</option>)}
                </select>
              </FormField>
            </div>
            <FormField label="Service (optional)"><input className="input-field" value={editing.service || ''} onChange={(e) => setEditing({ ...editing, service: e.target.value })} /></FormField>
            <FormField label="Review *"><textarea className="input-field" rows={4} required value={editing.content} onChange={(e) => setEditing({ ...editing, content: e.target.value })} /></FormField>
            <div className="flex gap-5 text-sm text-ink-600">
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.isApproved} onChange={(e) => setEditing({ ...editing, isApproved: e.target.checked })} /> Approved</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={editing.isFeatured} onChange={(e) => setEditing({ ...editing, isFeatured: e.target.checked })} /> Featured</label>
            </div>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save Testimonial'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
