import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, Eye, HeartHandshake, Infinity, ShieldCheck, Sprout } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/Section';
import ServiceIcon from '@/components/site/ServiceIcon';
import { VALUES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us — Vision, Mission & Values',
  description:
    'HEEVA Clinic\'s vision, mission and commitment: honest, evidence-based, compassionate healthcare for every patient — the right care, for the right reason, at the right time.',
};

const VISION_ICONS = [Compass, Eye, ShieldCheck, Sprout, Infinity, HeartHandshake];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-gradient-to-b from-brand-50 to-white pb-10 pt-36 lg:pt-40">
        <div className="container-x text-center">
          <span className="chip mx-auto mb-4">About HEEVA Clinic</span>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            The Right Care, For the Right Reason, At the Right Time.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-500">
            We&apos;re redefining healthcare through honesty, compassion, and clinical excellence.
          </p>
        </div>
      </section>

      {/* Vision */}
      <Section className="!pt-4">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Vision"
              title="To Be the Most Trusted Physician-Led Healthcare Destination"
            />
            <p className="leading-relaxed text-ink-600">
              We envision a future where every patient receives honest advice, evidence-based
              treatment, personalized preventive care, and timely guidance to the right specialist —
              ensuring <strong className="text-ink-900">the right care, at the right time, for every individual</strong>.
            </p>
            <p className="mt-4 leading-relaxed text-ink-600">
              Recognition will follow naturally — earned through clinical excellence, unwavering
              integrity, and compassionate care in every single interaction.
            </p>
          </div>
          <div className="card p-8">
            <blockquote className="font-display text-2xl font-bold leading-snug text-brand-800">
              &ldquo;We recommend only what is medically necessary — never more, never less.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm text-ink-500">— The HEEVA promise to every patient</p>
          </div>
        </div>
      </Section>

      {/* Mission */}
      <Section className="bg-brand-950 !py-20 text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
              <p className="text-lg leading-relaxed text-brand-100/90">
                &ldquo;To redefine healthcare through <strong className="text-white">honesty</strong>,{' '}
                <strong className="text-white">compassion</strong>, and{' '}
                <strong className="text-white">clinical excellence</strong> — ensuring every patient
                receives the right care, for the right reason, at the right time.&rdquo;
              </p>
              <p className="mt-6 text-sm uppercase tracking-widest text-brand-400">— Our Mission</p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading dark align="left" eyebrow="Our Mission" title="Healthcare That Is Deeply Human" />
            <p className="leading-relaxed text-brand-100/80">
              We are committed to making healthcare transparent, evidence-based, and deeply human —
              so that every patient feels informed, respected, and cared for with unwavering integrity.
            </p>
          </div>
        </div>
      </Section>

      {/* Commitment */}
      <Section>
        <div className="container-x max-w-3xl">
          <SectionHeading
            eyebrow="Our Commitment"
            title="To Every Patient Who Walks Through Our Door"
          />
          <div className="card space-y-5 p-8 text-ink-600">
            <p className="leading-relaxed">
              At HEEVA Clinic, every patient is treated with the same honesty, compassion, and respect
              that we would offer our own family. We are committed to providing care that is ethical,
              evidence-based, and guided solely by what is best for you.
            </p>
            <p className="leading-relaxed">
              We believe in clear communication, thoughtful clinical decisions, and avoiding unnecessary
              tests or treatments. When your condition requires specialized care or hospitalization,
              we will guide you to the right specialist or healthcare facility — promptly,
              transparently, and with your best interests at heart.
            </p>
            <p className="rounded-2xl bg-brand-50 p-5 text-center font-display text-xl font-bold text-brand-800">
              Your Health. Your Trust. Our Commitment.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-ink-50/60">
        <div className="container-x">
          <SectionHeading
            eyebrow="Core Values"
            title="What Guides Every Decision"
            subtitle="Six values that shape how we practice medicine — every day, with every patient."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => {
              const Icon = VISION_ICONS[i] || ShieldCheck;
              return (
                <div key={v.title} className="card p-6 transition hover:shadow-lift">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{v.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Link href="/book" className="btn-primary">
              Experience HEEVA Care <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
