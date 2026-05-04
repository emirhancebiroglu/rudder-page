import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy — OTAT',
  description:
    'Our privacy policy. We dont sell your data. We dont read your tasks.',
}

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-gray-500 mb-12">Last updated: May 2026</p>

        <div className="bg-white/50 border border-gray-200 rounded-2xl p-6 mb-12">
          <h2 className="text-lg font-semibold text-[#2D2A26] mb-3">
            The Short Version
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We don&apos;t sell your data. We don&apos;t read your tasks. We&apos;re
            building a tool for ADHD brains, which means privacy and trust are
            our core features, not an afterthought. We only collect what we
            absolutely need to make the app work and send you waitlist updates.
          </p>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              What information we collect
            </h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              We collect only what&apos;s necessary to provide you with a working
              product. This includes your email address (for the waitlist and
              account access), and basic analytics to help us understand how
              people use the app so we can make it better.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Human beings do not read your tasks. Your task data is strictly processed 
              by our automated systems locally or through secure endpoints solely to provide 
              the core service, and we never profile you for ads.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              How we use your information
            </h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Your information helps us do two things: send you product updates
              (like when you move off the waitlist or we launch new features),
              and power the local AI features that help unstick you when you freeze. 
              Your personal tasks are never used to train public AI models.
            </p>
            <p className="text-gray-700 leading-relaxed">
              That&apos;s it. No behavioral advertising, no selling to third
              parties, no &quot;partners.&quot;
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Third-party services
            </h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              We use secure, trusted providers to run our infrastructure.
              Currently, that includes Supabase for database and authentication.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We do not sell data to data brokers. We do not share your
              information with advertisers or ad networks. When we share data
              with service providers, it&apos;s only so they can host or process
              it on our behalf — not for their own purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Your data rights
            </h2>
            <p className="mb-4 text-gray-700 leading-relaxed">
              You own your data. At any time, you can ask us to delete your
              account and all associated information. We&apos;ll do it promptly
              — no &quot;retention policies&quot; keeping your data hostage.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you&apos;re on the waitlist and decide you don&apos;t want to
              hear from us anymore, just reply to any email and we&apos;ll
              remove you immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mt-12 mb-4 text-[#2D2A26]">
              Contact us
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Have questions? Want to delete your data? Just want to say hi?
              Email us at{' '}
              <a
                href="mailto:hello@rudder.app"
                className="text-[#D4845A] hover:text-[#2D2A26] transition-colors underline"
              >
                hello@rudder.app
              </a>
              . We read every email ourselves.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}