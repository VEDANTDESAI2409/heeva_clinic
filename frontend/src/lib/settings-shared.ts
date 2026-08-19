/* ============================================================================
 * Shared settings types/helpers — safe to import from BOTH server & client.
 * (The fetching logic lives in site-settings.ts which is server-only.)
 * ========================================================================== */
import { SITE } from './constants';

export interface SiteSettings {
  name: string;
  tagline: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  email: string;
  address: string;
  addressLine2: string;
  timings: { day: string; hours: string }[];
  emergencyNote: string;
  mapEmbed: string;
}

export function normalizeSettings(raw: Record<string, any> | null): SiteSettings {
  return {
    name: raw?.['site.name'] ?? SITE.name,
    tagline: raw?.['site.tagline'] ?? SITE.tagline,
    phone: raw?.['site.phone'] ?? SITE.phone,
    phoneRaw: raw?.['site.phoneRaw'] ?? SITE.phoneRaw,
    whatsapp: raw?.['site.whatsapp'] ?? SITE.whatsapp,
    email: raw?.['site.email'] ?? SITE.email,
    address: raw?.['site.address'] ?? SITE.address,
    addressLine2: raw?.['site.addressLine2'] ?? SITE.addressLine2,
    timings: raw?.['site.timings'] ?? SITE.timings,
    emergencyNote: raw?.['site.emergencyNote'] ?? SITE.emergencyNote,
    mapEmbed: raw?.['site.mapEmbed'] ?? '',
  };
}
