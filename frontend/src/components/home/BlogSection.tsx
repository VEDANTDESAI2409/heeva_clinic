import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import { formatDate } from '@/lib/utils';

export default function BlogSection({ posts }: { posts: any[] }) {
  if (!posts.length) return null;
  return (
    <Section className="bg-ink-50/60">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Health Blog"
            title="Simple Health Advice, No Jargon"
            subtitle="Practical guidance written by Dr. Meet Naik for you and your family."
          />
          <Link href="/blog" className="btn-secondary mb-12">
            All Articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
              {p.coverImage ? (
                <Image src={p.coverImage} alt={p.title} width={640} height={320} className="h-40 w-full object-cover" />
              ) : (
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-brand-600 to-brand-800 text-white">
                  <span className="px-6 font-display text-lg font-bold leading-snug">{p.title}</span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-ink-500">
                  <CalendarDays className="h-3.5 w-3.5" /> {formatDate(p.publishedAt)}
                </div>
                <h3 className="mt-2 line-clamp-2 font-display text-base font-bold text-ink-900 group-hover:text-brand-700">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-500">{p.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
