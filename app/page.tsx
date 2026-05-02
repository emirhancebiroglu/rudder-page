"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { Quiz } from "@/components/quiz"
import { WaitlistSuccessModal } from "@/components/waitlist-success-modal"

export default function Page() {
  const [isQuizOpen, setIsQuizOpen] = useState(false)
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
        <Problem onQuizOpen={() => setIsQuizOpen(true)} />
      </div>

      <Features />
      <Footer />

      {/* Quiz Modal */}
      {isQuizOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
          aria-modal="true"
          role="dialog"
          aria-labelledby="quiz-modal-heading"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close quiz"
            onClick={() => setIsQuizOpen(false)}
            className="absolute inset-0 cursor-default bg-foreground/40 backdrop-blur-sm animate-backdrop-in"
          />

          {/* Panel */}
          <div className="animate-modal-in relative z-10 w-full max-w-xl max-h-[85vh] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-foreground/10">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsQuizOpen(false)}
              aria-label="Close quiz"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <Quiz id="quiz-modal-heading" />
          </div>
        </div>
      )}

      {/* Waitlist Success Modal */}
      <WaitlistSuccessModal
        open={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </main>
  )
}
