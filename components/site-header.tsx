"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { ContactMenu } from "@/components/contact-menu"
import { Seal } from "@/components/seal"
import { WorkMenu } from "@/components/work-menu"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

// Frosted surface for the header bar, so content scrolling
// under the fixed header blurs instead of showing through.
const frostedClassName =
  "bg-background/70 backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"

const navItemClassName =
  "rounded-full px-4 py-2 text-sm font-medium text-foreground bv-item"

// Contact is the solid primary action on every page, the homepage included.
const navPrimaryClassName =
  "rounded-full px-4 py-2 text-sm font-medium bg-primary text-primary-foreground transition-colors hover:bg-primary-hover"

export function SiteHeader() {
  const pathname = usePathname()
    const isAbout = pathname.startsWith("/about")
  const isWork = pathname.startsWith("/work/")
  const [isWorkOpen, setIsWorkOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let frame = 0
    let threshold = 0

    // Content starts at --header-clearance, so frost once it reaches the bar's bottom edge.
    const measure = () => {
      const rootStyle = getComputedStyle(document.documentElement)
      const rootFontSize = parseFloat(rootStyle.fontSize) || 16
      const clearance = rootStyle.getPropertyValue("--header-clearance").trim()
      const clearancePx = clearance.endsWith("rem")
        ? parseFloat(clearance) * rootFontSize
        : parseFloat(clearance) || 0
      threshold = clearancePx - (headerRef.current?.offsetHeight ?? 0)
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

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-40 hidden border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-(--duration-180) ease-(--easing-standard) motion-reduce:transition-none min-[1100px]:block",
        isScrolled
          ? cn("border-border", frostedClassName)
          : "border-transparent bg-transparent shadow-none backdrop-blur-none",
      )}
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
          <ContactMenu align="end" fixed>
            <button
              type="button"
              className={cn("ml-4", navPrimaryClassName)}
            >
              Contact
            </button>
          </ContactMenu>
        </nav>
      </div>
    </header>
  )
}
