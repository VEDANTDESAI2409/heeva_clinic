'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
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

/**
 * Generic data fetch hook with loading/error state + refetch().
 *
 * NEVER-HANG GUARANTEE: the fetch is raced against a safety timer
 * (default 12s). If the request does not settle in time — whatever the
 * reason (backend down, hung connection, proxy, etc.) — the hook forces
 * an error state so the UI can NEVER stay on "Loading..." forever.
 *
 * IMPORTANT: pass `deps` so the hook re-runs when filters/pagination
 * change. Pass the memoized fetcher itself: useFetch(fetcher, [fetcher]).
 */
export function useFetch<T = any>(
  fetcher: () => Promise<T>,
  deps: any[] = [],
  timeoutMs = 12000,
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  const aliveRef = useRef(true);

  // Manual re-fetch trigger (used by Retry buttons)
  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    aliveRef.current = true;
    let alive = true;
    setLoading(true);
    setError('');

    // Safety net — the UI must NEVER stay in loading forever.
    const safetyTimer = setTimeout(() => {
      if (alive) {
        setError(
          'Request timed out. Please check that the backend server is running (cd backend && npm run start:dev) and refresh.',
        );
        setLoading(false);
      }
    }, timeoutMs);

    fetcher()
      .then((d) => {
        if (alive) {
          setData(d);
          setError('');
          setLoading(false);
        }
      })
      .catch((e: any) => {
        if (alive) {
          setError(e?.message || 'Failed to load data');
          setLoading(false);
        }
      })
      .finally(() => {
        clearTimeout(safetyTimer);
      });

    return () => {
      alive = false;
      aliveRef.current = false;
      clearTimeout(safetyTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  return { data, loading, error, setData, setError, refetch };
}

export { API_URL };
