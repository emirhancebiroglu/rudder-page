"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { FeaturesStickyScroll } from "@/components/ui/FeaturesStickyScroll"
import { Pricing } from "@/components/ui/Pricing"
import { FoundersNote } from "@/components/ui/FoundersNote"
import { Footer } from "@/components/footer"
import { FloatingQuiz } from "@/components/ui/FloatingQuiz"
import { WaitlistSuccessModal } from "@/components/waitlist-success-modal"

export default function Page() {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)

  /**
   * Linear-style "Stacking Card Parallax Reveal"
   * ---------------------------------------------
   * The Hero is pinned via `sticky top-0 h-screen`. As the user scrolls
   * through the wrapper, the dark Problem pane (which lives in normal flow
   * directly underneath the sticky hero, but sits on a higher z-index)
   * physically slides UP and overlaps the Hero. Meanwhile the Hero gently
   * recedes — scale 1 → 0.9, opacity 1 → 0 — exactly like Linear's hero
   * to feature transition.
   */
  const stackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end start"],
  })
  // Subtle spring smoothing — adds weight to the recede animation without
  // lagging visibly behind the scroll position. Tuned to feel like Linear.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })
  const heroScale = useTransform(smoothProgress, [0, 0.55], [1, 0.9])
  const heroOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0])

  /**
   * Linear-style "Stacking Card Parallax Reveal" — Features → Pricing
   * -----------------------------------------------------------------
   * FeaturesStickyScroll is multi-viewport tall (it owns an internal
   * sticky scrubber), so we cannot pin the whole component the way we
   * pin the Hero. Instead we track the *transition zone* — the last
   * viewport of scrolling, mapped via offset ["end end", "end start"]
   * — and recede the Features content (scale 1 → 0.9, opacity 1 → 0)
   * over that range. Meanwhile the Pricing pane physically rises over
   * Features through a negative margin + z-20 + cream rounded top +
   * upward shadow, mirroring the Hero → Problem rhythm.
   */
  const featuresStackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: featuresExitProgress } = useScroll({
    target: featuresStackRef,
    offset: ["end end", "end start"],
  })
  const smoothFeaturesProgress = useSpring(featuresExitProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })
  const featuresScale = useTransform(smoothFeaturesProgress, [0, 0.55], [1, 0.9])
  const featuresOpacity = useTransform(smoothFeaturesProgress, [0, 0.55], [1, 0])

  return (
    <main className="relative min-h-screen w-full bg-background">
      {/* The Wrapper — holds both stacked sections */}
      <div ref={stackRef} className="relative w-full">
        {/* Section 1 — Sticky Hero (light cream, pinned) */}
        <section className="sticky top-0 h-screen overflow-hidden bg-[#FFF8F0]">
          <motion.div
            style={{
              scale: heroScale,
              opacity: heroOpacity,
              transformOrigin: "center center",
            }}
            className="h-full w-full will-change-transform"
          >
            <Hero onWaitlistSuccess={() => setIsSuccessModalOpen(true)} />
          </motion.div>
        </section>

        {/* Section 2 — The Overlapping Dark Pane */}
        <Problem />
      </div>

      {/* Features → Pricing stack — Pricing rises over Features at the seam */}
      <div ref={featuresStackRef} className="relative w-full">
        <motion.div
          style={{
            scale: featuresScale,
            opacity: featuresOpacity,
            transformOrigin: "center bottom",
          }}
          className="will-change-transform"
        >
          <FeaturesStickyScroll />
        </motion.div>
      </div>
      <Pricing />
      <FoundersNote />
      <Footer />

      <FloatingQuiz />

      {/* Waitlist Success Modal */}
      <WaitlistSuccessModal
        open={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </main>
  )
}
