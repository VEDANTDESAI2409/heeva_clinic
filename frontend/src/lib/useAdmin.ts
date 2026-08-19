'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, getToken, clearToken, API_URL } from './api';

/** Admin API helper: attaches JWT, redirects to login on 401 */
export function useAdminApi() {
  const router = useRouter();

  const call = useCallback(
    async <T = any>(path: string, opts: { method?: string; body?: unknown } = {}): Promise<T> => {
      try {
        return await api<T>(path, { ...opts, token: getToken() });
      } catch (err: any) {
        if (err.status === 401) {
          clearToken();
          router.push('/admin/login');
        }
        throw err;
      }
    },
    [router],
  );

  return { call };
}

/** Generic data fetch hook with loading/error state */
export function useFetch<T = any>(fetcher: () => Promise<T>, deps: any[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetcher()
      .then((d) => { if (alive) { setData(d); setError(''); } })
      .catch((e: any) => { if (alive) setError(e.message || 'Failed to load'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error, setData, setError };
}

export { API_URL };
