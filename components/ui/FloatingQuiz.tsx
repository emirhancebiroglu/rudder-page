"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Brain, Loader2, PartyPopper, RefreshCcw, X } from "lucide-react"
import { supabase } from "@/lib/supabase"

// ─── Types ────────────────────────────────────────────────────────────────────

type PersonaKey = "neurotypical" | "panic" | "setup" | "micro" | "sidequest"

type Scores = Record<PersonaKey, number>

type Option = {
  label: string
  points: Partial<Scores>
}

type Question = {
  prompt: string
  options: Option[]
}

// ─── Quiz data ────────────────────────────────────────────────────────────────

const questions: Question[] = [
  {
    prompt: "What does your digital/physical workspace look like?",
    options: [
      { label: "Neatly organized in folders and drawers.", points: { neurotypical: 1 } },
      {
        label: "100 tabs open. If I put a file in a folder, it ceases to exist in my universe.",
        points: { sidequest: 1 },
      },
      {
        label: "A graveyard of complex productivity apps I spent days setting up but abandoned.",
        points: { setup: 1 },
      },
    ],
  },
  {
    prompt: "You have a 3-minute administrative task (like paying a bill).",
    options: [
      { label: "I just do it immediately to get it out of the way.", points: { neurotypical: 1 } },
      {
        label: "I delay it for 3 weeks. The guilt becomes so heavy that thinking about it physically hurts.",
        points: { micro: 1 },
      },
      {
        label: "I can only do it if the deadline is in 5 minutes and the panic kicks in.",
        points: { panic: 1 },
      },
    ],
  },
  {
    prompt: "You decide to start a new project. What's step one?",
    options: [
      {
        label: "Find a beginner's guide and try it for 20 minutes.",
        points: { neurotypical: 1 },
      },
      {
        label: "Buy the most expensive tools, build a 6-month Notion roadmap, and abandon it completely by Tuesday.",
        points: { setup: 1 },
      },
      {
        label: "Start hyper-focused, reach 90% completion, and lose all ability to do the final 10%.",
        points: { micro: 1, panic: 1 },
      },
    ],
  },
  {
    prompt: "It's 11:30 AM. You have an important Zoom meeting at 3:00 PM. What's your status?",
    options: [
      {
        label: "I continue working on my normal tasks until 2:45 PM.",
        points: { neurotypical: 1 },
      },
      {
        label: '"Waiting Mode" activated. I am paralyzed and can\'t start any real work until the meeting.',
        points: { panic: 1, micro: 1 },
      },
      {
        label: "I start a \"quick 5-min task\" at 11:45 AM and accidentally hyperfocus until I miss the meeting.",
        points: { sidequest: 1 },
      },
    ],
  },
  {
    prompt: 'It\'s the weekend. Time to "rest." How does it go?',
    options: [
      {
        label: "I watch a movie, go out, and feel recharged by Sunday night.",
        points: { neurotypical: 1 },
      },
      {
        label: "I scroll social media paralyzed on the couch, entirely consumed by the guilt of the 50 things I \"should\" be doing. 0% rest, 100% guilt.",
        points: { micro: 1 },
      },
      {
        label: "I relax by optimizing my entire task management system for the 5th time this month.",
        points: { setup: 1 },
      },
    ],
  },
]

// ─── Persona definitions ──────────────────────────────────────────────────────

const personas: Record<PersonaKey, { title: string; description: string }> = {
  neurotypical: {
    title: "The Neurotypical Achiever",
    description:
      "Your executive functions are rock solid. Rudder might be overkill for you, but you're welcome to enjoy the extreme focus it brings!",
  },
  panic: {
    title: "The Panic-Driven Sprinter",
    description:
      "You run on adrenaline. 29 days of paralysis, 12 hours of god-tier hyperfocus. Rudder breaks this burnout cycle by forcing one step at a time.",
  },
  setup: {
    title: "The Setup Trap Victim",
    description:
      "You spend hours building the perfect Notion template, but never start the actual work. Rudder has no folders, no priorities — just one task.",
  },
  micro: {
    title: "The Micro-Task Paralyzed",
    description:
      "A 3-minute email feels like a physical wall. The guilt builds up, making it harder. Rudder's AI breaks that wall into tiny, painless steps.",
  },
  sidequest: {
    title: "The Side-Quest Specialist",
    description:
      "You go to fetch water, see a stain, clean the kitchen, and return 40 mins later without water. Rudder kills the noise and locks you onto one thing.",
  },
}

