"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

const freeFeatures = [
  "3 tasks per day limit",
  "One Task At A Time (OTAT) mode",
  "Basic AI Unstick (1 intervention/day)",
]

const proFeatures = [
  "Unlimited daily tasks",
  "Unlimited AI Unstick interventions",
  "7-Day Momentum Analytics",
  "The Guilt-Free Graveyard",
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

function handleJoinClick() {
  window.scrollTo({ top: 0, behavior: "smooth" })
  setTimeout(() => {
    const input = document.getElementById("hero-email-input") as HTMLInputElement | null
    input?.focus({ preventScroll: true })
  }, 800)
}

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative z-20 rounded-t-[2.5rem] lg:rounded-t-[3rem] bg-[#FFF8F0] px-6 py-20 sm:py-28 md:py-36 pb-16 md:-mt-24 lg:-mt-32 shadow-[0_-30px_60px_-40px_rgba(0,0,0,0.1)]"
    >
      {/* Header */}
      <motion.h2
        id="pricing-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative text-3xl font-bold text-center text-[#2D2A26] sm:text-4xl md:text-5xl"
      >
        Honest pricing.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative text-center text-gray-600 mt-4 mb-16 text-base sm:text-lg max-w-md mx-auto"
      >
        Cheaper than the productivity tools you&apos;ve already abandoned.
      </motion.p>

      {/* Cards grid */}
      <div className="relative mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free Card */}
        <motion.div
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          className="mx-auto w-full max-w-md bg-white/50 border border-black/5 rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col"
        >
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2D2A26]/40 mb-4">
              Free
            </p>
            <div className="flex items-end gap-2">
              <span className="text-4xl sm:text-5xl font-bold tracking-tight text-[#2D2A26]">$0</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Forever</p>
          </div>

          <p className="text-sm text-[#2D2A26]/70 leading-relaxed mb-8">
            Enough to find out if one task at a time actually works for you.
          </p>

          <ul className="space-y-4 mb-10 flex-1">
            {freeFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-[#2D2A26]/75">
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#2D2A26]/35" aria-hidden />
                {feat}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleJoinClick}
            className="w-full h-12 sm:h-14 rounded-xl border border-[#2D2A26]/20 bg-transparent text-base font-bold text-[#2D2A26]/70 transition-colors hover:bg-[#2D2A26]/5 hover:border-[#2D2A26]/30 hover:text-[#2D2A26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D2A26]/30"
          >
            Join waitlist
          </button>
        </motion.div>

        {/* Pro Card */}
        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          className="mx-auto w-full max-w-md relative bg-white border-2 border-[#D4845A] rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(212,132,90,0.2)] flex flex-col"
        >
          {/* Most Popular badge */}
          <span className="absolute top-5 right-5 rounded-full bg-[#D4845A]/10 px-3 py-1 text-[11px] font-semibold text-[#D4845A]">
            Most Popular
          </span>

          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4845A] mb-4">
              Pro
            </p>
            <div className="flex items-end gap-2">
              <span className="text-4xl sm:text-5xl font-bold tracking-tight text-[#2D2A26]">$5</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">per month. Cancel anytime.</p>
          </div>

          <p className="text-sm text-[#2D2A26]/70 leading-relaxed mb-8">
            For brains that need more than one intervention a day.
          </p>

          <ul className="space-y-4 mb-10 flex-1">
            {proFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-[#2D2A26]/75">
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#D4845A]" aria-hidden />
                {feat}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleJoinClick}
            className="w-full h-12 sm:h-14 rounded-xl bg-[#D4845A] text-base font-bold text-white shadow-md shadow-[#D4845A]/25 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4845A]/50"
          >
            Join waitlist
          </button>
        </motion.div>
      </div>

      {/* Coach Add-on Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl bg-white border border-[#8BAB8D]/20 rounded-2xl p-6 sm:p-8 mt-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1">
            <p className="text-lg font-bold leading-tight text-[#2D2A26]">
              Working with an ADHD Coach or Therapist?
            </p>
            <p className="text-sm leading-relaxed text-[#2D2A26]/60 mt-2">
              Share anonymized behavioral patterns (not your actual tasks) directly to their dashboard.
            </p>
          </div>
          <span className="shrink-0 self-start rounded-full bg-[#8BAB8D]/10 text-[#8BAB8D] border border-[#8BAB8D]/20 px-3 py-1 text-[10px] font-bold uppercase">
            + $3/mo Add-on
          </span>
        </div>
      </motion.div>
    </section>
  )
}
