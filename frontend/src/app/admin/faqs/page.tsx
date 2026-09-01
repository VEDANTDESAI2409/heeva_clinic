'use client';
import { useCallback, useState } from 'react';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, FormField, StatusBadge } from '@/components/admin/AdminUI';

const EMPTY = { question: '', answer: '', category: 'GENERAL', isActive: true, sortOrder: 1 };

export default function FaqsAdminPage() {
  const { call } = useAdminApi();
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchList = useCallback(() => call('/faqs/admin/all'), [call]);
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() { setIsNew(true); setEditing({ ...EMPTY }); setMsg(''); }
  function openEdit(f: any) { setIsNew(false); setEditing({ ...f }); setMsg(''); }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      const payload = { question: editing.question, answer: editing.answer, category: editing.category, isActive: Boolean(editing.isActive), sortOrder: Number(editing.sortOrder) || 0 };
      if (isNew) {
        const created = await call('/faqs', { method: 'POST', body: payload });
        setData((d: any) => [...d, created]);
      } else {
        const updated = await call(`/faqs/${editing.id}`, { method: 'PATCH', body: payload });
        setData((d: any) => d.map((i: any) => (i.id === updated.id ? updated : i)));
      }
      setEditing(null);
    } catch (e: any) { setMsg(`Error: ${e.message}`); }
    finally { setSaving(false); }
  }

  async function remove(f: any) {
    if (!confirm('Delete this FAQ?')) return;
    try {
      await call(`/faqs/${f.id}`, { method: 'DELETE' });
      setData((d: any) => d.filter((i: any) => i.id !== f.id));
    } catch { /* ignore */ }
  }

  function move(f: any, dir: -1 | 1) {
    if (!data) return;
    const idx = data.findIndex((i: any) => i.id === f.id);
    const swap = data[idx + dir];
    if (!swap) return;
    const next = [...data];
    next[idx] = swap; next[idx + dir] = f;
    setData(next);
    call(`/faqs/${f.id}`, { method: 'PATCH', body: { sortOrder: swap.sortOrder } }).catch(() => {});
    call(`/faqs/${swap.id}`, { method: 'PATCH', body: { sortOrder: f.sortOrder } }).catch(() => {});
  }

  return (
    <div>
      <PageHeader title="FAQs" subtitle="Shown on the homepage accordion."
        action={<button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}><Plus className="h-4 w-4" /> Add FAQ</button>} />

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.length ? (
            <div className="card"><EmptyState message="No FAQs." /></div>
          ) : (
            <div className="card divide-y divide-ink-50">
              {data.map((f: any, i: number) => (
                <div key={f.id} className="flex items-start gap-4 p-5">
                  <div className="flex flex-col gap-1">
                    <button className="rounded p-1 text-ink-300 hover:bg-ink-50 hover:text-ink-600 disabled:opacity-30" disabled={i === 0} onClick={() => move(f, -1)}><ArrowUp className="h-3.5 w-3.5" /></button>
                    <button className="rounded p-1 text-ink-300 hover:bg-ink-50 hover:text-ink-600 disabled:opacity-30" disabled={i === data.length - 1} onClick={() => move(f, 1)}><ArrowDown className="h-3.5 w-3.5" /></button>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-ink-800">{f.question}</p>
                      <StatusBadge status={f.isActive ? 'Active' : 'Hidden'} />
                      <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[10px] font-bold text-ink-500">{f.category}</span>
                    </div>
                    <p className="mt-1 text-sm text-ink-500">{f.answer}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" onClick={() => openEdit(f)}><Pencil className="h-4 w-4" /></button>
                    <button className="rounded-lg p-1.5 text-ink-500 hover:bg-red-50 hover:text-red-600" onClick={() => remove(f)}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'Add FAQ' : 'Edit FAQ'}>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Category">
                <select className="input-field" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                  {['GENERAL', 'APPOINTMENTS', 'SERVICES', 'DIAGNOSTICS'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </FormField>
              <FormField label="Sort Order"><input type="number" className="input-field" value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} /></FormField>
            </div>
            <FormField label="Question *"><input className="input-field" required value={editing.question} onChange={(e) => setEditing({ ...editing, question: e.target.value })} /></FormField>
            <FormField label="Answer *"><textarea className="input-field" rows={4} required value={editing.answer} onChange={(e) => setEditing({ ...editing, answer: e.target.value })} /></FormField>
            <label className="flex items-center gap-2 text-sm text-ink-600">
              <input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
              Active (visible on website)
            </label>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save FAQ'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
