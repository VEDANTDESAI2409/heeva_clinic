'use client';
/* ============================================================================
 * Client hook — live site settings for client components (contact, book…)
 * Fetches Admin → Settings values on mount; falls back to static defaults.
 * Module-level cache so repeated mounts (page navigations) don't re-hit the
 * API every time — at most one fetch per 60s window.
 * ========================================================================== */
import { useEffect, useState } from 'react';
import { apiPublic } from './api';
import { normalizeSettings } from './settings-shared';
import type { SiteSettings } from './settings-shared';
import { SITE } from './constants';

let cachedSettings: SiteSettings | null = null;
let cacheTime = 0;
const CACHE_TTL = 60_000; // 60s

export function useSiteSettings(): SiteSettings {
  const [settings, setSettings] = useState<SiteSettings>(
    () => cachedSettings ?? normalizeSettings(null),
  );

  useEffect(() => {
    let alive = true;

    // Serve from module cache when fresh — no API call on every page mount.
    if (cachedSettings && Date.now() - cacheTime < CACHE_TTL) {
      if (alive) setSettings(cachedSettings);
      return;
    }

    apiPublic
      .settings()
      .then((raw) => {
        const normalized = normalizeSettings(raw || null);
        cachedSettings = normalized;
        cacheTime = Date.now();
        if (alive) setSettings(normalized);
      })
      .catch(() => { /* keep defaults */ });
    return () => { alive = false; };
  }, []);

  return settings;
}

export { SITE };
