import Link from 'next/link';
import { ArrowLeft, HeartPulse } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center pt-32">
      <div className="container-x max-w-xl pb-20 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
          <HeartPulse className="h-8 w-8" />
        </span>
        <h1 className="mt-6 font-display text-5xl font-extrabold text-ink-900">404</h1>
        <p className="mt-3 text-lg text-ink-500">This page seems to have left the clinic. Let&apos;s get you back to care.</p>
        <Link href="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    </section>
  );
}
