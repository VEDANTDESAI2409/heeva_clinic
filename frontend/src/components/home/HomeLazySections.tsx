'use client';
/* ============================================================================
 * Lazy home sections — client wrapper that defers below-fold interactive
 * widgets via next/dynamic (ssr:false). Keeps them out of the initial
 * hydration bundle → lower TBT on first load.
 * ========================================================================== */
import dynamic from 'next/dynamic';

const FaqSection = dynamic(() => import('@/components/home/FaqSection'), {
  ssr: false,
  loading: () => (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl space-y-3 px-4 sm:px-6">
        <div className="mx-auto h-8 w-48 animate-pulse rounded-full bg-ink-100" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-14 animate-pulse rounded-2xl bg-ink-100/70" />
        ))}
      </div>
    </section>
  ),
});

export default function HomeLazySections({ faqs }: { faqs: any[] }) {
  return <FaqSection faqs={faqs} />;
}
