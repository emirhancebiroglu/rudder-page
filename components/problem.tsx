import { ListX, Palette, Frown } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Reveal } from "./reveal"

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

export function Problem() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="relative w-full bg-background"
    >
      {/* Soft sage tint divider — subtle section separation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#8BAB8D]/10"
      />

      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28 lg:py-32">
        <Reveal>
          <h2
            id="problem-heading"
            className="text-balance text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            Sound familiar?
          </h2>
        </Reveal>

        <ul
          role="list"
          className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3 md:gap-8 lg:gap-12"
        >
          {cards.map(({ icon: Icon, text }, i) => (
            <Reveal
              key={text}
              as="li"
              delay={150 + i * 180}
              className="list-none"
            >
              <article className="flex h-full flex-col items-center justify-start gap-5 rounded-xl border border-border/70 bg-card px-8 py-10 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:shadow-foreground/5 sm:px-10 sm:py-12">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center"
                >
                  <Icon
                    className="h-7 w-7"
                    style={{ color: "#D4845A" }}
                    strokeWidth={1.75}
                  />
                </span>
                <p className="text-pretty text-base font-medium leading-relaxed text-foreground sm:text-lg">
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
