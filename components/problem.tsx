import { ListX, Palette, Frown, Brain, Sparkles } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Reveal } from "./reveal"

interface ProblemProps {
  onQuizOpen: () => void
}

type ProblemCard = {
  icon: LucideIcon
  text: string
}

const cards: ProblemCard[] = [
  {
    icon: ListX,
    text: "38 tasks in Todoist you'll never touch",
  },
  {
    icon: Palette,
    text: "7 minutes picking a project color in Notion",
  },
  {
    icon: Frown,
    text: "A to-do list that makes you feel worse, not better",
  },
]

export function Problem({ onQuizOpen }: ProblemProps) {
  return (
    <section
      aria-labelledby="problem-heading"
      className="relative z-10 w-full overflow-hidden rounded-t-[2.5rem] border-t border-white/10 bg-[#2D2A26] pb-24 pt-32 shadow-[0_-30px_60px_rgba(0,0,0,0.2)]"
    >
      {/* Subtle warm light bleed at the very top edge — sells the "glass edge" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Soft terracotta/sage ambient glows on the dark pane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#D4845A]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[24rem] w-[24rem] rounded-full bg-[#8BAB8D]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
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
            className="text-balance text-center text-3xl font-semibold tracking-tight text-[#FFF8F0] sm:text-4xl lg:text-[2.75rem]"
          >
            Sound familiar?
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-center text-base leading-relaxed text-[#FFF8F0]/60 sm:text-lg">
            {
              "Every productivity app was built for neurotypical brains. Then we wonder why nothing sticks."
            }
          </p>
        </Reveal>

        {/* Glassmorphism problem cards */}
        <ul
          role="list"
          className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
        >
          {cards.map(({ icon: Icon, text }, i) => (
            <Reveal
              key={text}
              as="li"
              delay={260 + i * 140}
              className="list-none"
            >
              <article className="group relative flex h-full flex-col items-start gap-5 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]">
                {/* Icon chip */}
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4845A]/25 bg-[#D4845A]/10 transition-colors duration-300 group-hover:border-[#D4845A]/40 group-hover:bg-[#D4845A]/15"
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: "#D4845A" }}
                    strokeWidth={1.75}
                  />
                </span>

                <p className="text-pretty text-base font-medium leading-relaxed text-[#FFF8F0]/90 sm:text-lg">
                  {text}
                </p>

                {/* Subtle inner highlight on the top edge of each card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />
              </article>
            </Reveal>
          ))}
        </ul>

        {/* Quiz Callout band */}
        <Reveal delay={680}>
          <div className="relative mx-auto mt-16 w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-white/10 px-6 py-7 backdrop-blur-md sm:px-8 sm:py-8">
            {/* Top edge highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
              <div className="flex flex-col gap-1.5 sm:max-w-md">
                <span className="inline-flex w-fit items-center gap-1.5 self-center text-xs font-semibold uppercase tracking-[0.18em] text-[#8BAB8D] sm:self-start">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  60-second quiz
                </span>
                <h3 className="text-pretty text-xl font-semibold tracking-tight text-[#FFF8F0] sm:text-2xl">
                  {"Struggling with these? "}
                  <span style={{ color: "#D4845A" }}>Find out why.</span>
                </h3>
                <p className="text-sm leading-relaxed text-[#FFF8F0]/60">
                  {
                    "It's not laziness — it's just how your brain is wired. Get a quick read on yours."
                  }
                </p>
              </div>

              <button
                type="button"
                onClick={onQuizOpen}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D4845A]/20 transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-xl hover:shadow-[#D4845A]/30 focus:outline-none focus:ring-2 focus:ring-[#D4845A]/60 focus:ring-offset-2 focus:ring-offset-[#2D2A26] active:scale-[1.01]"
                style={{ backgroundColor: "#D4845A" }}
              >
                <Brain className="h-4 w-4" aria-hidden="true" />
                Take the 1-Min ADHD Brain Quiz
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
