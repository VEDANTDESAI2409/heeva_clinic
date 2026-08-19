/* ============================================================================
 * HEEVA Clinic — Excel export utility (SheetJS/xlsx)
 * Converts data rows into a .xlsx file and triggers a browser download.
 * Used by the admin dashboard "Download Excel" buttons (every data section).
 * ========================================================================== */
export async function downloadExcel(rows: Record<string, unknown>[], filename: string): Promise<void> {
  if (!rows.length) {
    throw new Error('No data to export');
  }

  // Dynamic import — SheetJS (~880KB) is only fetched when the user actually
  // clicks download, instead of being bundled into every admin page.
  const XLSX = await import('xlsx');

  const ws = XLSX.utils.json_to_sheet(rows);

  // Auto-size columns so the sheet is readable when opened in Excel
  const headers = Object.keys(rows[0]);
  ws['!cols'] = headers.map((h) => ({
    wch: Math.min(60, Math.max(h.length, ...rows.map((r) => String(r[h] ?? '').length)) + 2),
  }));

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Data');
  XLSX.writeFile(wb, `${filename}.xlsx`);
}
