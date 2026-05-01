"use client"

import { useState } from "react"
import { ArrowRight, Check, RotateCcw, Zap, Layers, Target, Ghost } from "lucide-react"

// ─── Data ───────────────────────────────────────────────────────────────────

type Archetype = "A" | "B" | "C" | "D"

type Option = {
  id: Archetype
  label: string
}

type Question = {
  id: string
  prompt: string
  options: Option[]
}

const questions: Question[] = [
  {
    id: "q1",
    prompt: "When you see a full to-do list, you usually...",
    options: [
      { id: "A", label: "Stare at it and do nothing" },
      { id: "B", label: "Start 5 things at once" },
      { id: "C", label: "Do the easiest thing first, always" },
      { id: "D", label: "Reorganize the list instead of doing anything" },
    ],
  },
  {
    id: "q2",
    prompt: "Your biggest time black hole is...",
    options: [
      { id: "A", label: "Getting started on the first task" },
      { id: "B", label: "Switching between tasks" },
      { id: "C", label: "Stopping a task you're deep into" },
      { id: "D", label: "Remembering the task exists" },
    ],
  },
  {
    id: "q3",
    prompt: "When someone asks 'what did you do today,' you...",
    options: [
      { id: "A", label: "Panic because you genuinely don't know" },
      { id: "B", label: "List 12 things you started, none you finished" },
      { id: "C", label: "Mention the one thing you hyperfocused on for 6 hours" },
      { id: "D", label: "Lie, because the truth is embarrassing" },
    ],
  },
  {
    id: "q4",
    prompt: "The task manager graveyard on your phone includes...",
    options: [
      { id: "A", label: "0–2 apps (you give up before downloading)" },
      { id: "B", label: "3–5 apps (each used for exactly 3 days)" },
      { id: "C", label: "6+ apps (you have a problem)" },
      { id: "D", label: "You're currently inside one right now" },
    ],
  },
]

// ─── Result definitions ──────────────────────────────────────────────────────

type ResultDef = {
  archetype: Archetype
  title: string
  tagline: string
  description: string
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  color: string          // Tailwind text colour token
  bgColor: string        // Tailwind bg colour token
  borderColor: string    // Tailwind border colour token
}

const results: Record<Archetype, ResultDef> = {
  A: {
    archetype: "A",
    title: "The Frozen Starter",
    tagline: "Task initiation is your kryptonite.",
    description:
      "You know exactly what to do. You just… can't begin. Rudder removes the blank-page terror by handing you one micro-step at a time — no list, no overwhelm, just the single next move.",
    Icon: Zap,
    color: "text-violet-400",
    bgColor: "bg-violet-400/10",
    borderColor: "border-violet-400/30",
  },
  B: {
    archetype: "B",
    title: "The Scattered Juggler",
    tagline: "You start everything, finish nothing.",
    description:
      "Your tabs, your tasks, your thoughts — all open at once. Rudder's One-Task-At-A-Time mode shuts the other 47 tabs in your brain and forces the focus your neurons actually crave.",
    Icon: Layers,
    color: "text-sky-400",
    bgColor: "bg-sky-400/10",
    borderColor: "border-sky-400/30",
  },
  C: {
    archetype: "C",
    title: "The Hyperfocus Tunnel",
    tagline: "You go deep and the world disappears.",
    description:
      "When it clicks, it really clicks — for six hours straight while you forget to eat. Rudder pulls you up for air with timed surface breaks, so hyperfocus becomes a superpower, not a wrecking ball.",
    Icon: Target,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    borderColor: "border-emerald-400/30",
  },
  D: {
    archetype: "D",
    title: "The Ghost Tasker",
    tagline: "Tasks enter your brain and leave immediately.",
    description:
      "You added it to the list. You definitely meant to do it. It is now gone forever. Rudder's auto-decay system quietly buries forgotten tasks so your list stays ruthlessly current — no guilt, no archaeology.",
    Icon: Ghost,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    borderColor: "border-amber-400/30",
  },
}

// ─── Scoring ─────────────────────────────────────────────────────────────────

function calcResult(answers: Record<string, Archetype>): Archetype {
  const counts: Record<Archetype, number> = { A: 0, B: 0, C: 0, D: 0 }
  Object.values(answers).forEach((v) => { counts[v]++ })
  return (Object.keys(counts) as Archetype[]).reduce((a, b) =>
    counts[a] >= counts[b] ? a : b
  )
}

