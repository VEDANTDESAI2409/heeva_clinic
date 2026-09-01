'use client';
import { useCallback, useState } from 'react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, FormField, StatusBadge, Panel } from '@/components/admin/AdminUI';
import { formatDate } from '@/lib/utils';

const EMPTY = { title: '', excerpt: '', content: '', tags: '', published: false, seoTitle: '', seoDescription: '' };

export default function BlogsAdminPage() {
  const { call } = useAdminApi();
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [preview, setPreview] = useState('');

  const fetchList = useCallback(() => call('/blogs/admin/all'), [call]);
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() { setIsNew(true); setEditing({ ...EMPTY }); setPreview(''); setMsg(''); }
  function openEdit(b: any) {
    setIsNew(false);
    setEditing({ ...b, tags: (b.tags || []).join(', ') });
    setPreview('');
    setMsg('');
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      const payload: any = {
        title: editing.title, excerpt: editing.excerpt, content: editing.content,
        tags: JSON.stringify(editing.tags.split(',').map((t: string) => t.trim()).filter(Boolean)),
        published: Boolean(editing.published),
        seoTitle: editing.seoTitle || undefined, seoDescription: editing.seoDescription || undefined,
      };
      if (isNew) {
        const created = await call('/blogs', { method: 'POST', body: payload });
        setData((d: any) => ({ ...d, items: [created, ...d.items], total: d.total + 1 }));
      } else {
        const updated = await call(`/blogs/${editing.id}`, { method: 'PATCH', body: payload });
        setData((d: any) => ({ ...d, items: d.items.map((i: any) => (i.id === updated.id ? updated : i)) }));
      }
      setEditing(null);
    } catch (e: any) { setMsg(`Error: ${e.message}`); }
    finally { setSaving(false); }
  }

  async function remove(b: any) {
    if (!confirm(`Delete "${b.title}"?`)) return;
    try {
      await call(`/blogs/${b.id}`, { method: 'DELETE' });
      setData((d: any) => ({ ...d, items: d.items.filter((i: any) => i.id !== b.id), total: d.total - 1 }));
    } catch { /* ignore */ }
  }

  return (
    <div>
      <PageHeader title="Blogs" subtitle="Health articles — publish to the website."
        action={<button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}><Plus className="h-4 w-4" /> New Article</button>} />

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.items?.length ? (
            <div className="card"><EmptyState message="No articles yet." /></div>
          ) : (
            <Panel padded={false} className="!divide-y !divide-ink-50">
              {data.items.map((b: any) => (
                <div key={b.id} className="flex items-center gap-4 p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-[10px] font-bold text-white">
                    BLOG
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate font-semibold text-ink-800">{b.title}</p>
                      <StatusBadge status={b.published ? 'Published' : 'Draft'} />
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink-500">
                      {b.author} · {formatDate(b.updatedAt)} · {b.slug}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <a className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" href={`/blog/${b.slug}`} target="_blank" title="View"><Eye className="h-4 w-4" /></a>
                    <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" onClick={() => openEdit(b)}><Pencil className="h-4 w-4" /></button>
                    <button className="rounded-lg p-1.5 text-ink-500 hover:bg-red-50 hover:text-red-600" onClick={() => remove(b)}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </Panel>
          )}
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'New Article' : 'Edit Article'} wide>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <FormField label="Title *"><input className="input-field" required value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></FormField>
            <FormField label="Excerpt * (shown on blog cards)"><textarea className="input-field" rows={2} required value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} /></FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Tags" hint="Comma separated"><input className="input-field" value={editing.tags} onChange={(e) => setEditing({ ...editing, tags: e.target.value })} /></FormField>
              <FormField label="SEO Title"><input className="input-field" value={editing.seoTitle || ''} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} /></FormField>
            </div>
            <FormField label="SEO Description"><input className="input-field" value={editing.seoDescription || ''} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} /></FormField>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm font-medium text-ink-700">Content * (Markdown)</span>
                <button type="button" className="text-xs font-semibold text-brand-700 hover:text-brand-700" onClick={() => setPreview(preview ? '' : editing.content)}>
                  {preview ? 'Hide preview' : 'Preview'}
                </button>
              </div>
              <textarea className="input-field font-mono text-xs" rows={12} required value={editing.content} onChange={(e) => setEditing({ ...editing, content: e.target.value })} />
              {preview && (
                <div className="prose-heeva mt-2 rounded-xl border border-ink-100 bg-ink-50/50 p-4">
                  <h2 className="!mt-0">Preview</h2>
                  <div dangerouslySetInnerHTML={{ __html: preview.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/^## (.*)$/gm, '<h2>$1</h2>').replace(/^[-*] (.*)$/gm, '<li>$1</li>').replace(/\n\n/g, '</p><p>') }} />
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="SEO Description Hint" ><input className="input-field" value={editing.seoDescription || ''} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} /></FormField>
              <label className="flex items-end gap-2 pb-3 text-sm text-ink-600">
                <input type="checkbox" checked={editing.published} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} />
                Published (visible on website)
              </label>
            </div>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save Article'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
