import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, Share2, Stethoscope, User } from 'lucide-react';
import { apiServerPublic } from '@/lib/api-server';
import { BLOGS_FALLBACK } from '@/lib/constants';
import { formatDate, renderProse } from '@/lib/utils';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let post;
  try { post = await apiServerPublic.blogBySlug(slug); } catch { /* fallback */ }
  if (!post) post = BLOGS_FALLBACK.find((p) => p.slug === slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: post.seoTitle || `${post.title} | HEEVA Clinic`,
    description: post.seoDescription || post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: 'article' },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  let post;
  try { post = await apiServerPublic.blogBySlug(slug); } catch { /* demo */ }
  if (!post) post = BLOGS_FALLBACK.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="pt-32 lg:pt-36">
      <div className="container-x max-w-3xl">
        <Link href="/blog" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800">
          <ArrowLeft className="h-4 w-4" /> All Articles
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500">
          <span className="chip"><Stethoscope className="h-3 w-3" /> Health Blog</span>
          <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {formatDate(post.publishedAt)}</span>
          <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {post.author}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-500">{post.excerpt}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {(post.tags || []).map((t: string) => (
            <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{t}</span>
          ))}
        </div>

        {post.coverImage && (
          <div className="mt-8 overflow-hidden rounded-2xl shadow-card">
            <Image src={post.coverImage} alt={post.title} width={1024} height={512} sizes="(max-width: 768px) 100vw, 768px" priority fetchPriority="high" className="w-full object-cover" />
          </div>
        )}

        <div className="my-8 h-px bg-ink-100" />

        <div
          className="prose-heeva"
          dangerouslySetInnerHTML={{ __html: renderProse(post.content || '') }}
        />

        {/* Author box */}
        <div className="card mt-12 flex items-center gap-4 p-6">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-700 font-display text-lg font-bold text-white">
            MN
          </span>
          <div>
            <p className="font-display font-bold text-ink-900">Dr. Meet Naik</p>
            <p className="text-sm text-ink-500">MBBS · MD (Emergency Medicine) · IDCCM — HEEVA Clinic, Surat</p>
          </div>
          <Link href="/book" className="btn-primary ml-auto !px-4 !py-2 text-xs">Book Consultation</Link>
        </div>

        <div className="mt-10 pb-16 text-center">
          <Link href="/blog" className="btn-secondary">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
        </div>
      </div>
    </article>
  );
}
