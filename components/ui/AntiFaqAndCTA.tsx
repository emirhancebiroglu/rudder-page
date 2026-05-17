"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import { WaitlistForm } from "@/components/ui/WaitlistForm"

const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "Will this sync with my Google Calendar or Notion?",
    answer:
      "No. Traditional integrations just copy your guilt from one app to another. Rudder is intentionally isolated. It's a walled garden for your present focus.",
  },
  {
    id: "faq-2",
    question: "What if a critically important task goes to the Graveyard?",
    answer:
      "If you've ignored a task for 7 days, staring at it won't help. The Graveyard forces a reset. It removes the task from your line of sight to eliminate shame. You can always revive it later.",
  },
  {
    id: "faq-3",
    question: "Are there daily streaks or badges to keep me motivated?",
    answer:
      "Never. For ADHD brains, breaking a 30-day streak is devastating and leads to abandoning the app entirely. We use 7-day rolling momentum. One bad day won't ruin your progress.",
  },
  {
    id: "faq-4",
    question: "Can my therapist read my private tasks?",
    answer:
      "Absolutely not. The Coach Add-on only shares anonymized behavioral trends (e.g., 'Ignored 4 tasks on Tuesday', 'Momentum at 60%'). The actual content of your tasks remains strictly private.",
  },
]

interface FaqItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

function FaqItem({ question, answer, isOpen, onToggle }: FaqItemProps) {
  return (
    <div className="border-b border-gray-200">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4845A]/40"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-bold text-[#2D2A26] md:text-xl pr-8">{question}</span>
        <span className="shrink-0 text-[#D4845A] transition-transform duration-300">
          {isOpen ? (
            <Minus className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Plus className="h-5 w-5" aria-hidden="true" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-base leading-relaxed text-[#2D2A26]/70">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function AntiFaqAndCTA() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      {/* Anti-FAQ Section */}
      <section className="bg-[#FFF8F0] px-6 py-20 sm:py-28 md:py-36">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-[#2D2A26] sm:text-4xl md:text-5xl">
            The Anti-FAQ.
          </h2>

          <div className="border-t border-gray-200">
            {FAQ_ITEMS.map((item, index) => (
              <FaqItem
                key={item.id}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA + Footer Section */}
      <section className="bg-[#2D2A26] px-6 py-20 sm:py-28 md:py-36 pb-20 sm:pb-32 pb-safe">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Ready to stop staring at the same task for the third day in a row?
          </h2>
          <p className="mb-10 text-base text-gray-300 sm:text-lg">
            Join the waitlist. Get early access. Pay $0 for the core app, forever.
          </p>
          <div className="mx-auto max-w-md">
            <WaitlistForm variant="dark" />
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start justify-between gap-10 text-sm">
            <div className="flex flex-col">
              <span className="text-[#D4845A] font-bold text-lg">Rudder</span>
              <span className="text-gray-400 mt-1">Built for people with ADHD.</span>
            </div>
            <div className="flex gap-12 md:gap-20">
              <div className="flex flex-col">
                <span className="text-white font-medium mb-3 block">Social</span>
                <div className="flex flex-col gap-3 text-gray-400">
                  <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">X (Twitter)</a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">TikTok</a>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-medium mb-3 block">Legal</span>
                <div className="flex flex-col gap-3 text-gray-400">
                  <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                  <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-gray-500">
            <span>© 2026 Rudder. All rights reserved.</span>
            <span className="text-gray-600">Crafted with focus.</span>
          </div>
        </div>
      </section>
    </>
  )
}
