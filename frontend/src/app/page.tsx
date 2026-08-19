import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import ServicesSection from '@/components/home/ServicesSection';
import ValuesSection from '@/components/home/ValuesSection';
import DoctorSection from '@/components/home/DoctorSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import BlogSection from '@/components/home/BlogSection';
import CtaSection from '@/components/home/CtaSection';
import HomeLazySections from '@/components/home/HomeLazySections';
import { apiServerPublic } from '@/lib/api-server';
import {
  SERVICES_FALLBACK, TESTIMONIALS_FALLBACK, FAQS_FALLBACK, BLOGS_FALLBACK, DOCTOR,
} from '@/lib/constants';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'HEEVA Clinic — Dr. Meet Naik | Physician & Critical Care Specialist, Surat',
  description:
    'HEEVA Clinic, Surat — honest, evidence-based medical care by Dr. Meet Naik (MBBS, MD Emergency Medicine, IDCCM). General consultation, chronic disease management, preventive care, cardiac evaluation & more.',
};

export default async function HomePage() {
  // Fetch from API with graceful fallback → site always renders (demo mode)
  let services = SERVICES_FALLBACK;
  let testimonials = TESTIMONIALS_FALLBACK;
  let faqs = FAQS_FALLBACK;
  let posts = BLOGS_FALLBACK;
  let doctor = DOCTOR;

  try {
    const [svc, tst, fq, bl, doc] = await Promise.allSettled([
      apiServerPublic.services(),
      apiServerPublic.testimonials(),
      apiServerPublic.faqs(),
      apiServerPublic.blogs(),
      apiServerPublic.doctors(),
    ]);
    if (svc.status === 'fulfilled' && svc.value.length) services = svc.value;
    if (tst.status === 'fulfilled' && tst.value.length) testimonials = tst.value;
    if (fq.status === 'fulfilled' && fq.value.length) faqs = fq.value;
    if (bl.status === 'fulfilled' && bl.value.items?.length) posts = bl.value.items;
    if (doc.status === 'fulfilled' && doc.value.length) doctor = doc.value[0];
  } catch {
    // API unreachable → demo data (documented in Volume 6)
  }

  return (
    <>
      <Hero />
      <ServicesSection services={services} />
      <ValuesSection />
      <DoctorSection doctor={doctor} />
      <TestimonialsSection testimonials={testimonials} />
      <HomeLazySections faqs={faqs} />
      <BlogSection posts={posts} />
      <CtaSection />
    </>
  );
}
