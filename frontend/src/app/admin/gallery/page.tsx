'use client';
import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import UploadImage, { type UploadImageHandle } from '@/components/admin/UploadImage';
import { assetUrl } from '@/lib/api';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, FormField, StatusBadge } from '@/components/admin/AdminUI';

const EMPTY = { title: '', caption: '', imageUrl: '', category: 'CLINIC', isActive: true, sortOrder: 1 };

export default function GalleryAdminPage() {
  const { call } = useAdminApi();
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const uploadRef = useRef<UploadImageHandle>(null);

  const fetchList = useCallback(() => call('/gallery/admin/all'), [call]);
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() { setIsNew(true); setEditing({ ...EMPTY }); setMsg(''); }
  function openEdit(g: any) { setIsNew(false); setEditing({ ...g }); setMsg(''); }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      // Upload a pending new image FIRST → persistent URL (never a blob URL)
      let imageUrl = editing.imageUrl || '';
      if (uploadRef.current?.hasPendingFile()) {
        imageUrl = await uploadRef.current.upload();
      }
      const payload = { title: editing.title, caption: editing.caption || undefined, imageUrl, category: editing.category, isActive: Boolean(editing.isActive), sortOrder: Number(editing.sortOrder) || 0 };
      if (isNew) {
        const created = await call('/gallery', { method: 'POST', body: payload });
        setData((d: any) => [...d, created]);
      } else {
        const updated = await call(`/gallery/${editing.id}`, { method: 'PATCH', body: payload });
        setData((d: any) => d.map((i: any) => (i.id === updated.id ? updated : i)));
      }
      setEditing(null);
    } catch (e: any) { setMsg(`Error: ${e.message}`); }
    finally { setSaving(false); }
  }

  async function remove(g: any) {
    if (!confirm('Delete this gallery item?')) return;
    try {
      await call(`/gallery/${g.id}`, { method: 'DELETE' });
      setData((d: any) => d.filter((i: any) => i.id !== g.id));
    } catch { /* ignore */ }
  }

  return (
    <div>
      <PageHeader title="Gallery" subtitle="Clinic photos — displayed on the website."
        action={<button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}><Plus className="h-4 w-4" /> Add Photo</button>} />

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.length ? (
            <div className="card"><EmptyState message="No photos yet." /></div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {data.map((g: any) => (
                <div key={g.id} className="card overflow-hidden">
                  <div className="relative h-40 bg-ink-100">
                    {g.imageUrl ? (
                      <Image src={assetUrl(g.imageUrl)} alt={g.title} fill className="object-cover" unoptimized />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-ink-500">No image</div>
                    )}
                    <span className="absolute right-2 top-2"><StatusBadge status={g.isActive ? 'Active' : 'Hidden'} /></span>
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <div>
                      <p className="text-sm font-bold text-ink-900">{g.title}</p>
                      <p className="text-xs text-ink-500">{g.category}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" onClick={() => openEdit(g)}><Pencil className="h-4 w-4" /></button>
                      <button className="rounded-lg p-1.5 text-ink-500 hover:bg-red-50 hover:text-red-600" onClick={() => remove(g)}><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'Add Photo' : 'Edit Photo'}>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <FormField label="Title *"><input className="input-field" required value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></FormField>
            <FormField label="Upload Image *" hint="JPG, JPEG, PNG, WEBP · max 5 MB — saved to persistent storage">
              <UploadImage
                key={editing.id || 'new'}
                initialUrl={editing.imageUrl || ''}
                ref={uploadRef}
              />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Category">
                <select className="input-field" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                  {['CLINIC', 'TEAM', 'EQUIPMENT', 'EVENTS'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </FormField>
              <FormField label="Sort Order"><input type="number" className="input-field" value={editing.sortOrder} onChange={(e) => setEditing({ ...editing, sortOrder: Number(e.target.value) })} /></FormField>
            </div>
            <FormField label="Caption"><input className="input-field" value={editing.caption || ''} onChange={(e) => setEditing({ ...editing, caption: e.target.value })} /></FormField>
            <label className="flex items-center gap-2 text-sm text-ink-600">
              <input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
              Active (visible on website)
            </label>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save Photo'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
