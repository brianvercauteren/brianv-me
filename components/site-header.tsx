"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { ContactMenu } from "@/components/contact-menu"
import { Seal } from "@/components/seal"
import { site } from "@/lib/site"

// Frosted surface for the header bar, so content scrolling
// under the fixed header blurs instead of showing through.
const frostedClassName =
  "bg-background/70 shadow-rest backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"

const navItemClassName =
  "rounded-full px-4 py-2 text-sm font-medium text-foreground bv-item"

// Off the homepage there's no hero CTA, so Contact becomes the page's primary action.
// On the homepage it stays quiet: "Get in touch" is the primary there (BRI-112).
const navPrimaryClassName =
  "rounded-full px-4 py-2 text-sm font-medium bg-primary text-primary-foreground transition-colors hover:bg-primary-hover"

export function SiteHeader() {
  const isHome = usePathname() === "/"

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 hidden border-b border-border min-[1100px]:block ${frostedClassName}`}
    >
      <div className="mx-auto flex h-16 max-w-[80rem] items-center justify-between px-(--gutter)">
        <Link
          href="/"
          aria-label="Brian Vercauteren, home"
          className="flex items-center gap-3 rounded-full"
        >
          <Seal size={40} decorative />
          <span className="font-heading text-body text-foreground">Brian Vercauteren</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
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
