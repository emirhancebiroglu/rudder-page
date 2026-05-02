import Link from "next/link"

export function Footer() {
  const links = [
    { label: "X (Twitter)", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ]

  return (
    <footer
      className="border-t border-border"
      style={{ backgroundColor: "#2D2A26" }}
    >
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        <div
          className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between"
          style={{ color: "#FFF8F099" }}
        >
          {/* Left: brand + tagline */}
          <div className="flex flex-col gap-1">
            <span
              className="text-base font-bold tracking-tight"
              style={{ color: "#D4845A" }}
            >
              Rudder
            </span>
            <p className="text-sm leading-relaxed">
              Built for people with ADHD.
            </p>
          </div>

          {/* Right: links */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#D4845A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
