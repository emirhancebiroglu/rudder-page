import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service — OTAT',
  description:
    'Our terms of service. By using Rudder, you agree to these terms.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <Link
          href="/"
          className="text-[#D4845A] hover:text-[#2D2A26] transition-colors mb-12 inline-flex items-center gap-2"
        >
          ← Back to home
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#2D2A26]">
          Terms of Service
        </h1>
        <p className="text-gray-500 mb-12">Last updated: May 2026</p>

        <div className="bg-white/50 border border-gray-200 rounded-2xl p-6 mb-12">
          <h2 className="text-lg font-semibold text-[#2D2A26] mb-3">
            The Short Version
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Rudder is a tool to help you focus, not a magic wand. By using it,
            you agree not to abuse the service, try to hack it, or steal our
            code. Most importantly, Rudder is a productivity app, not a medical
            device or a replacement for professional therapy. If the app has
            a bug and you miss a deadline, we aren&apos;t legally liable.
          </p>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Acceptance of Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              By joining the waitlist or using Rudder, you agree to these terms.
              If you don&apos;t agree, please do not use the service. We are
              currently in early validation, meaning features and access may
              change at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Not Medical Advice (CRITICAL DISCLAIMER)
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Rudder is designed for ADHD brains, but it is purely a
              productivity and organizational tool. It is not intended to
              diagnose, treat, cure, or prevent any medical condition. Any
              insights provided by the app or the Coach Add-on are for
              informational purposes only and should not replace professional
              medical or psychological advice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Use of the Service
            </h2>
            <p className="text-gray-700 leading-relaxed">
              You agree to use Rudder only for its intended purpose. You may
              not attempt to reverse-engineer the app, scrape its data, or
              disrupt its infrastructure. We reserve the right to remove
              anyone from the waitlist or suspend access if we suspect abuse.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Rudder is provided &apos;as is&apos; without warranties of any kind.
              We work hard to keep it reliable, but software has bugs. We are
              not liable for any lost data, missed deadlines, or damages that
              occur from using or being unable to use the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Changes to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may update these terms as the app evolves. We&apos;ll notify you of
              any major changes via email. Your continued use of the service
              means you accept the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Contact
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Legal jargon aside, we&apos;re here to help. If you have questions
              about these terms, email us at{' '}
              <a
                href="mailto:hello@rudder.app"
                className="text-[#D4845A] hover:text-[#2D2A26] transition-colors underline"
              >
                hello@rudder.app
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}