import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Contact Us | HEEVA Clinic' },
  description:
    'Get in touch with HEEVA Clinic, Surat. Reach out for appointments, general inquiries, or medical advice — we reply within 24 hours.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
