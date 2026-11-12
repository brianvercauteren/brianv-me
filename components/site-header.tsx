import Link from "next/link"

import { ContactMenu } from "@/components/contact-menu"
import { Seal } from "@/components/seal"
import { site } from "@/lib/site"

const navItemClassName =
  "rounded-full px-4 py-2 text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 hidden min-[1100px]:block">
      <div className="mx-auto flex max-w-[80rem] items-center justify-between px-(--gutter)">
        <Link
          href="/"
          aria-label="Brian Vercauteren, home"
          className="pointer-events-auto rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Seal size={52} decorative />
        </Link>
        <nav
          aria-label="Main"
          className="pointer-events-auto flex items-center gap-1 rounded-full border border-border bg-background/70 p-1 shadow-rest backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"
        >
          <Link href="/about" className={navItemClassName}>
            About
          </Link>
          {site.resume && (
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={navItemClassName}
            >
              Resume
              <span className="sr-only">(opens in new tab)</span>
            </a>
          )}
          <ContactMenu align="end">
            <button type="button" className={navItemClassName}>
              Contact
            </button>
          </ContactMenu>
        </nav>
      </div>
    </header>
  )
}
