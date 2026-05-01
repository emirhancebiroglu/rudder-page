import { Check, X, Sparkles, ListChecks } from "lucide-react"
import { Reveal } from "./reveal"

type Feature = {
  title: string
  description: string
  visual: React.ReactNode
}

function SingleTaskVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm animate-float">
      {/* Soft ambient shadow */}
      <div
        aria-hidden
        className="absolute inset-x-6 -bottom-4 h-10 rounded-full bg-foreground/5 blur-2xl"
      />
      {/* Phone-ish card */}
      <div className="relative rounded-[2rem] border border-border bg-white p-5 shadow-[0_20px_50px_-20px_rgba(45,42,38,0.18)]">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Right now
          </span>
          <span className="h-2 w-2 rounded-full bg-[#D4845A]" />
        </div>

        {/* Stacked task card with gentle swipe offset */}
        <div className="relative h-44">
          <div className="absolute inset-x-3 top-2 h-full rounded-2xl border border-border bg-secondary/60" />
          <div className="absolute inset-x-1 top-1 h-full rounded-2xl border border-border bg-white" />
          <div className="absolute inset-0 translate-x-3 rotate-[1.5deg] rounded-2xl border border-border bg-white p-5 shadow-sm">
            <p className="text-sm font-medium leading-relaxed text-foreground text-pretty">
              Reply to Sam about the venue.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">2 min</p>
          </div>
        </div>

        {/* Swipe actions */}
        <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <X className="h-3.5 w-3.5" aria-hidden />
            Skip
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#D4845A]">
            <Check className="h-3.5 w-3.5" aria-hidden />
            Done
          </span>
        </div>
      </div>
    </div>
  )
}

function GraveyardVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm animate-float-slow">
      <div
        aria-hidden
        className="absolute inset-x-6 -bottom-4 h-10 rounded-full bg-foreground/5 blur-2xl"
      />
      <div className="relative space-y-3 rounded-2xl border border-border bg-white p-6 shadow-[0_20px_50px_-20px_rgba(45,42,38,0.15)]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Fading out
          </span>
          <span className="text-xs text-muted-foreground">7 days</span>
        </div>

        {/* Three stacked task rows with progressive fade */}
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-sm text-foreground">Organize bookmarks folder</p>
          <p className="mt-1 text-xs text-muted-foreground">Day 1</p>
        </div>
        <div className="rounded-xl border border-border/70 bg-white/80 px-4 py-3 opacity-60">
          <p className="text-sm text-foreground">Read that AI longread</p>
          <p className="mt-1 text-xs text-muted-foreground">Day 4</p>
        </div>
        <div className="rounded-xl border border-dashed border-border/60 bg-secondary/40 px-4 py-3 opacity-40">
          <p className="text-sm text-foreground line-through decoration-muted-foreground/40">
            Pick a font for the side project
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Day 7 — Graveyard</p>
        </div>
      </div>
    </div>
  )
}

function BreakItDownVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm animate-float-slower">
      <div
        aria-hidden
        className="absolute inset-x-6 -bottom-4 h-10 rounded-full bg-foreground/5 blur-2xl"
      />
      <div className="relative rounded-2xl border border-border bg-white p-6 shadow-[0_20px_50px_-20px_rgba(45,42,38,0.15)]">
        <p className="text-sm font-medium text-foreground text-pretty">
          Write Q3 project proposal
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Stuck for 2h 14m</p>

        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4845A]/30 bg-[#D4845A]/10 px-3.5 py-1.5 text-xs font-medium text-[#D4845A]"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          Break it down
        </button>

        <ul className="mt-5 space-y-2.5">
          {[
            "Open last quarter's doc",
            "Copy the headings into a new file",
            "Write one sentence under the first heading",
          ].map((step, i) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-lg border border-border bg-secondary/40 px-3 py-2.5"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-white text-[10px] font-medium text-muted-foreground">
                {i + 1}
              </span>
              <span className="text-sm leading-relaxed text-foreground">
                {step}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
          <ListChecks className="h-3.5 w-3.5" aria-hidden />
          <span>2-minute micro-steps</span>
        </div>
      </div>
    </div>
  )
}

const features: Feature[] = [
  {
    title: "One thing at a time.",
    description:
      "No overwhelming lists. No priorities to sort. Rudder shows you exactly one task. Swipe right to complete, swipe left to skip.",
    visual: <SingleTaskVisual />,
  },
  {
    title: "Tasks that clean themselves.",
    description:
      "Tasks you ignore for 7 days automatically fade into the Graveyard. No infinite lists. No mounting shame. Just a fresh slate.",
    visual: <GraveyardVisual />,
  },
  {
    title: "AI that notices when you're stuck.",
    description:
      "Been staring at a task for 2 hours? Rudder's AI gently steps in to break it down into 2-minute micro-steps or reframe it for your brain.",
    visual: <BreakItDownVisual />,
  },
]

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative px-6 py-24 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2
            id="features-heading"
            className="mx-auto max-w-2xl text-center text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl md:text-5xl"
          >
            How Rudder fights back.
          </h2>
        </Reveal>

        <div className="mt-20 flex flex-col gap-24 md:gap-32">
          {features.map((feature, i) => {
            const isReversed = i % 2 === 1
            return (
              <Reveal key={feature.title} as="article" delay={80}>
                <div
                  className={`grid items-center gap-12 md:grid-cols-2 md:gap-16 ${
                    isReversed ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="max-w-md">
                    <h3 className="text-xl font-bold tracking-tight text-foreground text-balance sm:text-2xl">
                      {feature.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
                      {feature.description}
                    </p>
                  </div>
                  <div>{feature.visual}</div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
