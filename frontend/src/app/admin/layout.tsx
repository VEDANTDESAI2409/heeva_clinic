'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Activity, BarChart3, CalendarCheck, ClipboardList, FileText,
  HelpCircle, Image as ImageIcon, LayoutDashboard, LogOut, Mail, MessageSquare, Settings,
  Stethoscope, Users, Menu, X, UserCog, FileSpreadsheet, ChevronRight,
} from 'lucide-react';
import { api, clearToken, getToken } from '@/lib/api';
import { cn } from '@/lib/utils';

/** Sidebar navigation — grouped into sections for a clean, organized layout */
const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/admin/appointments', label: 'Appointments', icon: CalendarCheck },
      { href: '/admin/patients', label: 'Patients', icon: Users },
    ],
  },
  {
    label: 'Content',
    items: [
      { href: '/admin/services', label: 'Services', icon: Stethoscope },
      { href: '/admin/doctors', label: 'Doctors', icon: UserCog },
      { href: '/admin/blogs', label: 'Blogs', icon: FileText },
      { href: '/admin/testimonials', label: 'Testimonials', icon: MessageSquare },
      { href: '/admin/faqs', label: 'FAQs', icon: HelpCircle },
      { href: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
    ],
  },
  {
    label: 'Inbox',
    items: [
      { href: '/admin/messages', label: 'Messages', icon: Mail },
    ],
  },
  {
    label: 'Records',
    items: [
      { href: '/admin/exports', label: 'Excel Exports', icon: FileSpreadsheet },
      { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
      { href: '/admin/logs', label: 'Activity Logs', icon: Activity },
    ],
  },
  {
    label: 'System',
    items: [
      { href: '/admin/settings', label: 'Settings', icon: Settings },
      { href: '/admin/users', label: 'Users & Roles', icon: ClipboardList },
    ],
  },
];

const FLAT_NAV = NAV_SECTIONS.flatMap((s) => s.items);

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [me, setMe] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Skip the call when there's no token yet — avoids a pointless 401
    const token = getToken();
    if (!token) return;
    api<any>('/auth/me', { token }).then(setMe).catch(() => {});
  }, []);

  function logout() {
    clearToken();
    router.push('/admin/login');
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-5 py-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-card ring-1 ring-white/20">
          <Image src="/images/logo.webp" alt="HEEVA Clinic" width={40} height={40} className="h-full w-full object-contain" />
        </span>
        <div>
          <p className="font-display text-sm font-extrabold text-white">HEEVA Clinic</p>
          <p className="text-[10px] uppercase tracking-widest text-brand-300">Admin Panel</p>
        </div>
      </div>

      {/* Grouped nav */}
      <nav className="flex-1 space-y-4 overflow-y-auto px-3 pb-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-400/70">
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                      active
                        ? 'bg-brand-800 text-white shadow-lift'
                        : 'text-brand-100/70 hover:bg-white/5 hover:text-white',
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {item.label}
                    {active && <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-70" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div className="border-t border-white/10 p-4">
        {me && (
          <div className="mb-3 flex items-center gap-3 px-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
              {me.name?.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">{me.name}</p>
              <p className="text-[10px] uppercase tracking-wide text-brand-300">{me.role}</p>
            </div>
          </div>
        )}
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-brand-100/70 transition hover:bg-red-500/10 hover:text-red-300">
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>
    </div>
  );

  const current = FLAT_NAV.find((n) => n.href === pathname);

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 bg-brand-950 lg:block">{sidebar}</aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-900/60" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-brand-950">
            <button className="absolute right-3 top-4 text-brand-200" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-ink-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button className="rounded-lg p-2 text-ink-600 hover:bg-ink-100 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden items-center gap-1.5 text-sm text-ink-500 lg:flex">
              <span className="text-ink-500">Admin</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-semibold text-ink-800">{current?.label || 'Dashboard'}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" target="_blank" className="text-xs font-semibold text-brand-700 hover:text-brand-700">
              View Website ↗
            </Link>
            <span className="chip !bg-brand-50">v1.6</span>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
