"use client"

import * as React from "react"

const WIDE_QUERY = "(min-width: 1100px)"

/**
 * A column that stays in view beside a taller neighbour, even when the column
 * itself is taller than the window. Scrolling down, it moves with the page
 * until its bottom edge reaches the bottom of the window, then holds there.
 * Scrolling up, it moves with the page until its top edge reaches the top of
 * the window, then holds there. A column shorter than the window simply
 * sticks to the top. Below 1100px it is not sticky at all.
 */
export function StickyColumn({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const column = ref.current
    if (!column) return

    const wide = window.matchMedia(WIDE_QUERY)
    let lastScrollY = window.scrollY
    let top = 0

    const update = () => {
      const scrollY = window.scrollY
      const delta = scrollY - lastScrollY
      lastScrollY = scrollY

      if (!wide.matches) {
        top = 0
        column.style.top = ""
        return
      }

      // The lowest allowed value puts the column's bottom edge on the window's bottom edge.
      const lowest = Math.min(0, window.innerHeight - column.offsetHeight)
      top = Math.max(lowest, Math.min(0, top - delta))
      column.style.top = `${top}px`
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    wide.addEventListener("change", update)
    const observer = new ResizeObserver(update)
    observer.observe(column)

    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      wide.removeEventListener("change", update)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={ref} className="min-[1100px]:sticky min-[1100px]:top-0 min-[1100px]:self-start">
      {children}
    </div>
  )
}
