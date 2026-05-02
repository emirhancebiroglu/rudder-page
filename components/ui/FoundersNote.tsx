"use client"

import { motion } from "framer-motion"

const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number]

export function FoundersNote() {
  return (
    <section
      id="founders-note"
      aria-labelledby="founders-note-heading"
      className="relative w-full overflow-hidden"
    >
      {/* Soft sage glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        
      />

      <div className="relative mx-auto max-w-2xl px-6 py-32 sm:py-40">
        {/* Headline */}
        <motion.h2
          id="founders-note-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#2D2A26]"
          style={{ fontFeatureSettings: '"ss01", "ss02"' }}
        >
          A note from the builder.
        </motion.h2>

        {/* Body — serif personal letter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.1, duration: 0.6, ease: easeOut }}
          className="font-[family-name:var(--font-fraunces)] mt-10 space-y-6 text-lg sm:text-xl leading-[1.75] text-[#2D2A26]/85"
        >
          <p className="text-2xl sm:text-3xl italic text-[#2D2A26]">
            &ldquo;I&rsquo;ll do it later.&rdquo;
          </p>

          <p>
            How many times has that sentence killed your day? For years, I tried
            every productivity tool on the market. I built complex Notion
            systems, spent hours color-coding tasks, and set enough Pomodoro
            timers to last a lifetime.
          </p>

          <p>None of it stuck. My lists grew longer, and my shame grew deeper.</p>

          <p>
            That&rsquo;s why I started designing Rudder. I didn&rsquo;t want
            another place to store my failures; I wanted a system that
            understood my paralysis. A system that shows me just one thing,
            notices when I&rsquo;m stuck, and forgives me when I fail.
          </p>

          <p className="rounded-2xl border border-[#8BAB8D]/30 bg-white/40 px-6 py-5 backdrop-blur-sm">
            <span className="font-semibold text-[#2D2A26]">
              Full transparency:
            </span>{" "}
            Rudder isn&rsquo;t on the App Store yet. I&rsquo;m currently in the
            validation phase, refining the core AI engine and ensuring the
            experience is as seamless as your brain deserves.
          </p>

          <p>
            If this resonates with you, join the waitlist. You&rsquo;re not
            just signing up for an app; you&rsquo;re helping me decide if this
            is a tool the world actually needs. Let&rsquo;s build something
            that finally works for us.
          </p>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.25, duration: 0.6, ease: easeOut }}
          className="mt-12 flex flex-col items-start"
        >
          <span
            className="font-[family-name:var(--font-caveat)] text-4xl sm:text-5xl text-[#2D2A26] leading-none"
          >
            — Emirhan, Builder of Rudder
          </span>
        </motion.div>
      </div>
    </section>
  )
}
