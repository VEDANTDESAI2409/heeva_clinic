import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms of Use' };

export default function TermsPage() {
  return (
    <section className="pt-32 lg:pt-40">
      <div className="container-x max-w-3xl pb-20">
        <span className="chip mb-4">Legal</span>
        <h1 className="font-display text-4xl font-extrabold text-ink-900">Terms of Use</h1>
        <p className="mt-2 text-sm text-ink-500">Last updated: August 2026</p>
        <div className="prose-heeva mt-8">
          <h2>Medical disclaimer</h2>
          <p>The content on this website (including the health blog) is for general information only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified doctor for your specific condition.</p>
          <h2>Emergency</h2>
          <p>This website is not for medical emergencies. In an emergency, call 108 or visit the nearest emergency department immediately.</p>
          <h2>Appointments</h2>
          <p>Booking a slot via this website is a request, not a guarantee. Appointments are confirmed by our team over phone. Walk-in availability depends on the day's schedule.</p>
          <h2>Use of website</h2>
          <p>You agree to provide accurate information when booking. HEEVA Clinic reserves the right to refuse service in case of misuse.</p>
        </div>
      </div>
    </section>
  );
}
