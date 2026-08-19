import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import SiteChrome from '@/components/site/SiteChrome';
import { fetchSiteSettings } from '@/lib/site-settings';

const display = Manrope({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'HEEVA Clinic — Dr. Meet Naik | Physician & Critical Care Specialist, Surat',
    template: '%s | HEEVA Clinic',
  },
  description:
    'HEEVA Clinic, Surat — honest, evidence-based medical care by Dr. Meet Naik (MBBS, MD Emergency Medicine, IDCCM). General consultation, chronic disease management, preventive care, cardiac evaluation & more. Book an appointment.',
  keywords: [
    'doctor in surat', 'physician surat', 'dr meet naik', 'heeva clinic',
    'general physician vesu', 'diabetes doctor surat', 'bp treatment surat',
    'health checkup surat', 'emergency medicine doctor',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'HEEVA Clinic',
    title: 'HEEVA Clinic — Dr. Meet Naik | Physician & Critical Care Specialist, Surat',
    description:
      'Honest, evidence-based medical care in Surat. General consultation, chronic disease management, preventive care, cardiac evaluation & more.',
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: '/',
  },
};

export const viewport: Viewport = {
  themeColor: '#002966',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Live settings from Admin → Settings (DB), fallback to constants
  const settings = await fetchSiteSettings();

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        {/* Physician structured data (Volume 10 — SEO) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Physician',
              name: 'HEEVA Clinic',
              medicalSpecialty: 'Internal Medicine',
              physician: {
                '@type': 'Physician',
                name: 'Dr. Meet Naik',
                credential: 'MBBS, MD (Emergency Medicine), IDCCM',
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Surat',
                addressRegion: 'Gujarat',
                addressCountry: 'IN',
              },
              telephone: settings.phoneRaw,
              openingHours: 'Mo-Sa 09:00-13:00,17:00-21:00',
              priceRange: '₹',
            }),
          }}
        />
        <SiteChrome settings={settings}>{children}</SiteChrome>
      </body>
    </html>
  );
}
