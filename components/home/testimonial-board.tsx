"use client"

import { useLayoutEffect, useRef } from "react"
import { HandGrab } from "lucide-react"
import { cn } from "@/lib/utils"
import { testimonials, type NoteColor, type NoteSize } from "@/lib/testimonials"

const noteColorClass: Record<NoteColor, string> = {
  sun: "bg-note-sun",
  leaf: "bg-note-leaf",
  sky: "bg-note-sky",
  rose: "bg-note-rose",
  plum: "bg-note-plum",
  clay: "bg-note-clay",
}

const noteSizeClass: Record<NoteSize, string> = {
  lg: "min-[1100px]:size-(--note-lg)",
  md: "min-[1100px]:size-(--note-md)",
  sm: "min-[1100px]:size-(--note-sm)",
}

// Desktop board placement, in data order. Row 1 reads Kira, Jia, Seth; row 2 reads Elena, John, Dewey.
// Each note sits in a 3-column grid cell, shifted along and down it so the rows stay loose.
const boardPlacementClass = [
  "min-[1100px]:order-1 min-[1100px]:justify-self-start min-[1100px]:mt-2",
  "min-[1100px]:order-3 min-[1100px]:justify-self-end min-[1100px]:mt-6",
  "min-[1100px]:order-2 min-[1100px]:justify-self-center min-[1100px]:mt-14",
  "min-[1100px]:order-6 min-[1100px]:justify-self-center min-[1100px]:mt-2",
  "min-[1100px]:order-4 min-[1100px]:justify-self-end min-[1100px]:mt-0",
  "min-[1100px]:order-5 min-[1100px]:justify-self-center min-[1100px]:mt-12",
]

// data-state on each note, set only after hydration:
// hidden  → waiting at the nearest canvas edge, invisible
// carry   → a cursor drags it to its spot, scaled up and raised
// drop    → lands with a spring; the cursor drifts off and fades
// settled → at rest instantly, no cursor (sequence cut short)
type NoteState = "hidden" | "carry" | "drop" | "settled"

const VIEWPORT_MARGIN = "0px 0px -10% 0px"
// Fine-grained thresholds so the observer reports as the board scrolls in and --board-trigger can be checked against both ratios.
const TRIGGER_STEPS = Array.from({ length: 101 }, (_, step) => step / 100)

function toMs(value: string) {
  const match = value.trim().match(/^(-?[\d.]+)(ms|s)/)
  if (!match) return 0
  return Number(match[1]) * (match[2] === "s" ? 1000 : 1)
}

