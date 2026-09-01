'use client';
/* ============================================================================
 * Admin — Excel Exports page
 * One place to download any clinic data as an .xlsx file for your records.
 * Each row downloads ALL records (no pagination limits).
 * ========================================================================== */
import {
  Activity, CalendarCheck, FileText, HelpCircle,
  Image as ImageIcon, Mail, MessageSquare, Stethoscope, UserCog, Users,
} from 'lucide-react';
import { useAdminApi } from '@/lib/useAdmin';
import { PageHeader, Panel } from '@/components/admin/AdminUI';
import ExportButton from '@/components/admin/ExportButton';

const today = () => new Date().toISOString().slice(0, 10);

export default function ExportsPage() {
  const { call } = useAdminApi();

  const sections = [
    {
      title: 'Appointments',
      desc: 'All bookings — status, service, contact & notes',
      icon: CalendarCheck,
      filename: `HEEVA-Appointments-${today()}`,
      fetch: () => call('/appointments?limit=10000').then((r: any) => r.items),
      map: (a: any) => ({
        'Booking Ref': a.bookingRef,
        'Patient Name': a.patientName,
        Phone: a.patientPhone,
        Email: a.patientEmail || '',
        Age: a.patientAge ?? '',
        Gender: a.patientGender || '',
        Service: a.serviceName || 'General Consultation',
        Date: a.date,
        Time: a.time,
        Status: a.status,
        Source: a.source,
        Reason: a.reason || '',
        'Admin Notes': a.adminNotes || '',
        'Booked At': a.createdAt ? new Date(a.createdAt).toLocaleString('en-IN') : '',
      }),
    },
    {
      title: 'Patients',
      desc: 'Patient directory with contact & visit counts',
      icon: Users,
      filename: `HEEVA-Patients-${today()}`,
      fetch: () => call('/patients?limit=10000').then((r: any) => r.items),
      map: (p: any) => ({
        'First Name': p.firstName,
        'Last Name': p.lastName,
        Email: p.email || '',
        Phone: p.phone,
        Gender: p.gender || '',
        'Blood Group': p.bloodGroup || '',
        City: p.city || '',
        Appointments: p._count?.appointments ?? 0,
        'Registered At': p.createdAt ? new Date(p.createdAt).toLocaleDateString('en-IN') : '',
      }),
    },
    {
      title: 'Messages',
      desc: 'Contact form enquiries from the website',
      icon: Mail,
      filename: `HEEVA-Messages-${today()}`,
      fetch: () => call('/messages?limit=10000').then((r: any) => r.items),
      map: (m: any) => ({
        Name: m.name,
        Email: m.email,
        Phone: m.phone || '',
        Subject: m.subject,
        Message: m.message,
        Status: m.status,
        Read: m.isRead ? 'Yes' : 'No',
        'Received At': m.createdAt ? new Date(m.createdAt).toLocaleString('en-IN') : '',
      }),
    },
    {
      title: 'Blogs',
      desc: 'Published & draft articles',
      icon: FileText,
      filename: `HEEVA-Blogs-${today()}`,
      fetch: () => call('/blogs/admin/all?limit=10000').then((r: any) => r.items),
      map: (b: any) => ({
        Title: b.title,
        Slug: b.slug,
        Author: b.author,
        Published: b.published ? 'Yes' : 'No',
        'Published At': b.publishedAt ? new Date(b.publishedAt).toLocaleDateString('en-IN') : '',
        Tags: Array.isArray(b.tags) ? b.tags.join(', ') : '',
        Excerpt: b.excerpt,
      }),
    },
    {
      title: 'Testimonials',
      desc: 'Patient reviews with approval status',
      icon: MessageSquare,
      filename: `HEEVA-Testimonials-${today()}`,
      fetch: () => call('/testimonials/admin/all?limit=10000').then((r: any) => r.items),
      map: (t: any) => ({
        'Patient Name': t.patientName,
        Rating: t.rating,
        Service: t.service || '',
        Review: t.content,
        Approved: t.isApproved ? 'Yes' : 'No',
        Featured: t.isFeatured ? 'Yes' : 'No',
        'Submitted At': t.createdAt ? new Date(t.createdAt).toLocaleDateString('en-IN') : '',
      }),
    },
    {
      title: 'FAQs',
      desc: 'All questions & answers',
      icon: HelpCircle,
      filename: `HEEVA-FAQs-${today()}`,
      fetch: () => call('/faqs/admin/all'),
      map: (f: any) => ({
        Question: f.question,
        Answer: f.answer,
        Category: f.category,
        Active: f.isActive ? 'Yes' : 'No',
        'Sort Order': f.sortOrder,
      }),
    },
    {
      title: 'Services',
      desc: 'Clinic services list',
      icon: Stethoscope,
      filename: `HEEVA-Services-${today()}`,
      fetch: () => call('/services/admin/all').then((r: any) => r.items),
      map: (s: any) => ({
        Name: s.name,
        Slug: s.slug,
        Active: s.isActive ? 'Yes' : 'No',
        'Sort Order': s.sortOrder,
        'Short Description': s.shortDescription,
      }),
    },
    {
      title: 'Doctors',
      desc: 'Doctor profiles',
      icon: UserCog,
      filename: `HEEVA-Doctors-${today()}`,
      fetch: () => call('/doctors/admin/all'),
      map: (d: any) => ({
        Name: d.name,
        Title: d.title,
        Specialty: d.specialty,
        Experience: d.experience,
        Active: d.isActive ? 'Yes' : 'No',
      }),
    },
    {
      title: 'Gallery',
      desc: 'Clinic photos & captions',
      icon: ImageIcon,
      filename: `HEEVA-Gallery-${today()}`,
      fetch: () => call('/gallery/admin/all'),
      map: (g: any) => ({
        Title: g.title,
        Category: g.category,
        Caption: g.caption || '',
        'Image URL': g.imageUrl,
        Active: g.isActive ? 'Yes' : 'No',
        'Sort Order': g.sortOrder,
      }),
    },
    {
      title: 'Activity Logs',
      desc: 'Admin audit trail',
      icon: Activity,
      filename: `HEEVA-ActivityLogs-${today()}`,
      fetch: () => call('/admin/activity-logs?limit=10000').then((r: any) => r.items),
      map: (l: any) => ({
        Time: l.createdAt ? new Date(l.createdAt).toLocaleString('en-IN') : '',
        Actor: l.actor,
        Action: l.action,
        Entity: l.entity,
        'Entity ID': l.entityId || '',
        Details: l.details || '',
        IP: l.ip || '',
      }),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Excel Exports"
        subtitle="Download any clinic data as an Excel (.xlsx) file — perfect for your records. Each button downloads ALL records."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((s) => (
          <Panel key={s.title} padded={false} className="!p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-ink-900">{s.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-500">{s.desc}</p>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <ExportButton filename={s.filename} fetchAll={s.fetch} mapRow={s.map} />
            </div>
          </Panel>
        ))}
      </div>

      <div className="rounded-xl bg-brand-50 p-4 text-xs leading-relaxed text-brand-800">
        <strong>Tip:</strong> You can also download Excel from each section&apos;s own page (Appointments, Patients, Messages) — the
        button sits in the top-right of the page header. Files open directly in Microsoft Excel / Google Sheets / LibreOffice.
      </div>
    </div>
  );
}
