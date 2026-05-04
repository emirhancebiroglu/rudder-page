"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

const FROM_NOT_FOUND = "rudder:from-not-found"

/**
 * Forces a full reload in situations that leave the home page in a
 * broken state — framer-motion's `useScroll` listeners and our
 * IntersectionObserver-based `Reveal` components don't re-initialize, so
 * sections render with stale opacity/scale values and stay invisible:
 *
 * 1. Browser bfcache restore (`pageshow` with `event.persisted === true`).
 * 2. Browser back navigation from the 404 page — the not-found page sets
 *    a sessionStorage flag, and any later non-404 mount checks it.
 *
 * Also disables the browser's automatic scroll restoration, which
 * otherwise jumps to a stale scroll position before framer-motion has
 * measured the page and locks motion values at wrong calculations.
 */
export function BFCacheGuard() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === "undefined") return
    if (pathname !== "/") return

    const hadFlag = sessionStorage.getItem(FROM_NOT_FOUND) === "1"
    // eslint-disable-next-line no-console
    console.log("[BFCacheGuard] mount on /", { hadFlag })

    if (hadFlag) {
      sessionStorage.removeItem(FROM_NOT_FOUND)
      // eslint-disable-next-line no-console
      console.log("[BFCacheGuard] reloading /")
      window.location.reload()
    }
  }, [pathname])

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }
    const onPageShow = (event: PageTransitionEvent) => {
      // eslint-disable-next-line no-console
      console.log("[BFCacheGuard] pageshow", { persisted: event.persisted })
      if (event.persisted) {
        window.location.reload()
      }
    }
    window.addEventListener("pageshow", onPageShow)
    return () => window.removeEventListener("pageshow", onPageShow)
  }, [])

  return null
}
