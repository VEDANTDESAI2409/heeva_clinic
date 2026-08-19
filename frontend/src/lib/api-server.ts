/* ============================================================================
 * HEEVA Clinic — Server-only API helper (SSR pages)
 * ----------------------------------------------------------------------------
 * Native fetch + Next.js Data Cache (next: { revalidate }) so server pages
 * are cached at build/ISR level → TTFB drops to ~0 on repeat visits instead
 * of paying the API round-trip on every request.
 *
 * This file is SERVER-ONLY — it must never be imported from client code
 * (the `server-only` guard makes Next fail the build if that happens).
 * ========================================================================== */
import 'server-only';

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

/** Default cache lifetime for public pages (seconds). */
export const PAGE_REVALIDATE = 60;

export async function apiServer<T = any>(
  path: string,
  revalidate: number = PAGE_REVALIDATE,
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    next: { revalidate }, // Next.js Data Cache
  });
  if (!res.ok) {
    throw new Error(`API ${path} failed (${res.status})`);
  }
  const json = await res.json().catch(() => null);
  return json?.data ?? json;
}

/** Server helpers mirroring apiPublic (used by SSR pages). */
export const apiServerPublic = {
  services: () => apiServer<any[]>('/services'),
  serviceBySlug: (slug: string) => apiServer<any>(`/services/slug/${slug}`),
  doctors: () => apiServer<any[]>('/doctors'),
  blogs: (page = 1) => apiServer<any>(`/blogs?page=${page}`),
  blogBySlug: (slug: string) => apiServer<any>(`/blogs/slug/${slug}`),
  testimonials: () => apiServer<any[]>('/testimonials'),
  faqs: () => apiServer<any[]>('/faqs'),
  gallery: () => apiServer<any[]>('/gallery'),
  settings: () => apiServer<Record<string, any>>('/settings/public'),
};
