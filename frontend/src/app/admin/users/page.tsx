'use client';
import { useCallback, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, EmptyState, TableLoading, ErrorBox, Modal, FormField, StatusBadge, Panel } from '@/components/admin/AdminUI';
import { formatDate } from '@/lib/utils';

const ROLES = ['ADMIN', 'EDITOR', 'VIEWER'];

const EMPTY_USER = { name: '', email: '', password: '', role: 'EDITOR', isActive: true };

export default function UsersPage() {
  const { call } = useAdminApi();
  const [editing, setEditing] = useState<any>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const fetchList = useCallback(() => call('/users'), [call]);
  const { data, loading, error, setData, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function openNew() {
    setIsNew(true);
    setEditing({ ...EMPTY_USER });
    setMsg('');
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setMsg('');
    try {
      if (isNew) {
        const created = await call('/users', {
          method: 'POST',
          body: {
            name: editing.name, email: editing.email, role: editing.role,
            password: editing.password,
          },
        });
        setData((d: any) => [...d, created]);
      } else {
        const updated = await call(`/users/${editing.id}`, {
          method: 'PATCH',
          body: {
            name: editing.name, role: editing.role, isActive: Boolean(editing.isActive),
            password: editing.password || undefined,
          },
        });
        setData((d: any) => d.map((i: any) => (i.id === updated.id ? updated : i)));
      }
      setEditing(null);
    } catch (e: any) { setMsg(`Error: ${e.message}`); }
    finally { setSaving(false); }
  }

  async function remove(u: any) {
    if (!confirm(`Delete user "${u.name}" (${u.email})? They will lose dashboard access immediately.`)) return;
    try {
      await call(`/users/${u.id}`, { method: 'DELETE' });
      setData((d: any) => d.filter((i: any) => i.id !== u.id));
    } catch { /* ignore */ }
  }

  return (
    <div>
      <PageHeader
        title="Users & Roles"
        subtitle="Manage dashboard access. Roles: ADMIN (full) · EDITOR (content) · VIEWER (read-only)."
        action={
          <button className="btn-primary !px-5 !py-2.5 text-xs" onClick={openNew}>
            <Plus className="h-4 w-4" /> Add User
          </button>
        }
      />

      {loading && <TableLoading />}
      {error && !loading && <ErrorBox message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {!data?.length ? (
            <div className="card"><EmptyState message="No users." /></div>
          ) : (
            <Panel padded={false} className="!overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-500">
                    <th className="px-5 py-3">User</th>
                    <th className="px-5 py-3">Role</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Last Login</th>
                    <th className="px-5 py-3">Created</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((u: any) => (
                    <tr key={u.id} className="border-b border-ink-50 hover:bg-ink-50/50">
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-ink-800">{u.name}</p>
                        <p className="text-xs text-ink-500">{u.email}</p>
                      </td>
                      <td className="px-5 py-3.5"><StatusBadge status={u.role} /></td>
                      <td className="px-5 py-3.5"><StatusBadge status={u.isActive ? 'Active' : 'Disabled'} /></td>
                      <td className="px-5 py-3.5 text-xs text-ink-500">{u.lastLoginAt ? formatDate(u.lastLoginAt) : 'Never'}</td>
                      <td className="px-5 py-3.5 text-xs text-ink-500">{formatDate(u.createdAt)}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-1.5">
                          <button className="btn-secondary !px-3 !py-1.5 text-xs" onClick={() => { setIsNew(false); setEditing({ ...u, password: '' }); setMsg(''); }}>
                            Edit
                          </button>
                          <button className="btn-secondary !px-3 !py-1.5 !text-red-600 !border-red-200 hover:!bg-red-50 text-xs" onClick={() => remove(u)}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          )}
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={isNew ? 'Add User' : 'Edit User'}>
        {editing && (
          <form onSubmit={save} className="space-y-4">
            <FormField label="Name"><input className="input-field" required value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></FormField>
            {isNew && (
              <FormField label="Email"><input type="email" className="input-field" required value={editing.email || ''} onChange={(e) => setEditing({ ...editing, email: e.target.value })} /></FormField>
            )}
            <FormField label="Role">
              <select className="input-field" value={editing.role} onChange={(e) => setEditing({ ...editing, role: e.target.value })}>
                {ROLES.map((r) => <option key={r}>{r}</option>)}
              </select>
            </FormField>
            <FormField label={isNew ? 'Password (min 8 chars)' : 'New Password'} hint={isNew ? 'Required for new user login' : 'Leave blank to keep current password'}>
              <input type="password" className="input-field" required={isNew} minLength={8} value={editing.password} onChange={(e) => setEditing({ ...editing, password: e.target.value })} />
            </FormField>
            <label className="flex items-center gap-2 text-sm text-ink-600">
              <input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
              Active (can sign in)
            </label>
            {msg && <p className="text-sm text-red-600">{msg}</p>}
            <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving…' : 'Save User'}</button>
          </form>
        )}
      </Modal>
    </div>
  );
}
