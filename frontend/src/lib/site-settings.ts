/* ============================================================================
 * HEEVA Clinic — Live Site Settings (SERVER-ONLY)
 * ----------------------------------------------------------------------------
 * Used by the root layout (and server sections) to render header/footer with
 * live phone/email/timings from Admin → Settings.
 *
 * Performance: native fetch + Next.js Data Cache (revalidate 60s). The layout
 * no longer pays an API round-trip on every request → better TTFB. The cache
 * is shared/deduped across layout + Hero + CTA per render window.
 * ========================================================================== */
import 'server-only';
import { apiServerPublic } from './api-server';
import { normalizeSettings, type SiteSettings } from './settings-shared';

export type { SiteSettings };

/** Fetch live settings with Next.js Data Cache; falls back to static defaults. */
export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const raw = await apiServerPublic.settings();
    return normalizeSettings(raw || null);
  } catch {
    return normalizeSettings(null);
  }
}
