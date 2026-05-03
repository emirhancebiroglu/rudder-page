"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { PartyPopper, X } from "lucide-react"

interface WaitlistSuccessModalProps {
  open: boolean
  onClose: () => void
  shareUrl?: string
  shareText?: string
}

export function WaitlistSuccessModal({
  open,
  onClose,
  shareUrl = "https://rudder.app",
  shareText = "I just joined the Rudder waitlist — the anti-productivity app for ADHD brains. One task at a time.",
}: WaitlistSuccessModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  // Lock body scroll, focus the modal, and listen for ESC to close.
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    // Move focus into the dialog for keyboard / screen-reader users.
    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  if (!open || !mounted) return null

  const tweetHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText,
  )}&url=${encodeURIComponent(shareUrl)}`

  return createPortal(
    <div
      aria-hidden={!open}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="animate-backdrop-in absolute inset-0 cursor-default bg-foreground/40 backdrop-blur-sm"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-success-title"
        aria-describedby="waitlist-success-desc"
        className="animate-modal-in relative w-full max-w-md rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-2xl shadow-foreground/10 sm:p-10"
      >
        {/* Subtle close affordance in the corner */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Icon */}
        <div className="flex justify-center">
          <div
            aria-hidden="true"
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10"
          >
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-md" />
            <PartyPopper className="relative h-8 w-8 text-primary" />
          </div>
        </div>

        {/* Headline */}
        <div className="mt-6 text-center">
          <h2
            id="waitlist-success-title"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            You&apos;re on the list!
          </h2>
          <p
            id="waitlist-success-desc"
            className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty"
          >
            We&apos;ll email you the moment Rudder is ready for your brain.
          </p>
        </div>

        {/* Divider */}
        <div className="mt-8 h-px w-full bg-border" />

        {/* Share CTA */}
        <div className="mt-6">
          <p className="text-center text-sm font-medium text-foreground">
            Help us skip the line by sharing:
          </p>

          <a
            href={tweetHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-foreground px-5 text-base font-medium text-background shadow-sm transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-foreground/20 focus:outline-none focus:ring-2 focus:ring-foreground/40 focus:ring-offset-2 focus:ring-offset-card active:scale-[1.01]"
          >
            <XLogo className="h-4 w-4" />
            <span>Share on X</span>
          </a>
        </div>

        {/* Dismiss link */}
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus:outline-none focus:underline"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

/** X (Twitter) logo as inline SVG so we don't need an icon package update. */
function XLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.84l-5.36-6.99L4.16 22H.9l8.02-9.17L.9 2h7.02l4.84 6.4L18.244 2Zm-1.2 18h1.86L7.04 4H5.06l11.984 16Z" />
    </svg>
  )
}
