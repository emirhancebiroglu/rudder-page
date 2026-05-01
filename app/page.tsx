"use client"

import { useState } from "react"
import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"
import { Quiz } from "@/components/quiz"
import { WaitlistSuccessModal } from "@/components/waitlist-success-modal"

export default function Page() {
  const [isQuizOpen, setIsQuizOpen] = useState(false)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Hero onWaitlistSuccess={() => setIsSuccessModalOpen(true)} />
      <Problem onQuizOpen={() => setIsQuizOpen(true)} />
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
          <div className="animate-modal-in relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl shadow-foreground/10">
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
