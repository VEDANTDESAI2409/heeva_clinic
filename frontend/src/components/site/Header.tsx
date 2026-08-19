'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import Logo from './Logo';
import type { SiteSettings } from '@/lib/settings-shared';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/doctor', label: 'Doctor' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Health Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header({ settings }: { settings: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // rAF-throttled scroll handler: batch style reads, never write in the
    // scroll callback itself (avoids forced reflows / main-thread jank).
    let frame = 0;
    const onScroll = () => {
      if (frame) return; // a frame is already scheduled
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled((prev) => (window.scrollY > 12) !== prev ? window.scrollY > 12 : prev);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white/90 shadow-card backdrop-blur-lg' : 'bg-white/60 backdrop-blur-md',
      )}
    >
      {/* Top strip */}
      <div className="hidden bg-brand-900 text-white lg:block">
        <div className="container-x flex items-center justify-between py-1.5 text-xs">
          <span className="text-brand-100">
            {settings.timings?.[0]?.day}: {settings.timings?.[0]?.hours}
          </span>
          <div className="flex items-center gap-4">
            <a href={`tel:${settings.phoneRaw}`} className="flex items-center gap-1.5 hover:text-brand-200">
              <Phone className="h-3 w-3" /> {settings.phone}
            </a>
            <span className="text-brand-300">|</span>
            <span>{settings.email}</span>
          </div>
        </div>
      </div>

      <div className="container-x flex items-center justify-between py-3">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition',
                pathname === item.href
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`https://wa.me/${settings.whatsapp}?text=Hello%20HEEVA%20Clinic%2C%20I%20want%20to%20book%20an%20appointment.`}
            target="_blank" rel="noreferrer"
            className="btn-secondary !px-4 !py-2 text-xs"
          >
            WhatsApp
          </a>
          <Link href="/book" className="btn-primary !px-5 !py-2.5 text-xs">
            <CalendarCheck className="h-4 w-4" /> Book Appointment
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-ink-700 hover:bg-ink-100 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-ink-100 bg-white px-4 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-xl px-4 py-3 text-sm font-medium',
                  pathname === item.href ? 'bg-brand-50 text-brand-700' : 'text-ink-700 hover:bg-ink-50',
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book" className="btn-primary mt-3 w-full">
              <CalendarCheck className="h-4 w-4" /> Book Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
