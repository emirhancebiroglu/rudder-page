"use client"

import {
  Clock,
  Layers,
  Mail,
  Monitor,
  Music,
  BatteryWarning,
  MessageSquareOff,
  Zap,
  BookOpen,
  Footprints,
  ArchiveX,
  ListX,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { useState } from "react"
import { Reveal } from "./reveal"

type ScenarioCard = {
  text: string
  icon: LucideIcon
}

const topRow: ScenarioCard[] = [
  {
    text: "Being completely paralyzed at 10 AM because you have a single Zoom meeting at 3 PM.",
    icon: Clock,
  },
  {
    text: "Spending 4 hours building the perfect Notion workspace, then never opening it again.",
    icon: Layers,
  },
  {
    text: "Needing 3 weeks of mental preparation to reply to a simple 2-minute email.",
    icon: Mail,
  },
  {
    text: "Currently having 86 browser tabs open because 'out of sight is completely out of mind'.",
    icon: Monitor,
  },
  {
    text: "Taking 45 minutes to pick the perfect Spotify playlist for a 10-minute task.",
    icon: Music,
  },
  {
    text: "'Resting' on the couch but actually just being eaten alive by the guilt of things you aren't doing.",
    icon: BatteryWarning,
  },
]

const bottomRow: ScenarioCard[] = [
  {
    text: "Reading a message from the notification bar to avoid the 'Seen' receipt, then forgetting it for a month.",
    icon: MessageSquareOff,
  },
  {
    text: "29 days of total paralysis, followed by 12 hours of god-tier hyperfocus right before the deadline.",
    icon: Zap,
  },
  {
    text: "Buying a $100 premium planner thinking *this* will finally fix your brain. (Abandoned on Day 3).",
    icon: BookOpen,
  },
  {
    text: "Going to the kitchen for water, reorganizing the spice rack, and returning to your desk with no water.",
    icon: Footprints,
  },
  {
    text: "Moving a file into a neatly named folder, which means it now ceases to exist in your universe.",
    icon: ArchiveX,
  },
  {
    text: "Staring at a perfectly structured to-do list that no longer brings clarity, only intense shame.",
    icon: ListX,
  },
]

function MarqueeCard({ icon: Icon, text }: ScenarioCard) {
  return (
    <div className="w-[280px] sm:w-[350px] md:w-[400px] flex-shrink-0 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 shadow-xl">
      <Icon
        className="h-5 w-5 mb-3 sm:h-6 sm:w-6 sm:mb-4 text-[#D4845A]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <p className="text-gray-300 font-medium leading-relaxed text-sm sm:text-base">
        {text}
      </p>
    </div>
  )
}

function MarqueeRow({
  cards,
  direction,
  paused,
}: {
  cards: ScenarioCard[]
  direction: "left" | "right"
  paused: boolean
}) {
  const doubled = [...cards, ...cards]
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right"

  return (
    <div className="flex overflow-hidden w-full">
<div
          className={`flex gap-4 sm:gap-5 ${animClass}`}
        style={{ width: "max-content", animationPlayState: paused ? "paused" : "running" }}
      >
        {doubled.map((card, i) => (
          <MarqueeCard key={i} {...card} />
        ))}
      </div>
    </div>
  )
}

export function Problem() {
  const [paused, setPaused] = useState(false)

  return (
    <section
      aria-labelledby="problem-heading"
      className="relative z-10 w-full overflow-hidden border-t border-white/10 bg-[#2D2A26] px-6 py-16 sm:py-24 md:py-32 shadow-[0_-30px_60px_rgba(0,0,0,0.2)]"
    >
      {/* Warm light bleed at the very top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#D4845A]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[24rem] w-[24rem] rounded-full bg-[#8BAB8D]/10 blur-[120px]"
      />

      {/* Header */}
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#FFF8F0]/70 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4845A]" />
              The honest part
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h2
            id="problem-heading"
            className="text-balance text-center text-3xl font-semibold tracking-tight text-[#FFF8F0] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Sound familiar?
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-center text-base leading-relaxed text-[#FFF8F0]/60 sm:text-lg">
            {"Every productivity app was built for neurotypical brains. Then we wonder why nothing sticks."}
          </p>
        </Reveal>
      </div>

      {/* Double Infinite Marquee */}
      <Reveal delay={240}>
        <div
          className="mt-16 overflow-hidden w-full flex flex-col gap-6 py-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <MarqueeRow cards={topRow} direction="left" paused={paused} />
          <MarqueeRow cards={bottomRow} direction="right" paused={paused} />
        </div>
      </Reveal>
    </section>
  )
}
