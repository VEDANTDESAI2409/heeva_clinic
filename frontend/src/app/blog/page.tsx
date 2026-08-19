import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CalendarDays, Stethoscope } from 'lucide-react';
import { apiServerPublic } from '@/lib/api-server';
import { Section } from '@/components/ui/Section';
import { BLOGS_FALLBACK } from '@/lib/constants';
import { formatDate } from '@/lib/utils';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Health Blog — Simple Advice, No Jargon',
  description:
    'Practical health articles by Dr. Meet Naik — blood pressure, diabetes, preventive check-ups, heart health and more. Simple, honest, evidence-based advice for you and your family.',
};

export default async function BlogPage() {
  let posts = BLOGS_FALLBACK;
  try {
    const data = await apiServerPublic.blogs();
    if (data.items?.length) posts = data.items;
  } catch { /* demo mode */ }

  const [featured, ...rest] = posts;

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white pb-8 pt-36 lg:pt-40">
        <div className="container-x text-center">
          <span className="chip mx-auto mb-4">Health Blog</span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            Simple Health Advice. No Jargon.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-500">
            Practical, evidence-based articles written by Dr. Meet Naik — to help you stay healthy,
            not just recover.
          </p>
        </div>
      </section>

      <Section className="!pt-8">
        <div className="container-x">
          {/* Featured */}
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="card group mb-10 grid overflow-hidden transition hover:shadow-lift md:grid-cols-2">
              {featured.coverImage ? (
                <Image src={featured.coverImage} alt={featured.title} width={768} height={448} sizes="(max-width: 768px) 100vw, 50vw" priority fetchPriority="high" className="h-full min-h-56 w-full object-cover" />
              ) : (
                <div className="flex min-h-56 items-center justify-center bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white">
                  <Stethoscope className="h-14 w-14 opacity-60" />
                </div>
              )}
              <div className="flex flex-col justify-center p-8">
                <div className="flex items-center gap-2 text-xs text-ink-500">
                  <CalendarDays className="h-3.5 w-3.5" /> {formatDate(featured.publishedAt)}
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand-700">Featured</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-ink-900 group-hover:text-brand-700">
                  {featured.title}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-500">{featured.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}

          {/* Grid */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p: any) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
                {p.coverImage ? (
                  <Image src={p.coverImage} alt={p.title} width={480} height={240} sizes="(max-width: 768px) 100vw, 33vw" className="h-36 w-full object-cover" />
                ) : (
                  <div className="flex h-36 items-center justify-center bg-gradient-to-br from-brand-600 to-brand-800 text-white">
                    <span className="px-6 text-center font-display text-base font-bold leading-snug">{p.title}</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-ink-500">
                    <CalendarDays className="h-3.5 w-3.5" /> {formatDate(p.publishedAt)}
                    <span>·</span>
                    <span>{p.author}</span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 font-display text-base font-bold text-ink-900 group-hover:text-brand-700">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-ink-500">{p.excerpt}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(p.tags || []).slice(0, 3).map((t: string) => (
                      <span key={t} className="rounded-full bg-ink-100 px-2.5 py-0.5 text-[11px] font-semibold text-ink-800">{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
