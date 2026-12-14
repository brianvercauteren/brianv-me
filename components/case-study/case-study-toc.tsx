"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUp } from "lucide-react"
import { getCurrentSectionId } from "@/lib/current-section"
import { getReadingProgress, writeReadingProgress } from "@/lib/reading-progress"
import { cn } from "@/lib/utils"

type CaseStudyTocProps = {
  items: { id: string; label: string }[]
}

export function CaseStudyToc({ items }: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const ids = items.map((item) => item.id)
      setActiveId(getCurrentSectionId(ids))

      const nav = navRef.current
      const progressBar = progressRef.current
      if (!nav || !progressBar) return
      // The sticky top resolves --header-clearance.
      const tocTop = parseFloat(getComputedStyle(nav).top) || 0
      writeReadingProgress(progressBar, getReadingProgress(ids, tocTop, tocTop))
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
  }, [items])

  return (
    <nav ref={navRef} aria-label="On this page" className="sticky top-(--header-clearance) flex flex-col gap-4">
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-(--progress-bar-height) w-full origin-left bg-progress data-[jump]:transition-transform data-[jump]:duration-(--duration-600) data-[jump]:ease-(--easing-out) motion-reduce:transition-none"
        style={{ transform: "scaleX(0)" }}
      />
      <p className="bv-eyebrow text-muted-foreground">On this page</p>
      <ol className="-mx-3 flex flex-col gap-1">
        {items.map((item, index) => {
          const isActive = item.id === activeId
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "bv-item flex gap-3 rounded-md px-3 py-1.5 text-small hover:text-foreground",
                  isActive ? "text-foreground" : "text-foreground-soft",
                )}
              >
                <span className="w-4 shrink-0 text-muted-foreground tabular-nums">{index + 1}</span>
                {item.label}
              </a>
            </li>
          )
        })}
      </ol>
      <a
        href="#top"
        className="inline-flex items-center gap-2 text-small text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowUp className="bv-nudge bv-nudge-up size-4" aria-hidden="true" />
        Back to top
      </a>
    </nav>
  )
}
