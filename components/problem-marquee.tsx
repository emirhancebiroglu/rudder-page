import { Clock, Hourglass, Layers, Monitor, Phone } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Scenario = {
  icon: LucideIcon
  text: string
}

const scenarios: Scenario[] = [
  {
    icon: Clock,
    text: "Being completely paralyzed all day because you have a single 3 PM Zoom meeting.",
  },
  {
    icon: Layers,
    text: "Spending 4 hours building the 'perfect' Notion workspace, then never opening it again.",
  },
  {
    icon: Phone,
    text: "Needing 3 weeks of mental preparation to make a 2-minute phone call.",
  },
  {
    icon: Monitor,
    text: "Currently having 86 browser tabs open that you are 'definitely going to read later'.",
  },
  {
    icon: Hourglass,
    text: "Looking at the clock at 2:03 PM and deciding you have to wait until 3:00 PM to start working.",
  },
]

function ScenarioCard({ icon: Icon, text }: Scenario) {
  return (
    <article
      className="flex h-full w-[320px] flex-shrink-0 flex-col items-start gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md sm:w-[350px]"
      aria-label={text}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4845A]/25 bg-[#D4845A]/10"
      >
        <Icon
          className="h-5 w-5"
          style={{ color: "#D4845A" }}
          strokeWidth={1.75}
        />
      </span>

      <p className="text-pretty text-base font-medium leading-relaxed text-gray-300">
        {text}
      </p>
    </article>
  )
}

export function ProblemMarquee() {
  // Duplicate the list so translating the track by -50% loops seamlessly.
  const loop = [...scenarios, ...scenarios]

  return (
    <div
      role="region"
      aria-label="Common ADHD scenarios"
      className="group relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div
        className="flex w-max shrink-0 items-stretch gap-5 pr-5 animate-marquee group-hover:[animation-play-state:paused] sm:gap-6 sm:pr-6"
        // The duplicated halves must each be a flex child so their widths
        // match exactly — translating -50% lands on the original start.
      >
        <ul role="list" className="flex shrink-0 items-stretch gap-5 sm:gap-6">
          {loop.slice(0, scenarios.length).map((s, i) => (
            <li key={`a-${i}`} className="list-none">
              <ScenarioCard {...s} />
            </li>
          ))}
        </ul>
        <ul
          role="list"
          aria-hidden="true"
          className="flex shrink-0 items-stretch gap-5 sm:gap-6"
        >
          {loop.slice(scenarios.length).map((s, i) => (
            <li key={`b-${i}`} className="list-none">
              <ScenarioCard {...s} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