// ─── Component ───────────────────────────────────────────────────────────────

export function Quiz({ id }: { id?: string }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Archetype>>({})
  const [done, setDone] = useState(false)

  const currentQuestion = questions[step]
  const selectedId = currentQuestion ? answers[currentQuestion.id] : undefined
  const isLastStep = step === questions.length - 1
  const progress = ((step + (selectedId ? 1 : 0)) / questions.length) * 100

  function handleSelect(optionId: Archetype) {
    if (!currentQuestion) return
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }))
  }

  function handleNext() {
    if (!selectedId) return
    if (isLastStep) {
      setDone(true)
      return
    }
    setStep((s) => s + 1)
  }

  function handleReset() {
    setStep(0)
    setAnswers({})
    setDone(false)
  }

  if (done) {
    const archetype = calcResult(answers)
    return (
      <div className="flex flex-col items-center px-6 py-8 sm:px-8">
        <Result result={results[archetype]} onReset={handleReset} />
      </div>
    )
  }

  return (
    /* Outer wrapper: flex-col + justify-between ensures content never overflows */
    <div className="flex flex-col justify-between gap-4 px-6 py-6 sm:px-8 sm:py-8">

      {/* ── Progress ── */}
      <div>
        <div className="mb-2 flex items-center justify-between text-xs font-semibold tracking-wide">
          <span className="text-primary">
            Question {step + 1} of {questions.length}
          </span>
          <span className="text-muted-foreground">{Math.round(progress)}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="h-1 w-full overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* ── Question ── */}
      <h2
        id={id ?? "quiz-heading"}
        className="text-balance text-center text-xl font-bold tracking-tight text-foreground sm:text-2xl"
      >
        {currentQuestion.prompt}
      </h2>

      {/* ── Options ── */}
      <fieldset className="flex-1">
        <legend className="sr-only">{currentQuestion.prompt}</legend>
        <div className="flex flex-col gap-2 sm:gap-3">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedId === option.id
            return (
              <label
                key={option.id}
                className={`group relative flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium shadow-sm transition-all duration-200 ease-out sm:gap-4 sm:px-5 sm:py-3.5 sm:text-base ${
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-md"
                    : "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
                }`}
              >
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option.id}
                  checked={isSelected}
                  onChange={() => handleSelect(option.id)}
                  className="sr-only"
                />
                {/* Circle indicator */}
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    isSelected
                      ? "border-primary-foreground bg-primary-foreground/20"
                      : "border-border group-hover:border-primary"
                  }`}
                >
                  {isSelected && (
                    <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
                  )}
                </span>
                <span className="text-pretty leading-snug">{option.label}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* ── Navigation ── */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-0"
        >
          Back
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!selectedId}
          aria-disabled={!selectedId}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-300 ease-out hover:scale-[1.04] hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 focus:ring-offset-background active:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-sm sm:px-6 sm:text-base"
        >
          {isLastStep ? "See my result" : "Next"}
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  )
}

// ─── Result screen ────────────────────────────────────────────────────────────

function Result({
  result,
  onReset,
}: {
  result: ResultDef
  onReset: () => void
}) {
  const { title, tagline, description, Icon, color, bgColor, borderColor } = result

  return (
    <div className="flex flex-col items-center gap-5 text-center">
      {/* Icon badge */}
      <div
        className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl border ${bgColor} ${borderColor}`}
      >
        <Icon className={`h-8 w-8 ${color}`} strokeWidth={1.75} />
      </div>

      {/* Title */}
      <div>
        <p className={`text-xs font-bold uppercase tracking-widest ${color}`}>
          Your ADHD type
        </p>
        <h2 className="mt-1 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
        <p className="mt-1 text-base font-medium text-muted-foreground">{tagline}</p>
      </div>

      {/* Description */}
      <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description}
      </p>

      {/* CTA row */}
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <a
          href="#waitlist"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-300 ease-out hover:scale-[1.04] hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/30"
        >
          Join the waitlist
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-medium text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
        >
          <RotateCcw className="h-4 w-4" />
          Take it again
        </button>
      </div>
    </div>
  )
}