export function TestimonialBoard() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const noteRefs = useRef<(HTMLLIElement | null)[]>([])

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const notes = noteRefs.current.filter((note): note is HTMLLIElement => note !== null)
    if (!canvas || notes.length === 0) return
    if (typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const tokens = getComputedStyle(canvas)
    const stagger = toMs(tokens.getPropertyValue("--board-stagger"))
    const carry = toMs(tokens.getPropertyValue("--board-carry"))
    const trigger = Number.parseFloat(tokens.getPropertyValue("--board-trigger")) || 0
    const isDesktop = window.matchMedia("(min-width: 1100px)").matches

    const setState = (note: HTMLLIElement, state: NoteState) => {
      note.dataset.state = state
    }

    // Park the note so its centre sits on the canvas edge nearest its resting spot.
    const placeAtNearestEdge = (note: HTMLLIElement, index: number) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const centerX = note.offsetLeft + note.offsetWidth / 2
      const centerY = note.offsetTop + note.offsetHeight / 2
      const edges = [
        { distance: centerX, x: -centerX, y: 0, tieBreak: index % 2 === 0 ? 0 : 1 },
        { distance: width - centerX, x: width - centerX, y: 0, tieBreak: index % 2 === 0 ? 1 : 0 },
        { distance: centerY, x: 0, y: -centerY, tieBreak: 2 },
        { distance: height - centerY, x: 0, y: height - centerY, tieBreak: 3 },
      ]
      edges.sort((a, b) => a.distance - b.distance || a.tieBreak - b.tieBreak)
      note.style.setProperty("--carry-x", `${edges[0].x}px`)
      note.style.setProperty("--carry-y", `${edges[0].y}px`)
    }

    const timers: number[] = []
    const scheduled = new Set<HTMLLIElement>()
    let lastStart = Number.NEGATIVE_INFINITY
    let dropped = 0
    let boardSeen = false
    let finished = false

    notes.forEach((note, index) => {
      placeAtNearestEdge(note, index)
      setState(note, "hidden")
    })

    const stopObserving = () => {
      boardObserver.disconnect()
      noteObserver.disconnect()
    }

    const startDrag = (note: HTMLLIElement) => {
      if (finished) return
      placeAtNearestEdge(note, notes.indexOf(note))
      void note.offsetWidth
      setState(note, "carry")
      timers.push(
        window.setTimeout(() => {
          setState(note, "drop")
          dropped += 1
          if (dropped === notes.length) {
            finished = true
            stopObserving()
          }
        }, carry),
      )
    }

    const schedule = (note: HTMLLIElement) => {
      if (finished || scheduled.has(note)) return
      scheduled.add(note)
      const now = performance.now()
      const startAt = Math.max(now, lastStart + stagger)
      lastStart = startAt
      timers.push(window.setTimeout(() => startDrag(note), startAt - now))
    }

    const settleAll = () => {
      finished = true
      timers.forEach((timer) => window.clearTimeout(timer))
      notes.forEach((note) => setState(note, "settled"))
      stopObserving()
    }

    // Enough of the board is in view, or, when it's taller than the viewport, it fills enough of the viewport.
    const reachedTrigger = (entry: IntersectionObserverEntry) => {
      const viewportHeight = entry.rootBounds?.height ?? window.innerHeight
      const viewportCoverage = viewportHeight > 0 ? entry.intersectionRect.height / viewportHeight : 0
      return entry.intersectionRatio >= trigger || viewportCoverage >= trigger
    }

    const boardObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (isDesktop && !reachedTrigger(entry)) return
          if (boardSeen) return
          boardSeen = true
          if (isDesktop) notes.forEach(schedule)
        } else if (boardSeen && !finished) {
          settleAll()
        }
      },
      { rootMargin: VIEWPORT_MARGIN, threshold: isDesktop ? TRIGGER_STEPS : 0 },
    )

    const noteObserver = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLLIElement)
          .sort((a, b) => notes.indexOf(a) - notes.indexOf(b))
          .forEach((note) => {
            noteObserver.unobserve(note)
            schedule(note)
          })
      },
      { rootMargin: VIEWPORT_MARGIN },
    )

    boardObserver.observe(canvas)
    if (!isDesktop) notes.forEach((note) => noteObserver.observe(note))

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      stopObserving()
      notes.forEach((note) => {
        delete note.dataset.state
        note.style.removeProperty("--carry-x")
        note.style.removeProperty("--carry-y")
      })
    }
  }, [])

  return (
    <div ref={canvasRef} className="relative isolate py-[calc(var(--section-gap)/2)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[calc(50%-50vw)] -z-10 w-screen bg-[radial-gradient(circle,var(--board-dot)_calc(var(--spacing)*0.375),transparent_0)] bg-size-[calc(var(--spacing)*5)_calc(var(--spacing)*5)] [mask-image:radial-gradient(ellipse_closest-side_at_center,black_var(--board-fade-start),transparent_100%)]"
      />
      <ul className="grid grid-cols-1 gap-6 py-12 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-3 min-[1100px]:items-start min-[1100px]:gap-x-8 min-[1100px]:gap-y-10 min-[1100px]:px-10 min-[1100px]:pt-16 min-[1100px]:pb-20">
        {testimonials.map((testimonial, index) => (
          <li
            key={testimonial.quote}
            ref={(node) => {
              noteRefs.current[index] = node
            }}
            className={cn(
              "group/note relative flex",
              "data-[state=hidden]:translate-x-(--carry-x) data-[state=hidden]:translate-y-(--carry-y) data-[state=hidden]:scale-(--board-carry-scale) data-[state=hidden]:opacity-0",
              "data-[state=carry]:z-10 data-[state=carry]:translate-x-0 data-[state=carry]:translate-y-0 data-[state=carry]:scale-(--board-carry-scale) data-[state=carry]:opacity-100 data-[state=carry]:[transition:translate_var(--board-carry),scale_var(--board-carry),opacity_var(--motion-lift)]",
              "data-[state=drop]:z-10 data-[state=drop]:scale-100 data-[state=drop]:[transition:scale_var(--motion-spring)]",
              boardPlacementClass[index],
            )}
          >
            <figure
              className={cn(
                "flex w-full flex-col justify-between gap-6 rounded-(--radius-note) p-6 text-note-foreground shadow-rest min-[1100px]:w-auto",
                "group-data-[state=hidden]/note:shadow-raised group-data-[state=carry]/note:shadow-raised group-data-[state=drop]/note:[transition:box-shadow_var(--motion-spring)]",
                noteColorClass[testimonial.color],
                noteSizeClass[testimonial.size],
              )}
            >
              <blockquote>
                <p className={cn("text-pretty", testimonial.size === "lg" ? "text-body" : "text-small")}>
                  {testimonial.quote}
                </p>
              </blockquote>
              <figcaption className="flex flex-col text-small">
                <span className="font-semibold">{testimonial.name}</span>
                <span className="text-pretty">
                  {testimonial.title}, {testimonial.company}
                </span>
              </figcaption>
            </figure>
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -top-3 left-1/2 flex items-start gap-1 opacity-0",
                "group-data-[state=hidden]/note:opacity-100 group-data-[state=carry]/note:opacity-100",
                "group-data-[state=drop]/note:translate-x-4 group-data-[state=drop]/note:translate-y-3 group-data-[state=drop]/note:[transition:opacity_var(--motion-focus),translate_var(--motion-focus)]",
              )}
            >
              <HandGrab className="size-6 fill-background text-foreground" strokeWidth={1.75} />
              <span
                className={cn(
                  "mt-4 rounded-full px-2 py-0.5 text-small font-semibold text-note-foreground shadow-raised",
                  noteColorClass[testimonial.color],
                )}
              >
                {testimonial.name.split(" ")[0]}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
