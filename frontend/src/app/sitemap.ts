import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  const staticRoutes = ['', '/about', '/services', '/doctor', '/gallery', '/blog', '/contact', '/book', '/privacy', '/terms'];
  const entries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: r === '' ? 1 : 0.8,
  }));
  return entries;
}
