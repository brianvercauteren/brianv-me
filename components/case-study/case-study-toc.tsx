"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

type CaseStudyTocProps = {
  items: { id: string; label: string }[]
}

const ACTIVATION_LINE = 0.4

export function CaseStudyToc({ items }: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * ACTIVATION_LINE
      let current: string | null = null
      for (const item of items) {
        const section = document.getElementById(item.id)
        if (section && section.getBoundingClientRect().top <= line) {
          current = item.id
        }
      }
      setActiveId(current)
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
    <nav aria-label="On this page" className="sticky top-(--header-clearance) flex flex-col gap-4">
      <p className="bv-eyebrow text-muted-foreground">On this page</p>
      <ol className="-mx-3 flex flex-col gap-1">
        {items.map((item) => {
          const isActive = item.id === activeId
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "block rounded-md px-3 py-1.5 text-small outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                  isActive ? "bg-muted text-foreground" : "text-foreground-soft",
                )}
              >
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
        <ArrowUp className="size-4" aria-hidden="true" />
        Back to top
      </a>
    </nav>
  )
}
