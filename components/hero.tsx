"use client"

import type React from "react"
import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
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
              Early access
            </div>

            <h1 className="text-pretty text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              The <span className="text-primary">anti-productivity</span> app
              for ADHD brains.
            </h1>

            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Stop staring at endless lists. Rudder shows you one task at a time, uses AI to unstick you when you freeze, and quietly buries the tasks you ignore.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              aria-label="Join the waitlist"
            >
              <label htmlFor="hero-email-input" className="sr-only">
                Email address
              </label>
              <input
                id="hero-email-input"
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

const ADHD_TASKS = [
  { id: "t1", text: "Fold the laundry that's been in the basket for 3 days", themeColor: "#D4845A" },
  { id: "t2", text: "Open the email you've been avoiding all week", themeColor: "#8BAB8D" },
  { id: "t3", text: "Wash the dishes piling up in the sink", themeColor: "#E8B84B" },
  { id: "t4", text: "Pay that one bill before it's overdue", themeColor: "#C75C5C" },
]

const CARD_OFFSET = 20
const SCALE_FACTOR = 0.06

function OtatCard() {
  const [cards, setCards] = useState(ADHD_TASKS)
  const [feedbacks, setFeedbacks] = useState<{ id: number; type: "done" | "skip" }[]>([])

  function handleAction(type: "done" | "skip") {
    const id = Date.now() + Math.random()
    setFeedbacks((prev) => [...prev, { id, type }])
    
    setTimeout(() => {
      setFeedbacks((prev) => prev.filter((f) => f.id !== id))
    }, 1000)

    setCards((prevCards) => {
      const newArray = [...prevCards]
      // Exact Aceternity logic: pop from back, unshift to front
      newArray.unshift(newArray.pop()!)
      return newArray
    })
  }

  return (
    <div className="relative w-full max-w-sm animate-float">
      {/* Soft warm glow behind the card */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2rem] bg-[#D4845A]/20 blur-2xl"
      />

      {/* Card stack container */}
      <div className="relative mx-auto flex h-[340px] w-full items-center justify-center sm:h-[360px] mt-10">
        {cards.map((task, index) => {
          const isTop = index === 0

          return (
            <motion.article
              key={task.id}
              className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-border shadow-xl w-full"
              style={{
                backgroundColor: "#FFF8F0",
                pointerEvents: isTop ? "auto" : "none",
                transformOrigin: "top center",
              }}
              animate={{
                top: index * -CARD_OFFSET,
                scale: 1 - index * SCALE_FACTOR,
                zIndex: cards.length - index,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              aria-hidden={!isTop}
              aria-label={isTop ? "OTAT app preview" : undefined}
            >
              {/* Tiny app chrome */}
              <div className="flex shrink-0 items-center justify-between border-b border-black/5 px-5 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: task.themeColor, opacity: 1 }} />
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: task.themeColor, opacity: 0.6 }} />
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: task.themeColor, opacity: 0.3 }} />
                </div>
                <span className="text-[11px] font-medium uppercase tracking-widest text-black/40">
                  OTAT
                </span>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col items-center px-8 py-8 text-center sm:px-10 sm:py-10">
                <p className="shrink-0 text-sm opacity-60" style={{ color: "#2D2A26" }}>
                  Right now, it&apos;s just this.
                </p>

                <div className="flex w-full flex-1 items-center justify-center">
                  <h2
                    className="text-pretty text-2xl font-semibold leading-snug tracking-tight sm:text-[1.65rem]"
                    style={{ color: "#2D2A26" }}
                  >
                    {task.text}
                  </h2>
                </div>

                <div className="mt-auto flex w-full shrink-0 items-center justify-center gap-3 relative">
                  <button
                    type="button"
                    onClick={() => handleAction("done")}
                    disabled={!isTop}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl text-base font-medium text-white shadow-sm transition-all duration-200 hover:scale-[1.03] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#D4845A]/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
                    style={{ backgroundColor: "#D4845A" }}
                    aria-label="Mark as done"
                  >
                    <Check className="h-5 w-5" aria-hidden="true" />
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction("skip")}
                    disabled={!isTop}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-black/10 bg-transparent px-5 text-base font-medium transition-all duration-200 hover:scale-[1.03] hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-primary/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
                    style={{ color: "#2D2A26" }}
                    aria-label="Skip this task"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                    Skip
                  </button>
                </div>
              </div>
            </motion.article>
          )
        })}

        {/* Feedback Particle System */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 sm:bottom-10 z-50 flex px-8 sm:px-10">
          <div className="relative flex w-full h-12 items-center justify-center gap-3">
            <AnimatePresence>
              {feedbacks.map((f) => (
                f.type === "done" ? (
                  <motion.div
                    key={f.id}
                    initial={{ opacity: 1, y: 0, x: 0 }}
                    animate={{ opacity: 0, y: 25, x: -15 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute -bottom-4 left-[10%] rounded-full border border-gray-100 bg-white px-3 py-1 text-sm font-medium shadow-md"
                    style={{ color: "#D4845A" }}
                  >
                    ✨ Nice!
                  </motion.div>
                ) : (
                  <motion.div
                    key={f.id}
                    initial={{ opacity: 1, y: 0, x: 0 }}
                    animate={{ opacity: 0, y: 25, x: 15 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute -bottom-4 right-[10%] rounded-full border border-gray-100 bg-white px-3 py-1 text-sm font-medium shadow-md"
                    style={{ color: "#8BAB8D" }}
                  >
                    🍃 Let it go
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
