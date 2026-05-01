"use client"

import { useState } from "react"
import { ArrowRight, Check, RotateCcw } from "lucide-react"

type Question = {
  id: string
  prompt: string
  options: { id: string; label: string }[]
}

const questions: Question[] = [
  {
    id: "q1",
    prompt: "When you see a full to-do list, you usually...",
    options: [
      { id: "a", label: "Freeze and scroll my phone for 40 minutes" },
      { id: "b", label: "Pick the smallest task to feel a quick win" },
      { id: "c", label: "Reorganize the list instead of doing anything on it" },
      { id: "d", label: "Panic-clean the kitchen instead" },
    ],
  },
  {
    id: "q2",
    prompt: "Your relationship with notification badges is best described as...",
    options: [
      { id: "a", label: "I see them, I feel guilt, I do nothing" },
      { id: "b", label: "I clear them compulsively every 3 minutes" },
      { id: "c", label: "Notifications? I have 14,238 unread emails" },
      { id: "d", label: "I turned them all off and now miss everything" },
    ],
  },
  {
    id: "q3",
    prompt: "A new productivity app makes you feel...",
    options: [
      { id: "a", label: "Hopeful for 3 days, then nothing" },
      { id: "b", label: "Excited to color-code my entire life" },
      { id: "c", label: "Tired before I even open it" },
      { id: "d", label: "Like maybe THIS one will fix me" },
    ],
  },
  {
    id: "q4",
    prompt: "Right now, the task you're avoiding is...",
    options: [
      { id: "a", label: "Something small that would take 5 minutes" },
      { id: "b", label: "A big scary thing with no clear first step" },
      { id: "c", label: "All of them. Every single one." },
      { id: "d", label: "Honestly, I forgot what it was" },
    ],
  },
]

export function Quiz({ id }: { id?: string }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const currentQuestion = questions[step]
  const selectedId = currentQuestion ? answers[currentQuestion.id] : undefined
  const isLastStep = step === questions.length - 1
  const progress = ((step + (selectedId ? 1 : 0)) / questions.length) * 100

  function handleSelect(optionId: string) {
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

  return (
    <section
      aria-labelledby="quiz-heading"
      className="bg-background px-6 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto w-full max-w-2xl">
        {done ? (
          <Result onReset={handleReset} />
        ) : (
          <>
            {/* Progress */}
            <div className="mb-10">
              <div className="mb-3 flex items-center justify-between text-sm font-medium">
                <span className="text-primary">
                  Question {step + 1} of {questions.length}
                </span>
                <span className="text-muted-foreground">
                  {Math.round(progress)}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h2
              id={id ?? "quiz-heading"}
              className="text-balance text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl"
            >
              {currentQuestion.prompt}
            </h2>

            {/* Options */}
            <fieldset className="mt-10">
              <legend className="sr-only">{currentQuestion.prompt}</legend>
              <div className="flex flex-col gap-4">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedId === option.id
                  return (
                    <label
                      key={option.id}
                      className={`group relative flex w-full cursor-pointer items-center gap-4 rounded-xl border px-5 py-5 text-left text-base font-medium shadow-sm transition-all duration-200 ease-out sm:px-6 sm:py-6 sm:text-lg ${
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
                      {/* Visual indicator */}
                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          isSelected
                            ? "border-primary-foreground bg-primary-foreground/20"
                            : "border-border group-hover:border-primary"
                        }`}
                      >
                        {isSelected && (
                          <Check
                            className="h-4 w-4 text-primary-foreground"
                            strokeWidth={3}
                          />
                        )}
                      </span>
                      <span className="text-pretty leading-snug">
                        {option.label}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            {/* Navigation */}
            <div className="mt-10 flex items-center justify-between gap-4">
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 ease-out hover:scale-[1.04] hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 focus:ring-offset-background active:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 disabled:hover:shadow-sm"
              >
                {isLastStep ? "See my result" : "Next"}
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

function Result({ onReset }: { onReset: () => void }) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
        <Check className="h-7 w-7 text-primary" strokeWidth={2.5} />
      </div>
      <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        You&apos;re a Classic Avoider.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        Your brain treats long lists like a smoke alarm, loud, paralyzing, and
        easier to ignore. Rudder will quietly hand you one thing at a time, no
        list in sight.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-8 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
      >
        <RotateCcw className="h-4 w-4" />
        Take it again
      </button>
    </div>
  )
}
