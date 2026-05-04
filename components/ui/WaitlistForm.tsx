"use client"

import type React from "react"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { WaitlistSuccessModal } from "@/components/waitlist-success-modal"
import { supabase } from "@/lib/supabase"

interface WaitlistFormProps {
  variant?: "light" | "dark"
  onSuccess?: () => void
}

export function WaitlistForm({ variant = "light", onSuccess }: WaitlistFormProps) {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email || isSubmitting) return
    setIsSubmitting(true)
    setError(null)

    const { error: supabaseError } = await supabase.from("waitlist").insert([{ email }])

    if (supabaseError) {
      if (supabaseError.code === "23505") {
        setError("You're already on the list!")
      } else {
        setError("Something went wrong. Please try again.")
      }
      setIsSubmitting(false)
      return
    }

    setIsSubmitting(false)
    setEmail("")
    setIsSuccessModalOpen(true)
    onSuccess?.()
  }

  const inputClass =
    variant === "dark"
      ? "h-[52px] w-full rounded-full border border-white/20 bg-white/10 py-3 px-6 text-base text-white placeholder:text-white/50 focus:border-[#D4845A] focus:outline-none focus:ring-2 focus:ring-[#D4845A]/30 transition-colors md:w-auto"
      : "h-[52px] w-full rounded-full border border-border bg-card py-3 px-6 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors md:w-auto"

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col items-center gap-3 md:flex-row"
        aria-label="Join the waitlist"
      >
        <label htmlFor="waitlist-email-input" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email-input"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={inputClass}
        />
        {error && (
          <p className={variant === "dark" ? "text-sm text-red-400 mt-2" : "text-sm text-red-500 mt-2"}>
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="inline-flex h-[52px] w-full min-w-[160px] items-center justify-center gap-2 rounded-full bg-[#D4845A] px-6 text-base font-medium text-white shadow-sm transition-all duration-300 ease-out hover:scale-[1.05] hover:bg-[#D4845A]/95 hover:shadow-lg hover:shadow-[#D4845A]/30 focus:outline-none focus:ring-2 focus:ring-[#D4845A]/40 focus:ring-offset-2 active:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:scale-100 md:w-auto"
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

      <WaitlistSuccessModal
        open={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </>
  )
}
