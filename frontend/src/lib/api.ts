/* ============================================================================
 * HEEVA Clinic — API layer (Volume 6: Frontend — API Layer)
 * ----------------------------------------------------------------------------
 * - Single fetch wrapper around the NestJS backend (http://localhost:3001/api/v1)
 * - Every response is wrapped: { success, data, meta? }
 * - Falls back to bundled demo data when the API is unreachable,
 *   so the site always renders (demo mode).
 * ========================================================================== */

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

/** API origin without the /api/v1 prefix — used to resolve /uploads/ paths. */
export const API_ORIGIN = API_URL.replace(/\/api\/v1$/, '');

/** Resolve a stored path/URL into something the browser can display. */
export function assetUrl(path?: string | null): string {
  if (!path) return '';
  if (path.startsWith('/uploads/')) return `${API_ORIGIN}${path}`;
  return path; // seed images (/images/...) are served by the frontend itself
}

/**
 * Upload an image file to the backend (auth required). Returns the
 * persistent URL (e.g. /uploads/gallery/xxx.jpg) to store in the DB.
 */
export async function uploadImage(
  file: File,
  token: string | null,
): Promise<{ url: string }> {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`${API_URL}/gallery/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = json?.message || `Upload failed (${res.status})`;
    throw new Error(Array.isArray(msg) ? msg.join(', ') : msg);
  }
  return json?.data ?? json;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

interface FetchOptions {
  method?: string;
  body?: unknown;
  token?: string | null;
  cache?: RequestCache;
}

/** Max time a request waits for the API before failing (→ fallback data). */
const FETCH_TIMEOUT_MS = 5000;

/** In-memory TTL cache for public GETs (60s) — instant navigation, fewer API
 *  hits. Safe in both client & server; admin/authenticated calls bypass it. */
const GET_CACHE_TTL_MS = 60_000;
const getCache = new Map<string, { at: number; data: unknown }>();

export async function api<T = any>(
  path: string,
  opts: FetchOptions = {},
): Promise<T> {
  const { method = 'GET', body, token, cache = 'no-store' } = opts;
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  // Serve cached public GETs (60s) — pages feel instant between clicks.
  const cacheKey = `${method}:${path}`;
  if (method === 'GET' && !token) {
    const hit = getCache.get(cacheKey);
    if (hit && Date.now() - hit.at < GET_CACHE_TTL_MS) {
      return hit.data as T;
    }
  }

  // Abort slow/unreachable requests so pages never hang on the API.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      cache,
      signal: controller.signal,
    });
  } catch {
    throw new ApiError('API unreachable', 0);
  } finally {
    clearTimeout(timer);
  }

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const msg =
      json?.message && Array.isArray(json.message)
        ? json.message.join(', ')
        : json?.message || `Request failed (${res.status})`;
    throw new ApiError(msg, res.status);
  }

  const data = json?.data ?? json;
  if (method === 'GET' && !token) {
    getCache.set(cacheKey, { at: Date.now(), data });
  }
  return data as T;
}

/* ── Auth token helpers (admin dashboard) ─────────────────────────────────── */
const TOKEN_KEY = 'heeva_admin_token';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return document.cookie
    .split('; ')
    .find((r) => r.startsWith(`${TOKEN_KEY}=`))
    ?.split('=')[1] ?? null;
}

export function setToken(token: string) {
  document.cookie = `${TOKEN_KEY}=${token}; path=/; max-age=604800; samesite=lax`;
}

export function clearToken() {
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`;
}

export function authHeaders(): Record<string, string> {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
}

/* ── Typed API helpers ────────────────────────────────────────────────────── */
/**
 * Public GETs are cached in the Next.js data cache for 60s (revalidate),
 * so navigation between pages is instant and the API isn't hit on every
 * click. Admin/API mutations keep `no-store` (always fresh).
 */
// BISECT: cache disabled

export const apiPublic = {
  services: () => api<any[]>('/services'),
  serviceBySlug: (slug: string) => api<any>(`/services/slug/${slug}`),
  doctors: () => api<any[]>('/doctors'),
  doctorBySlug: (slug: string) => api<any>(`/doctors/slug/${slug}`),
  blogs: (page = 1) => api<any>(`/blogs?page=${page}`),
  blogBySlug: (slug: string) => api<any>(`/blogs/slug/${slug}`),
  testimonials: () => api<any[]>('/testimonials'),
  faqs: () => api<any[]>('/faqs'),
  gallery: () => api<any[]>('/gallery'),
  settings: () => api<Record<string, any>>('/settings/public'),
  bookAppointment: (payload: any) =>
    api<any>('/appointments', { method: 'POST', body: payload }),
  bookingByRef: (ref: string) => api<any>(`/appointments/ref/${ref}`),
  sendMessage: (payload: any) =>
    api<any>('/messages', { method: 'POST', body: payload }),
};
