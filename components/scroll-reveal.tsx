"use client"

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react"

type ScrollRevealProps = {
  as?: "div" | "dl" | "ul" | "li"
  className?: string
  style?: CSSProperties
  children: ReactNode
}

export function ScrollReveal({ as: Tag = "div", className, style, children }: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === "undefined") {
      node.dataset.inview = ""
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.dataset.inview = ""
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      delete node.dataset.inview
    }
  }, [])

  return (
    <Tag ref={ref as RefObject<HTMLDivElement & HTMLDListElement & HTMLUListElement & HTMLLIElement>} className={className} style={style}>
      {children}
    </Tag>
  )
}
