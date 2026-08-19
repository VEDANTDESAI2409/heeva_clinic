'use client';
/* ============================================================================
 * Site chrome wrapper — shows the public Header/Footer on website pages only.
 * Admin routes (/admin/*) have their own sidebar + topbar layout, so the
 * public header & footer are hidden there (cleaner dashboard).
 * ========================================================================== */
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import type { SiteSettings } from '@/lib/settings-shared';

export default function SiteChrome({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  // Admin pages: no public header/footer (admin layout provides its own chrome)
  if (isAdmin) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      <Header settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </>
  );
}
