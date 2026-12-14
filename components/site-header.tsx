"use client"

import type * as React from "react"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { ContactMenu } from "@/components/contact-menu"
import { useMobileMenu } from "@/components/mobile-menu"
import { Seal } from "@/components/seal"
import { WorkMenu } from "@/components/work-menu"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const DESKTOP_QUERY = "(min-width: 1100px)"

// Frosted surface for the header bar, so content scrolling
// under the fixed header blurs instead of showing through.
const frostedClassName =
  "bg-background/70 backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"

const navItemClassName =
  "rounded-full px-4 py-2 text-sm font-medium text-foreground bv-item"

// Contact is the solid primary action on every page, the homepage included.
const navPrimaryClassName =
  "rounded-full px-4 py-2 text-sm font-medium bg-primary text-primary-foreground transition-colors hover:bg-primary-hover"

function HomeLink({ name, className }: { name: string; className: string }) {
  return (
    <Link
      href="/"
      aria-label={`${name}, home`}
      className={cn("mr-auto flex min-h-11 items-center gap-3 rounded-full", className)}
    >
      <Seal size={40} decorative />
      <span className="font-heading text-body text-foreground">{name}</span>
    </Link>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const isAbout = pathname.startsWith("/about")
  const isWork = pathname.startsWith("/work/")
  const { open: isMenuOpen, openMenu, menuButtonRef } = useMobileMenu()
  const [isWorkOpen, setIsWorkOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const clearanceRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    let threshold = 0

    // Content starts at --header-clearance, so frost once it reaches the bar's bottom edge.
    // The clearance is a calc() below 1100px, so read it off a probe sized to it.
    const measure = () => {
      threshold = (clearanceRef.current?.offsetHeight ?? 0) - (headerRef.current?.offsetHeight ?? 0)
    }

    const update = () => {
      frame = 0
      setIsScrolled(window.scrollY > 0 && window.scrollY >= threshold)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const handleResize = () => {
      measure()
      schedule()
    }

    measure()
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", handleResize, { passive: true })

    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", handleResize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // Below 1100px, Contact opens the menu sheet's contact view instead of the popover.
  function handleContactClick(event: React.MouseEvent<HTMLButtonElement> & { preventBaseUIHandler?: () => void }) {
    if (window.matchMedia(DESKTOP_QUERY).matches) return
    event.preventBaseUIHandler?.()
    openMenu("contact")
  }

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color,box-shadow,backdrop-filter] duration-(--duration-180) ease-(--easing-standard) motion-reduce:transition-none",
        isScrolled
          ? cn("border-border", frostedClassName)
          : "border-transparent bg-transparent shadow-none backdrop-blur-none",
      )}
    >
      <div ref={clearanceRef} aria-hidden="true" className="invisible absolute top-0 h-(--header-clearance) w-0" />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[80rem] items-center gap-2 px-(--gutter) min-[1100px]:gap-1">
        {/* One link per width, so each accessible name matches its visible text. */}
        <HomeLink name="Brian V." className="min-[1100px]:hidden" />
        <HomeLink name="Brian Vercauteren" className="max-[1100px]:hidden" />
        <div className="flex items-center gap-1 max-[1100px]:hidden">
          <WorkMenu open={isWorkOpen} onOpenChange={setIsWorkOpen}>
            <button
              type="button"
              className={cn(navItemClassName, "inline-flex items-center gap-1", isWork && "bg-muted")}
            >
              Work
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 transition-transform duration-(--duration-180) ease-(--easing-standard) motion-reduce:transition-none",
                  isWorkOpen && "rotate-180",
                )}
              />
            </button>
          </WorkMenu>
          <Link
            href="/about"
            aria-current={isAbout ? "page" : undefined}
            className={cn(navItemClassName, isAbout && "bg-muted")}
          >
            About
          </Link>
          {site.resume && (
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(navItemClassName, "inline-flex items-center gap-1")}
            >
              Resume
              <ArrowUpRight aria-hidden="true" className="bv-nudge bv-nudge-up-right size-4" />
              <span className="sr-only">(opens in new tab)</span>
            </a>
          )}
        </div>
        <ContactMenu align="end" fixed>
          <button
            type="button"
            onClick={handleContactClick}
            className={cn("max-[1100px]:min-h-11 min-[1100px]:ml-4", navPrimaryClassName)}
          >
            Contact
          </button>
        </ContactMenu>
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-haspopup="dialog"
          onClick={() => openMenu()}
          className="inline-flex size-11 items-center justify-center rounded-full text-foreground bv-item min-[1100px]:hidden"
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </nav>
    </header>
  )
}
