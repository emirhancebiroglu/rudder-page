"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  /** Delay in ms before the element fades in (used for staggering). */
  delay?: number
  /** Optional class names to merge onto the wrapper. */
  className?: string
  /** Render as a different element (default: div). */
  as?: "div" | "section" | "article" | "li" | "span"
  /** How much of the element must be visible before triggering (0-1). */
  threshold?: number
}

/**
 * Lightweight scroll-triggered fade-in-up wrapper.
 * Uses IntersectionObserver + a CSS class swap — no framer-motion bundle cost,
 * and naturally respects prefers-reduced-motion via globals.css.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  threshold = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
 
   const setRef = useCallback((node: HTMLElement | null) => {
     ref.current = node
   }, [])

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // If IntersectionObserver isn't available, just show.
    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setVisible(true), 0)
      return () => clearTimeout(timer)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties

  return (
    <Tag
      ref={setRef}
      style={style}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}
