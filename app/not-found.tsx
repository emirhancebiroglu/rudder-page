"use client"

import Link from "next/link"
import { useEffect } from "react"

export default function NotFound() {
  // Drop a flag so that when the user goes back to a real page via the
  // browser button, we can detect it and force a clean reload — back
  // navigation from a hard-loaded 404 leaves framer-motion's scroll
  // listeners in a stale state otherwise.
  useEffect(() => {
    sessionStorage.setItem("rudder:from-not-found", "1")
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8F0] px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4845A]">
        404
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#2D2A26] sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#2D2A26]/60 sm:text-lg">
        That page wandered off into the Graveyard. Let&apos;s get you back to
        something that exists.
      </p>
      <Link
        href="/"
        onClick={() => sessionStorage.removeItem("rudder:from-not-found")}
        className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-[#D4845A] px-6 text-sm font-semibold text-white shadow-md shadow-[#D4845A]/25 transition-colors hover:bg-[#c4734a] focus:outline-none focus:ring-2 focus:ring-[#D4845A]/40 focus:ring-offset-2"
      >
        Take me home
      </Link>
    </main>
  )
}
