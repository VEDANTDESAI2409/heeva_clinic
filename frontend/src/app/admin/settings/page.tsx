'use client';
import { useCallback, useState } from 'react';
import { Save } from 'lucide-react';
import { useAdminApi, useFetch } from '@/lib/useAdmin';
import { PageHeader, TableLoading, ErrorBox } from '@/components/admin/AdminUI';

const GROUP_LABELS: Record<string, string> = {
  SITE: '🏥 Clinic Information',
  SEO: '🔍 SEO Settings',
  EMAIL_TEMPLATE: '📧 Email Templates',
};

export default function SettingsAdminPage() {
  const { call } = useAdminApi();
  const [values, setValues] = useState<Record<string, any>>({});
  const [saved, setSaved] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchList = useCallback(async () => {
    const groups = await call('/settings/admin/all');
    const flat: Record<string, any> = {};
    for (const g of Object.values(groups) as any[]) for (const s of g) flat[s.key] = s;
    return groups;
  }, [call]);

  const { data: groups, loading, error, setError, refetch } = useFetch<any>(fetchList, [fetchList]);

  function renderValue(s: any) {
    const key = s.key;
    const current = values[key] !== undefined ? values[key] : s.value;
    if (Array.isArray(current)) {
      return (
        <textarea
          className="input-field font-mono text-xs"
          rows={Math.min(6, current.length + 1)}
          value={JSON.stringify(current, null, 2)}
          onChange={(e) => {
            try { setValues({ ...values, [key]: JSON.parse(e.target.value) }); } catch { /* keep invalid */ }
          }}
        />
      );
    }
    if (typeof current === 'object' && current !== null) {
      return (
        <textarea className="input-field font-mono text-xs" rows={4} value={JSON.stringify(current, null, 2)}
          onChange={(e) => {
            try { setValues({ ...values, [key]: JSON.parse(e.target.value) }); } catch { /* keep invalid */ }
          }} />
      );
    }
    return (
      <input className="input-field" value={String(current ?? '')}
        onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
    );
  }

  async function saveSetting(s: any) {
    setSaving(true);
    setSaved('');
    try {
      const value = values[s.key] !== undefined ? values[s.key] : s.value;
      await call('/settings', {
        method: 'PUT',
        body: { key: s.key, value: JSON.stringify(value), group: s.group, label: s.label || undefined },
      });
      setSaved(`Saved ${s.key} ✅`);
    } catch (e: any) {
      setSaved(`Error: ${e.message}`);
    } finally {
      setSaving(false);
      setTimeout(() => setSaved(''), 2000);
    }
  }

  if (loading) return <TableLoading />;
  if (error || !groups) return <ErrorBox message={error || 'Failed to load settings'} onRetry={refetch} />;

  const groupNames = Object.keys(groups);

  return (
    <div>
      <PageHeader title="Settings" subtitle="Clinic info, SEO defaults and email templates. Changes reflect on the website immediately." />

      {saved && <div className="card mb-4 border-brand-200 bg-brand-50 p-4 text-sm font-semibold text-brand-800">{saved}</div>}

      <div className="space-y-6">
        {groupNames.map((group) => (
          <div key={group} className="card overflow-hidden">
            <div className="border-b border-ink-100 bg-ink-50/60 px-6 py-4">
              <h2 className="font-display font-bold text-ink-900">{GROUP_LABELS[group] || group}</h2>
            </div>
            <div className="divide-y divide-ink-50">
              {groups[group].map((s: any) => (
                <div key={s.key} className="grid gap-3 px-6 py-4 md:grid-cols-[260px_1fr_auto] md:items-end">
                  <div>
                    <p className="text-sm font-semibold text-ink-800">{s.label || s.key}</p>
                    <p className="font-mono text-[11px] text-ink-500">{s.key}</p>
                  </div>
                  <div>{renderValue(s)}</div>
                  <button className="btn-primary !px-4 !py-2.5 text-xs" disabled={saving} onClick={() => saveSetting(s)}>
                    <Save className="h-3.5 w-3.5" /> Save
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
