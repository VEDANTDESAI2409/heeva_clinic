import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <section className="pt-32 lg:pt-40">
      <div className="container-x max-w-3xl pb-20">
        <span className="chip mb-4">Legal</span>
        <h1 className="font-display text-4xl font-extrabold text-ink-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-ink-500">Last updated: August 2026</p>
        <div className="prose-heeva mt-8">
          <h2>Your data stays with us</h2>
          <p>HEEVA Clinic collects only the information you choose to share — your name, contact details, and health information provided during consultations or appointment booking.</p>
          <h2>How we use your information</h2>
          <ul>
            <li>To schedule and confirm appointments</li>
            <li>To provide medical care and follow-up</li>
            <li>To send appointment-related communications</li>
          </ul>
          <h2>What we never do</h2>
          <ul>
            <li>We never sell or rent your data to third parties</li>
            <li>We never share your medical information without your consent (except where required by law)</li>
            <li>We never use your data for advertising</li>
          </ul>
          <h2>Contact</h2>
          <p>For any privacy questions, contact us at hello@heevaclinic.in or visit the clinic.</p>
        </div>
      </div>
    </section>
  );
}
