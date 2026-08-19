'use client';
/* ============================================================================
 * ExportButton — reusable "Download Excel" button for admin pages.
 * Fetches ALL records (no pagination) via the provided fetcher, converts
 * them with mapRow, and downloads a .xlsx file. Shows busy + error states.
 * ========================================================================== */
import { useState } from 'react';
import { Download } from 'lucide-react';
import { downloadExcel } from '@/lib/export';
import { cn } from '@/lib/utils';

export default function ExportButton({
  filename,
  fetchAll,
  mapRow,
  label = 'Download Excel',
  className,
}: {
  filename: string;
  /** Must resolve to ALL rows for the export (no pagination). */
  fetchAll: () => Promise<any[]>;
  /** Maps a raw row into { Header: value } pairs (order = column order). */
  mapRow: (row: any) => Record<string, unknown>;
  label?: string;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleExport() {
    setBusy(true);
    setError('');
    try {
      const rows = await fetchAll();
      if (!rows.length) {
        setError('No data to export');
        return;
      }
      await downloadExcel(rows.map(mapRow), filename);
    } catch (e: any) {
      setError(e?.message || 'Export failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleExport}
        disabled={busy}
        className={cn('btn-secondary !px-4 !py-2 text-xs', className)}
      >
        <Download className="h-3.5 w-3.5" />
        {busy ? 'Preparing…' : label}
      </button>
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </span>
  );
}
