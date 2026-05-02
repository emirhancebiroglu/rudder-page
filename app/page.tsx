"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { Features } from "@/components/features"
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

      <Features />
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
