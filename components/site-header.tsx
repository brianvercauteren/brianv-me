"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { ContactMenu } from "@/components/contact-menu"
import { Seal } from "@/components/seal"
import { site } from "@/lib/site"

// Frosted surface shared by the seal and the nav pill, so content scrolling
// under the fixed header blurs instead of showing through.
const frostedClassName =
  "bg-background/70 shadow-rest backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"

const navItemClassName =
  "rounded-full px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"

// Off the homepage there's no hero CTA, so Contact becomes the page's primary action.
// On the homepage it stays quiet: "Get in touch" is the primary there (BRI-112).
const navPrimaryClassName =
  "rounded-full px-4 py-2 text-sm font-medium bg-primary text-primary-foreground transition-colors hover:bg-primary-hover"

export function SiteHeader() {
  const isHome = usePathname() === "/"

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 hidden min-[1100px]:block">
      <div className="mx-auto flex max-w-[80rem] items-center justify-between px-(--gutter)">
        <Link
          href="/"
          aria-label="Brian Vercauteren, home"
          className="pointer-events-auto relative rounded-full"
        >
          {/* The disk sits exactly inside the seal's outer ring
              (r 56 of a 120 viewBox, so inset 4/120). */}
          <span aria-hidden className={`absolute inset-[3.333%] rounded-full ${frostedClassName}`} />
          <Seal size={52} decorative className="relative" />
        </Link>
        <nav
          aria-label="Main"
          className={`pointer-events-auto flex items-center gap-1 rounded-full border border-border p-1 ${frostedClassName}`}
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
          <ContactMenu align="end" fixed>
            <button type="button" className={isHome ? navItemClassName : navPrimaryClassName}>
              Contact
            </button>
          </ContactMenu>
        </nav>
      </div>
    </header>
  )
}
