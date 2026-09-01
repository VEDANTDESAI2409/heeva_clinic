'use client';
import { useCallback, useState } from 'react';
import { Eye, Mail, MailOpen, Trash2 } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import ExportButton from '@/components/admin/ExportButton';
import { PageHeader, Modal, EmptyState, TableLoading, ErrorBox, StatusBadge, Pagination, Panel, FilterBar, StatusTabs } from '@/components/admin/AdminUI';
import { formatDate } from '@/lib/utils';

const STATUSES = ['NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

/** Map a message to Excel columns */
const messageToRow = (m: any) => ({
  Name: m.name,
  Email: m.email,
  Phone: m.phone || '',
  Subject: m.subject,
  Message: m.message,
  Status: m.status,
  Read: m.isRead ? 'Yes' : 'No',
  'Received At': m.createdAt ? new Date(m.createdAt).toLocaleString('en-IN') : '',
});

export default function MessagesAdminPage() {
  const { call } = useAdminApi();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [view, setView] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  const fetchList = useCallback(
    () => call(`/messages?page=${page}&limit=15${status ? `&status=${status}` : ''}`),
    [call, page, status],
  );
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  async function openMessage(m: any) {
    setView(m);
    if (!m.isRead) {
      try {
        await call(`/messages/${m.id}`, { method: 'PATCH', body: { isRead: true } });
        setData((d: any) => ({ ...d, items: d.items.map((i: any) => (i.id === m.id ? { ...i, isRead: true } : i)), unread: Math.max(0, (d.unread || 0) - 1) }));
      } catch { /* ignore */ }
    }
  }

  async function updateStatus(s: string) {
    if (!view) return;
    setSaving(true);
    try {
      const updated = await call(`/messages/${view.id}`, { method: 'PATCH', body: { status: s } });
      setView(updated);
      setData((d: any) => ({ ...d, items: d.items.map((i: any) => (i.id === updated.id ? updated : i)) }));
    } catch { /* ignore */ }
    finally { setSaving(false); }
  }

  async function remove(m: any) {
    if (!confirm('Delete this message?')) return;
    try {
      await call(`/messages/${m.id}`, { method: 'DELETE' });
      setData((d: any) => ({ ...d, items: d.items.filter((i: any) => i.id !== m.id) }));
    } catch { /* ignore */ }
  }

  return (
    <div>
      <PageHeader
        title="Messages"
        subtitle="Contact form submissions from the website."
        action={
          <ExportButton
            filename={`HEEVA-Messages-${new Date().toISOString().slice(0, 10)}`}
            fetchAll={() => call('/messages?limit=10000').then((r: any) => r.items)}
            mapRow={messageToRow}
          />
        }
      />

      <FilterBar>
        <StatusTabs
          value={status}
          onChange={(v) => { setStatus(v); setPage(1); }}
          options={[
            { value: '', label: 'All' },
            ...STATUSES.map((s) => ({ value: s, label: s })),
          ]}
        />
      </FilterBar>

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.items?.length ? (
            <div className="card"><EmptyState message="No messages." /></div>
          ) : (
            <Panel padded={false} className="!divide-y !divide-ink-50">
              {data.items.map((m: any) => (
                <button key={m.id} onClick={() => openMessage(m)} className="flex w-full items-start gap-4 p-5 text-left transition hover:bg-ink-50/50">
                  <span className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${m.isRead ? 'bg-ink-100 text-ink-500' : 'bg-brand-600 text-white'}`}>
                    {m.isRead ? <MailOpen className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className={`truncate font-semibold ${m.isRead ? 'text-ink-600' : 'text-ink-900'}`}>{m.subject}</p>
                      <StatusBadge status={m.status} />
                      {!m.isRead && <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold text-white">NEW</span>}
                    </div>
                    <p className="mt-1 truncate text-sm text-ink-500">{m.message}</p>
                    <p className="mt-1 text-xs text-ink-500">{m.name} · {m.email} · {formatDate(m.createdAt)}</p>
                  </div>
                  <span className="flex items-center gap-1.5">
                    <Eye className="h-4 w-4 text-ink-300" />
                  </span>
                </button>
              ))}
            </Panel>
          )}
          <Pagination page={data?.page || 1} pages={data?.pages || 1} onPage={setPage} />
        </>
      )}

      <Modal open={!!view} onClose={() => setView(null)} title="Message">
        {view && (
          <div>
            <div className="rounded-xl bg-ink-50 p-4 text-sm">
              <p><strong className="text-ink-900">{view.name}</strong> {view.phone && <span className="text-ink-500">· {view.phone}</span>}</p>
              <p className="text-ink-500">{view.email}</p>
              <p className="mt-1 text-xs text-ink-500">{formatDate(view.createdAt)}</p>
            </div>
            <h3 className="mt-4 font-display font-bold text-ink-900">{view.subject}</h3>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-600">{view.message}</p>

            <div className="mt-6 flex items-center justify-between border-t border-ink-50 pt-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink-500">Status:</span>
                <select className="input-field !w-auto !py-1.5 text-xs" value={view.status} disabled={saving} onChange={(e) => updateStatus(e.target.value)}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <button className="btn-secondary !px-3 !py-1.5 text-xs !text-red-600 !border-red-200 hover:!bg-red-50" onClick={() => { remove(view); setView(null); }}>
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
            <div className="mt-4 rounded-xl bg-brand-50 p-3 text-xs text-brand-800">
              💡 Reply directly from your inbox: <strong>{view.email}</strong>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