// ─── Scoring ──────────────────────────────────────────────────────────────────

function calcPersona(scores: Scores): PersonaKey {
  return (Object.keys(scores) as PersonaKey[]).reduce((a, b) =>
    scores[a] >= scores[b] ? a : b
  )
}

const emptyScores = (): Scores => ({
  neurotypical: 0,
  panic: 0,
  setup: 0,
  micro: 0,
  sidequest: 0,
})

// ─── Slide animation variants ─────────────────────────────────────────────────

const slideVariants = {
  enter: { x: 50, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -50, opacity: 0 },
}

const slideTransition = { type: "spring", stiffness: 350, damping: 30 } as const

// ─── Component ────────────────────────────────────────────────────────────────

export function FloatingQuiz() {
  const [isOpen, setIsOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState<Scores>(emptyScores())
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const TOTAL = questions.length
  const isDone = step === TOTAL

  function handleAnswer(points: Partial<Scores>) {
    setScores((prev) => {
      const next = { ...prev }
      for (const key of Object.keys(points) as PersonaKey[]) {
        next[key] += points[key] ?? 0
      }
      return next
    })
    setStep((s) => s + 1)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || isSubmitting) return

    setError(null)
    setIsSubmitting(true)

    const { error: supabaseError } = await supabase
      .from("waitlist")
      .insert([{ email }])

    if (supabaseError) {
      if (supabaseError.code === "23505") {
        setError("You're already on the list!")
      } else {
        setError("Something went wrong. Please try again.")
      }
    } else {
      setSubmitted(true)
    }

    setIsSubmitting(false)
  }

  function handleReset() {
    setStep(0)
    setScores(emptyScores())
    setEmail("")
    setIsSubmitting(false)
    setSubmitted(false)
  }

  function handleClose() {
    setIsOpen(false)
  }

  const progressPct = Math.round((step / TOTAL) * 100)
  const persona = isDone ? personas[calcPersona(scores)] : null

  return (
    <>
      {/* Expandable FAB */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        whileTap={{ scale: 0.95 }}
        initial={{ width: "3rem" }}
        animate={{ width: isHovered ? "auto" : "3rem" }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="fixed bottom-4 right-4 z-40 flex h-12 w-12 min-w-[3rem] items-center justify-center overflow-hidden rounded-full border border-white/20 bg-[#D4845A] text-white shadow-lg shadow-[#D4845A]/30 focus:outline-none focus:ring-2 focus:ring-[#D4845A]/60 focus:ring-offset-2 sm:bottom-8 sm:right-8"
        aria-label="Take the 1-Min Quiz"
      >
        <span className="flex shrink-0 items-center justify-center pl-3.5">
          <Brain className="h-4 w-4 shrink-0" aria-hidden="true" />
        </span>
        <motion.span
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: isHovered ? 1 : 0, width: isHovered ? "auto" : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="overflow-hidden whitespace-nowrap pr-4 pl-2 text-sm font-medium"
        >
          Take the 1-Min Quiz
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-[#2D2A26]/40 backdrop-blur-sm"
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Slide-over Panel */}
            <motion.div
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="floating-quiz-heading"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col bg-[#FFF8F0] pb-safe shadow-[-20px_0_60px_rgba(0,0,0,0.15)] rounded-l-[2rem] border-l border-[#2D2A26]/5 sm:w-[450px]"
            >
              {/* Header */}
              <div className="flex shrink-0 items-center justify-between px-6 py-5">
                <h2
                  id="floating-quiz-heading"
                  className="text-base font-semibold tracking-tight text-[#2D2A26]"
                >
                  ADHD Brain Quiz
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close quiz"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#2D2A26]/50 transition-colors hover:bg-black/8 hover:text-[#2D2A26] focus:outline-none focus:ring-2 focus:ring-[#D4845A]/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Progress bar */}
              <div className="shrink-0 px-6">
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#2D2A26]/10">
                  <motion.div
                    className="h-full rounded-full bg-[#D4845A]"
                    initial={isDone ? { width: "100%" } : { width: "0%" }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
                {!isDone && (
                  <p className="mt-2 text-xs text-[#2D2A26]/40">
                    {step + 1} of {TOTAL}
                  </p>
                )}
              </div>

              {/* Body */}
              <div className="relative flex-1 overflow-hidden px-6 py-6">
                <AnimatePresence mode="wait" initial={false}>
                  {!isDone ? (
                    <motion.div
                      key={step}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={slideTransition}
                      className="flex h-full flex-col gap-5"
                    >
                      <p className="text-balance text-xl font-semibold leading-snug tracking-tight text-[#2D2A26]">
                        {questions[step].prompt}
                      </p>

                      <div className="flex flex-col gap-3">
                        {questions[step].options.map((opt, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleAnswer(opt.points)}
                            className="cursor-pointer rounded-xl border border-[#2D2A26]/10 bg-white/50 p-4 text-left text-sm leading-relaxed text-[#2D2A26] transition-all hover:bg-white hover:shadow-sm"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result"
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={slideTransition}
                      className="flex h-full flex-col gap-4 overflow-y-auto"
                    >
                      {/* Persona result */}
                      <div className="rounded-2xl border border-[#D4845A]/20 bg-[#D4845A]/8 p-4">
                        <p className="mb-0.5 text-xs font-semibold uppercase tracking-widest text-[#D4845A]">
                          Your brain type
                        </p>
                        <h3 className="text-lg font-bold tracking-tight text-[#2D2A26]">
                          {persona!.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#2D2A26]/70">
                          {persona!.description}
                        </p>
                      </div>

                      {/* Waitlist capture / Success */}
                      {!submitted ? (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                          <p className="text-sm font-medium text-[#2D2A26]">
                            Get early access to Rudder — built for your brain type.
                          </p>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value)
                              setError(null)
                            }}
                            placeholder="your@email.com"
                            className="w-full rounded-xl border border-[#2D2A26]/15 bg-white px-4 py-3 text-sm text-[#2D2A26] placeholder-[#2D2A26]/30 outline-none transition focus:border-[#D4845A]/60 focus:ring-2 focus:ring-[#D4845A]/20"
                          />
                          {error && (
                            <p className="text-sm text-red-500 mt-2">{error}</p>
                          )}
                          <button
                            type="submit"
                            disabled={!email.trim() || isSubmitting}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4845A] py-3 text-sm font-semibold text-white shadow-md shadow-[#D4845A]/25 transition-all hover:bg-[#c4734a] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                                Joining...
                              </>
                            ) : (
                              "Join Waitlist"
                            )}
                          </button>
                        </form>
                      ) : (
                        <div className="flex flex-col items-center">
                          {/* Icon */}
                          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#D4845A]/10">
                            <div className="absolute inset-0 rounded-full bg-[#D4845A]/10 blur-md" />
                            <PartyPopper className="relative h-7 w-7 text-[#D4845A]" />
                          </div>

                          {/* Headline */}
                          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#2D2A26]">
                            {"You're on the list!"}
                          </h3>
                          <p className="mt-1 text-center text-sm leading-relaxed text-[#2D2A26]/60">
                            {"We'll email you the moment Rudder is ready for your brain."}
                          </p>

                          {/* Divider */}
                          <hr className="my-3 w-full border-[#2D2A26]/10" />

                          {/* Share CTA */}
                          <p className="mb-3 text-center text-sm font-medium text-[#2D2A26]">
                            Help us skip the line by sharing:
                          </p>
                          <a
                            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("I just joined the Rudder waitlist — the anti-productivity app for ADHD brains. One task at a time.")}&url=${encodeURIComponent("https://rudder.app")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-12 w-[75%] items-center justify-center gap-2.5 rounded-xl bg-[#2D2A26] px-5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#2D2A26]/20 focus:outline-none focus:ring-2 focus:ring-[#2D2A26]/40 focus:ring-offset-2"
                          >
                            <XLogo className="h-4 w-4" />
                            Share on X
                          </a>

                          {/* Dismiss */}
                          <button
                            type="button"
                            onClick={handleClose}
                            className="mt-3 text-sm text-[#2D2A26]/50 underline-offset-4 transition-colors hover:text-[#2D2A26] hover:underline focus:outline-none focus:underline"
                          >
                            Dismiss
                          </button>

                          {/* Retake */}
                          <button
                            type="button"
                            onClick={handleReset}
                            className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#2D2A26]/30 transition-colors hover:text-[#2D2A26]/60"
                          >
                            <RefreshCcw className="h-3 w-3" />
                            Retake quiz
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.84l-5.36-6.99L4.16 22H.9l8.02-9.17L.9 2h7.02l4.84 6.4L18.244 2Zm-1.2 18h1.86L7.04 4H5.06l11.984 16Z" />
    </svg>
  )
}
