"use client"

import { useId, useRef, useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { Reveal } from "@/components/reveal"
import {
  Check,
  X,
  Sparkles,
  Skull,
  HeartHandshake,
  TrendingUp,
  Mail,
  Clock,
} from "lucide-react"

// ─── Feature content ──────────────────────────────────────────────────────────

type Feature = {
  title: string
  description: string
  visual: React.ReactNode
}

const features: Feature[] = [
  {
    title: "Absolute Focus.",
    description:
      "No infinite lists. No priorities to sort. Rudder shows you exactly one task. Swipe right to complete, swipe left to skip.",
    visual: <AbsoluteFocusVisual />,
  },
  {
    title: "The AI Unstick Engine.",
    description:
      "Been staring at a task for 2 hours? Rudder's AI gently steps in to break it down into 2-minute micro-steps or reframe it for your brain.",
    visual: <UnstickEngineVisual />,
  },
  {
    title: "The Guilt-Free Graveyard.",
    description:
      "Tasks you ignore for 7 days quietly fade away into the Graveyard. No infinite list. No mounting shame. Just a fresh slate.",
    visual: <GraveyardVisual />,
  },
  {
    title: "The Burnout Protector.",
    description:
      "Swiping 'skip' too much today? AI notices your low energy and offers to clear your plate so you can actually rest without the guilt.",
    visual: <BurnoutProtectorVisual />,
  },
  {
    title: "Momentum, Not Streaks.",
    description:
      "Traditional habit trackers punish you for a bad day. Rudder uses 7-day rolling averages, so you're always building momentum, never breaking a streak.",
    visual: <MomentumVisual />,
  },
]

// ─── Component ────────────────────────────────────────────────────────────────

export function FeaturesStickyScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const total = features.length
    // Each feature occupies 1/total of the scroll range. Clamp to [0, total-1].
    const next = Math.min(total - 1, Math.max(0, Math.floor(latest * total)))
    setActiveIndex(next)
  })

  return (
    <section
      id="how-it-works"
      aria-labelledby="sticky-features-heading"
      className="relative bg-[#FFF8F0] px-6 py-20 sm:py-28 md:py-36"
    >
      {/* Section Heading */}
      <Reveal as="div" delay={0}>
        <h2
          id="sticky-features-heading"
          className="mx-auto max-w-3xl text-left md:text-center text-3xl font-bold tracking-tight text-[#2D2A26] text-balance sm:text-4xl md:text-5xl lg:text-6xl"
        >
          How Rudder fights back.
        </h2>
      </Reveal>
      <Reveal as="div" delay={100}>
        <p className="mx-auto mt-5 max-w-xl text-left md:text-center text-base leading-relaxed text-gray-600 text-pretty sm:text-lg">
          Five quiet systems working underneath every swipe — designed for
          brains that resist productivity by force.
        </p>
      </Reveal>

      {/* ─── Mobile: simple vertical stack ───────────────────────────────── */}
      <div className="mx-auto mt-10 flex max-w-lg flex-col gap-10 md:mt-16 md:gap-20 md:hidden">
        {features.map((f) => (
          <Reveal key={f.title} as="div" threshold={0.1}>
            <div className="flex flex-col gap-6 md:flex-row md:gap-8 pb-4 border-b border-[#2D2A26]/5">
              <div className="flex-1">
                <h3 className="text-left text-2xl font-bold tracking-tight text-[#2D2A26] text-balance">
                  {f.title}
                </h3>
                <p className="mt-3 text-left text-base leading-relaxed text-gray-600 text-pretty">
                  {f.description}
                </p>
              </div>
              <div className="flex-1">{f.visual}</div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* ─── Desktop: sticky scroll ──────────────────────────────────────── */}
      <div
        ref={containerRef}
        className="relative mx-auto mt-10  hidden max-w-6xl md:grid md:grid-cols-2 md:gap-12 lg:gap-16"
      >
        {/* Left — Sticky text column */}
        <div className="sticky top-0 flex h-screen flex-col justify-center">
          <Reveal as="div">
            <div className="relative">
            {features.map((f, i) => {
              const isActive = i === activeIndex
              return (
                <motion.div
                  key={f.title}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 14,
                  }}
                  initial={false}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex flex-col"
                  style={{ pointerEvents: isActive ? "auto" : "none" }}
                  aria-hidden={!isActive}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4845A]">
                    {String(i + 1).padStart(2, "0")} — Feature
                  </span>
                  <h3 className="mt-4 text-3xl font-bold tracking-tight text-[#2D2A26] text-balance lg:text-4xl xl:text-5xl">
                    {f.title}
                  </h3>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-gray-600 text-pretty lg:text-lg">
                    {f.description}
                  </p>
                </motion.div>
              )
            })}

            {/* Invisible spacer to give the absolute block a footprint */}
            <div className="invisible flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                00 — Feature
              </span>
              <h3 className="mt-4 text-3xl font-bold lg:text-4xl xl:text-5xl">
                Placeholder Title.
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed lg:text-lg">
                Tasks you ignore for 7 days quietly fade away into the
                Graveyard. No infinite list. No mounting shame. Just a fresh
                slate.
              </p>
            </div>

          </div>
          </Reveal>

          {/* Step indicators — pinned to bottom of sticky column, never touches text */}
            <div className="absolute bottom-8 left-0 flex items-center gap-2">
              {features.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === activeIndex
                      ? "w-8 bg-[#D4845A]"
                      : "w-4 bg-[#2D2A26]/15"
                  }`}
                />
              ))}
            </div>
        </div>

        {/* Right — Scrolling visuals column */}
        <div className="flex flex-col gap-[40vh] pt-[20vh] pb-[50vh]">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="flex min-h-[60vh] items-center justify-center"
              data-feature-index={i}
            >
              {f.visual}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MockupShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Soft ambient shadow */}
      <div
        aria-hidden
        className="absolute inset-x-8 -bottom-6 h-12 rounded-full bg-[#2D2A26]/10 blur-2xl"
      />
      {children}
    </div>
  )
}

function AbsoluteFocusVisual() {
  return (
    <MockupShell>
      <div className="relative rounded-[2rem] border border-[#2D2A26]/8 bg-white p-6 shadow-[0_30px_70px_-20px_rgba(45,42,38,0.18)]">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2D2A26]/40">
            Right now
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-[#2D2A26]/40">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D4845A]" />
            1 of 1
          </span>
        </div>

        <div className="rounded-2xl border border-[#2D2A26]/8 bg-[#FFF8F0]/60 p-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4845A]/12">
              <Mail className="h-4 w-4 text-[#D4845A]" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base font-semibold leading-snug text-[#2D2A26] text-pretty">
                Drop off the Amazon return.
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#2D2A26]/50">
                <Clock className="h-3 w-3" aria-hidden />
                Added 14 days ago · ~10 min
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#2D2A26]/10 bg-transparent text-sm font-medium text-[#2D2A26]/55 transition-colors"
          >
            <X className="h-4 w-4" aria-hidden />
            Skip
          </button>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            className="inline-flex h-11 flex-[1.4] items-center justify-center gap-2 rounded-xl bg-[#D4845A] text-sm font-semibold text-white shadow-md shadow-[#D4845A]/30"
          >
            <Check className="h-4 w-4" aria-hidden />
            Done
          </button>
        </div>
      </div>
    </MockupShell>
  )
}

function UnstickEngineVisual() {
  const steps = [
    "Open your phone and search 'dentist' in contacts.",
    "Tap the number. You don't have to speak until they answer.",
    "Say: 'I need to schedule a cleaning.' Take the first date they offer.",
  ]
  return (
    <MockupShell>
      <div className="relative rounded-[2rem] border border-[#2D2A26]/8 bg-white p-4 sm:p-6 shadow-[0_30px_70px_-20px_rgba(45,42,38,0.18)]">
        <div className="rounded-2xl border border-[#2D2A26]/8 bg-[#FFF8F0]/60 p-4 sm:p-5">
          <p className="text-base font-semibold leading-snug text-[#2D2A26]">
            Call the dentist.
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#2D2A26]/50">
            <Clock className="h-3 w-3" aria-hidden />
            Stuck for 2h 14m
          </p>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#D4845A]/25 bg-gradient-to-br from-[#D4845A]/8 via-[#D4845A]/5 to-transparent p-4 sm:p-5">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#D4845A]/15 blur-3xl"
          />
          <div className="relative">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D4845A]" aria-hidden />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4845A]">
                Break it down
              </p>
            </div>
            <ul className="mt-4 space-y-2.5">
              {steps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-lg border border-white/60 bg-white/70 px-2.5 py-2 backdrop-blur-sm"
                >
                  <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#D4845A] text-[9px] sm:text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-[13px] sm:text-sm leading-relaxed text-[#2D2A26]">
                    {step}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </MockupShell>
  )
}

function GraveyardVisual() {
  return (
    <MockupShell>
      <div className="relative h-[220px] sm:h-[240px] md:h-[280px] w-full">
        {/* Bottom-most fading card */}
        <div className="absolute inset-x-8 top-24 rounded-2xl border border-[#2D2A26]/6 bg-white p-5 opacity-20 shadow-sm">
          <p className="text-sm text-[#2D2A26] line-through decoration-[#2D2A26]/30">
            Reorganize the bookmarks folder
          </p>
          <p className="mt-1 text-xs text-[#2D2A26]/40">Day 7 · Graveyard</p>
        </div>

        {/* Middle card */}
        <div className="absolute inset-x-4 top-12 rounded-2xl border border-[#2D2A26]/8 bg-white p-5 opacity-40 shadow-md">
          <p className="text-sm text-[#2D2A26]">Read that AI longread</p>
          <p className="mt-1 text-xs text-[#2D2A26]/50">Day 4 · Fading</p>
        </div>

        {/* Top card — fully opaque */}
        <div className="absolute inset-x-0 top-0 rounded-2xl border border-[#2D2A26]/10 bg-white p-5 shadow-[0_30px_70px_-20px_rgba(45,42,38,0.18)]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-base font-semibold leading-snug text-[#2D2A26]">
                Schedule car maintenance.
              </p>
              <p className="mt-1.5 text-xs text-[#2D2A26]/50">
                Added Apr 24 · No urgency
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#2D2A26]/10 bg-[#FFF8F0] px-2.5 py-1 text-[10px] font-medium text-[#2D2A26]/60">
              <Skull className="h-3 w-3" aria-hidden />
              Faded 2d ago
            </span>
          </div>

          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#2D2A26]/8">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#D4845A]/60 to-[#2D2A26]/30" />
          </div>
          <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#2D2A26]/40">
            5 of 7 days · drifting toward graveyard
          </p>
        </div>
      </div>
    </MockupShell>
  )
}

function BurnoutProtectorVisual() {
  return (
    <MockupShell>
      <div className="relative overflow-hidden rounded-[2rem] border border-[#E8B84B]/30 bg-gradient-to-br from-[#FFF1D9] via-[#FFF8F0] to-[#FBE6CF] p-6 shadow-[0_30px_70px_-20px_rgba(45,42,38,0.2)]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -left-12 h-40 w-40 rounded-full bg-[#E8B84B]/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-16 -right-12 h-40 w-40 rounded-full bg-[#D4845A]/20 blur-3xl"
        />

        <div className="relative">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 ring-1 ring-[#E8B84B]/40 backdrop-blur-sm">
            <HeartHandshake className="h-6 w-6 text-[#D4845A]" aria-hidden />
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4845A]">
            Gentle check-in
          </p>
          <h4 className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#2D2A26] text-balance">
            You&apos;ve skipped 4 tasks today.
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#2D2A26]/70 text-pretty">
            Need a break? Let&apos;s send the rest to the graveyard so you can
            actually rest — no guilt attached.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              tabIndex={-1}
              aria-hidden
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#8BAB8D] text-sm font-semibold text-white shadow-md shadow-[#8BAB8D]/25"
            >
              Clear my plate
            </button>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-transparent text-sm font-medium text-[#2D2A26]/55"
            >
              Not yet
            </button>
          </div>
        </div>
      </div>
    </MockupShell>
  )
}

function MomentumVisual() {
  const uid = useId()
  const gradId = `gauge-fill-${uid}`
  const pct = 73
  const radius = 70
  const arcLength = Math.PI * radius
  const dash = (pct / 100) * arcLength
  const gap = arcLength * 2

  return (
    <MockupShell>
      <div className="relative rounded-[2rem] border border-[#2D2A26]/8 bg-white p-6 shadow-[0_30px_70px_-20px_rgba(45,42,38,0.18)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#2D2A26]/45">
              7-Day Momentum
            </p>
            <p className="mt-1 text-xs text-[#2D2A26]/55">
              Rolling average · no streaks to break
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#8BAB8D]/12 px-2.5 py-1 text-[10px] font-semibold text-[#8BAB8D]">
            <TrendingUp className="h-3 w-3" aria-hidden />
            +6%
          </span>
        </div>

        {/* Half-circle gauge */}
        <div className="mt-4 flex flex-col items-center">
          <svg
            viewBox="0 0 180 100"
            className="w-full max-w-[240px]"
            aria-hidden
          >
            <defs>
              {/* gradientUnits="userSpaceOnUse" with x1/x2 matching the arc's
                  actual pixel span (20 → 160) ensures the gradient maps
                  correctly onto the stroked path in all browsers. */}
              <linearGradient
                id={gradId}
                gradientUnits="userSpaceOnUse"
                x1="20" y1="90"
                x2="160" y2="90"
              >
                <stop offset="0%"   stopColor="#C75C5C" />
                <stop offset="50%"  stopColor="#E8B84B" />
                <stop offset="100%" stopColor="#8BAB8D" />
              </linearGradient>
            </defs>
            {/* Track */}
            <path
              d={`M 20 90 A ${radius} ${radius} 0 0 1 160 90`}
              fill="none"
              stroke="#2D2A26"
              strokeOpacity={0.08}
              strokeWidth={14}
              strokeLinecap="round"
            />
            {/* Fill — 73% of the arc */}
            <path
              d={`M 20 90 A ${radius} ${radius} 0 0 1 160 90`}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth={14}
              strokeLinecap="round"
              strokeDasharray={`${dash} ${gap}`}
            />
          </svg>
          <div className="-mt-10 flex flex-col items-center">
            <span className="text-4xl font-bold tracking-tight text-[#2D2A26]">
              {pct}
              <span className="text-2xl text-[#2D2A26]/50">%</span>
            </span>
          </div>
        </div>

        {/* Bar trail — last 7 days */}
        <div className="mt-5 grid grid-cols-7 items-end gap-1.5" style={{ height: "60px" }}>
          {[55, 30, 70, 60, 85, 45, 100].map((h, i) => (
            <div
              key={i}
              className="rounded-t-sm bg-gradient-to-t from-[#8BAB8D]/70 to-[#D4845A]/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-[#8BAB8D]/25 bg-[#8BAB8D]/8 p-3">
          <p className="text-sm leading-relaxed text-[#2D2A26]">
            <span aria-hidden>🌱 </span>
            You existed today, that counts.
          </p>
        </div>
      </div>
    </MockupShell>
  )
}
