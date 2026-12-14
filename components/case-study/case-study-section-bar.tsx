"use client"

import * as React from "react"
import { ArrowUp, ChevronDown } from "lucide-react"
import { getCurrentSectionId } from "@/lib/current-section"
import { cn } from "@/lib/utils"

type CaseStudySectionBarProps = {
  items: { id: string; label: string }[]
  /** The Next case study card: the bar fades out once it reaches the bar. */
  endId?: string
}

// Frosted like the scrolled site header, so content scrolling under the bar blurs.
const frostedClassName =
  "bg-background/70 backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none"

// Fades use the sheet's timing; under reduced motion, its shorter duration and no movement.
const fadeClassName =
  "transition-[opacity,translate,visibility] duration-(--duration-240) ease-(--easing-standard) motion-reduce:duration-(--duration-180)!"

const rowClassName =
  "bv-item flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-3 text-left text-base text-foreground"

// The section bar sits below the header on case studies under 1100px. It shows while the reader is in the
// deep dive: from the first section reaching it to the Next case study card reaching it.
export function CaseStudySectionBar({ items, endId }: CaseStudySectionBarProps) {
  const [visible, setVisible] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const navRef = React.useRef<HTMLElement>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const progressRef = React.useRef<HTMLDivElement>(null)
  const panelId = React.useId()

  React.useEffect(() => {
    let frame = 0
    const ids = items.map((item) => item.id)

    const update = () => {
      frame = 0
      setActiveId(getCurrentSectionId(ids))

      const nav = navRef.current
      const first = ids[0] ? document.getElementById(ids[0]) : null
      if (!nav || !first) return
      // The fixed top resolves --section-bar-top, so this follows the header when BRI-116 moves it.
      const barTop = parseFloat(getComputedStyle(nav).top) || 0
      const barBottom = barTop + nav.offsetHeight
      // Show once the first section reaches the spot a jump to it lands on, below the bar, so picking
      // Part 1 from the panel doesn't hide the bar.
      const landing = barBottom + (parseFloat(getComputedStyle(first).scrollMarginTop) || 0)
      const firstTop = first.getBoundingClientRect().top
      const started = firstTop <= landing + 1

      // Reading progress: 0 when the bar first shows, 1 when the last section's bottom reaches the bar's
      // bottom edge. Written straight to the element so scrolling doesn't re-render.
      const lastId = ids[ids.length - 1]
      const last = lastId ? document.getElementById(lastId) : null
      const progressBar = progressRef.current
      if (progressBar && last) {
        const scrolled = landing - firstTop
        const total = scrolled + last.getBoundingClientRect().bottom - barBottom
        const progress = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : scrolled > 0 ? 1 : 0
        progressBar.style.transform = `scaleX(${progress})`
      }

      const end = endId ? document.getElementById(endId) : null
      const ended = end ? end.getBoundingClientRect().top <= barBottom : false
      setVisible(started && !ended)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule, { passive: true })

    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [items, endId])

  // While the bar shows, anchor jumps and focus clear the header plus the bar (globals.css).
  React.useEffect(() => {
    const root = document.documentElement
    if (visible) root.setAttribute("data-section-bar", "")
    else root.removeAttribute("data-section-bar")
    return () => root.removeAttribute("data-section-bar")
  }, [visible])

  // A hidden bar can't keep an open panel.
  if (!visible && open) setOpen(false)

  const close = React.useCallback(() => {
    setOpen(false)
    buttonRef.current?.focus({ preventScroll: true })
  }, [])

  // Escape or a tap outside closes the panel and returns focus to the button.
  React.useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        close()
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && navRef.current?.contains(event.target)) return
      close()
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("pointerdown", handlePointerDown)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("pointerdown", handlePointerDown)
    }
  }, [open, close])

  // Close, scroll to the target and move focus to its heading, so reading and Tab continue from there.
  function handleLinkClick(event: React.MouseEvent<HTMLAnchorElement>, targetId: string, headingId: string) {
    event.preventDefault()
    setOpen(false)
    const target = document.getElementById(targetId)
    if (!target) return
    target.scrollIntoView()
    document.getElementById(headingId)?.focus({ preventScroll: true })
    window.history.replaceState(window.history.state, "", `#${targetId}`)
  }

  const currentIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  )
  const current = items[currentIndex]
  if (!current) return null
  const position = `${currentIndex + 1} of ${items.length}`

  // Fixed, not sticky: Chrome scrolls a focused sticky element out from under scroll-padding-top, which
  // would scroll the page back up when Tab reaches the bar. A fixed bar, like the header, stays put.
  return (
    <nav
      ref={navRef}
      aria-label="Case study sections"
      inert={!visible}
      className={cn(
        "fixed inset-x-0 top-(--section-bar-top) z-30 h-(--section-bar-height) border-b border-border min-[1100px]:hidden",
        frostedClassName,
        fadeClassName,
        visible ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-(--progress-bar-height) origin-left bg-highlight"
      />
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Part ${position}: ${current.label}`}
        onClick={() => setOpen((previous) => !previous)}
        className="flex size-full items-center gap-3 px-(--gutter) text-left text-foreground"
      >
        <span className="bv-eyebrow shrink-0 text-muted-foreground tabular-nums">{position}</span>
        <span className="min-w-0 flex-1 truncate text-base">{current.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 transition-transform duration-(--duration-180) ease-(--easing-standard) motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        id={panelId}
        className={cn(
          "absolute inset-x-0 top-full max-h-[calc(100dvh_-_var(--section-bar-top)_-_var(--section-bar-height))] overflow-y-auto overscroll-contain border-b border-border bg-popover px-[calc(var(--gutter)_-_var(--spacing)*3)] py-3 text-popover-foreground shadow-raised",
          fadeClassName,
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0 motion-reduce:translate-y-0",
        )}
      >
        <ol className="flex flex-col gap-1">
          {items.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === current.id ? "location" : undefined}
                onClick={(event) => handleLinkClick(event, item.id, `${item.id}-heading`)}
                className={rowClassName}
              >
                <span className="w-4 shrink-0 text-muted-foreground tabular-nums">{index + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
        <a
          href="#top"
          onClick={(event) => handleLinkClick(event, "top", "top-heading")}
          className={cn(rowClassName, "mt-1")}
        >
          <ArrowUp className="bv-nudge bv-nudge-up size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          Back to top
        </a>
      </div>
    </nav>
  )
}
