import type { Metadata } from 'next';
import Image from 'next/image';
import { Camera, MapPin } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { apiServerPublic } from '@/lib/api-server';
import { assetUrl } from '@/lib/api';
import { GALLERY_FALLBACK } from '@/lib/constants';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Gallery — Inside HEEVA Clinic',
  description:
    'Take a look inside HEEVA Clinic, Surat — consultation rooms, day-care facility, diagnostics corner and a calm, welcoming space designed around patient comfort.',
};

export default async function GalleryPage() {
  let items = GALLERY_FALLBACK;
  try {
    const data = await apiServerPublic.gallery();
    if (data.length) items = data;
  } catch { /* demo mode */ }

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pb-8 pt-36 lg:pt-40">
        <div className="container-x text-center">
          <span className="chip mx-auto mb-4">Gallery</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            A Look Inside HEEVA Clinic
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-500">
            A calm, clean, welcoming space — designed so that every visit feels less like a
            hospital and more like coming to a place that cares.
          </p>
          <p className="mx-auto mt-3 flex items-center justify-center gap-1.5 text-sm text-ink-500">
            <MapPin className="h-4 w-4" /> Vesu, Surat
          </p>
        </div>
      </section>

      <Section className="!pt-8">
        <div className="container-x">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {items.map((g: any, i: number) => (
              <figure
                key={g.id}
                className="group relative break-inside-avoid overflow-hidden rounded-2xl shadow-card transition hover:shadow-lift"
              >
                <Image
                  src={assetUrl(g.imageUrl)}
                  alt={g.caption || g.title}
                  width={640}
                  height={i % 2 === 0 ? 480 : 560}
                  className="w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 via-brand-950/40 to-transparent p-5 pt-14">
                  <p className="font-display text-base font-bold text-white">{g.title}</p>
                  {g.caption && <p className="mt-0.5 text-xs text-brand-100/90">{g.caption}</p>}
                </figcaption>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                  <Camera className="h-4 w-4 text-white" />
                </span>
              </figure>
            ))}
          </div>

          <div className="mt-14 text-center">
            <SectionHeading
              eyebrow="Visit Us"
              title="See it for yourself"
              subtitle="Walk-ins are welcome during clinic hours — come and experience the HEEVA difference."
            />
          </div>
        </div>
      </Section>
    </>
  );
}
