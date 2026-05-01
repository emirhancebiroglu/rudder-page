"use client"

import type React from "react"
import { useState } from "react"
import { Check, Loader2, X } from "lucide-react"

interface HeroProps {
  onWaitlistSuccess: () => void
}

export function Hero({ onWaitlistSuccess }: HeroProps) {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email || isSubmitting) return
    setIsSubmitting(true)
    // Simulate network request — replace with real API call when ready
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setEmail("")
    onWaitlistSuccess()
  }

  return (
    <section className="relative w-full bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Column 1 — Copy & CTA */}
          <div
            className="animate-gentle-in flex flex-col"
            style={{ animationDelay: "60ms" }}
          >
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Early access — limited spots
            </div>

            <h1 className="text-pretty text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              The <span className="text-primary">anti-productivity</span> app
              for ADHD brains.
            </h1>

            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              No priorities. No folders. No Pomodoro. Just this one thing, now.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              aria-label="Join the waitlist"
            >
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-xl border border-border bg-card px-4 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="inline-flex h-12 min-w-[160px] items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 ease-out hover:scale-[1.05] hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 focus:ring-offset-background active:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Joining…</span>
                  </>
                ) : (
                  "Join the waitlist"
                )}
              </button>
            </form>

            <p className="mt-4 text-sm text-muted-foreground">
              Built by someone with ADHD.
            </p>
          </div>

          {/* Column 2 — OTAT App Mockup */}
          <div
            className="animate-gentle-in relative flex justify-center lg:justify-end"
            style={{ animationDelay: "240ms" }}
          >
            <OtatCard />
          </div>
        </div>
      </div>
    </section>
  )
}

function OtatCard() {
  return (
    <div className="relative w-full max-w-sm animate-float">
      {/* Soft warm glow behind the card */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-primary/10 blur-2xl"
      />

      <article
        className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg"
        aria-label="OTAT app preview"
      >
        {/* Tiny app chrome */}
        <div className="flex items-center justify-between border-b border-border/70 px-5 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-muted" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted" />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            OTAT
          </span>
        </div>

        {/* Card body */}
        <div className="flex flex-col items-center px-8 py-12 text-center sm:px-10 sm:py-14">
          <p className="text-sm text-muted-foreground">
            Hey. Here&apos;s your thing.
          </p>

          <h2 className="mt-6 text-pretty text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-[1.65rem]">
            Call the dentist to schedule a cleaning
          </h2>

          <div className="mt-10 flex w-full items-center justify-center gap-3">
            <button
              type="button"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/40"
              aria-label="Mark as done"
            >
              <Check className="h-5 w-5" aria-hidden="true" />
              Done
            </button>
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-transparent px-5 text-base font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label="Skip this task"
            >
              <X className="h-5 w-5" aria-hidden="true" />
              Skip
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
