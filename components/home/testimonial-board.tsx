"use client"

import { useLayoutEffect, useRef } from "react"
import { MousePointer2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { testimonials, type NoteColor, type NoteSize } from "@/lib/testimonials"
import { useNoteDrag } from "@/components/home/use-note-drag"

const noteColorClass: Record<NoteColor, string> = {
  sun: "bg-note-sun",
  leaf: "bg-note-leaf",
  sky: "bg-note-sky",
  rose: "bg-note-rose",
  plum: "bg-note-plum",
  clay: "bg-note-clay",
}

const cursorArrowClass: Record<NoteColor, string> = {
  sun: "fill-cursor-sun",
  leaf: "fill-cursor-leaf",
  sky: "fill-cursor-sky",
  rose: "fill-cursor-rose",
  plum: "fill-cursor-plum",
  clay: "fill-cursor-clay",
}

const cursorLabelClass: Record<NoteColor, string> = {
  sun: "bg-cursor-sun",
  leaf: "bg-cursor-leaf",
  sky: "bg-cursor-sky",
  rose: "bg-cursor-rose",
  plum: "bg-cursor-plum",
  clay: "bg-cursor-clay",
}

const cursorOutlineClass: Record<NoteColor, string> = {
  sun: "outline-cursor-sun",
  leaf: "outline-cursor-leaf",
  sky: "outline-cursor-sky",
  rose: "outline-cursor-rose",
  plum: "outline-cursor-plum",
  clay: "outline-cursor-clay",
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
const DESKTOP_QUERY = "(min-width: 1100px)"
// Each character's delay varies by up to ±40% of --type-char so the typing reads as human.
const TYPE_JITTER = 0.4
const PAUSE_AFTER = new Set([",", ".", "…"])
// The untyped rest of each quote is painted transparent through this CSS highlight
// (::highlight in globals.css), so typing never changes the text or its line breaks.
const UNTYPED_HIGHLIGHT = "bv-untyped"
// The carry overshoots its spot by this fraction of the path, reached at SETTLE_AT of the carry, then settles back.
const OVERSHOOT = 0.02
const SETTLE_AT = 0.9
const PATH_SAMPLES = 24

// Seeded per note so the board plays the same way on every load.
function seededRandom(seed: number) {
  let state = (seed + 1) * 0x9e3779b9
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function toNumber(value: string) {
  const trimmed = value.trim()
  if (!/^\d*\.?\d+$/.test(trimmed)) return null
  const number = Number(trimmed)
  return Number.isFinite(number) ? number : null
}

function toDeg(value: string) {
  const match = value.trim().match(/^(\d*\.?\d+)deg$/)
  if (!match) return null
  const deg = Number(match[1])
  return Number.isFinite(deg) ? deg : null
}

function easingOf(value: string) {
  const easing = value.trim().replace(/^\S+\s*/, "")
  return easing && CSS.supports("transition-timing-function", easing) ? easing : null
}

// IntersectionObserver's rootMargin rejects calc(), so resolve
// calc(-100% + var(--board-trigger-line)) to a plain percentage here.
function triggerLineMargin(linePercent: number) {
  return `0px 0px ${linePercent - 100}% 0px`
}

function toPercent(value: string) {
  const match = value.trim().match(/^(\d*\.?\d+)%$/)
  if (!match) return null
  const percent = Number(match[1])
  return Number.isFinite(percent) && percent <= 100 ? percent : null
}

function toMs(value: string) {
  const match = value.trim().match(/^(\d*\.?\d+)(ms|s)(?=\s|$)/)
  if (!match) return null
  const ms = Number(match[1]) * (match[2] === "s" ? 1000 : 1)
  return Number.isFinite(ms) ? ms : null
}

export function TestimonialBoard() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const notesRef = useRef<HTMLUListElement>(null)
  const noteRefs = useRef<(HTMLLIElement | null)[]>([])

  useNoteDrag(notesRef)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const notesWrapper = notesRef.current
    const notes = noteRefs.current.filter((note): note is HTMLLIElement => note !== null)
    if (!canvas || !notesWrapper || notes.length === 0) return
    if (typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const tokens = getComputedStyle(canvas)
    const stagger = toMs(tokens.getPropertyValue("--board-stagger"))
    const carryToken = tokens.getPropertyValue("--board-carry")
    const carry = toMs(carryToken)
    const carryEasing = easingOf(carryToken)
    const triggerLine = toPercent(tokens.getPropertyValue("--board-trigger-line"))
    const carryVariance = toNumber(tokens.getPropertyValue("--board-carry-variance"))
    const arc = toNumber(tokens.getPropertyValue("--board-arc"))
    const carryTilt = toDeg(tokens.getPropertyValue("--board-carry-tilt"))
    // A missing or malformed timing token skips the drag-in, so every note stays visible at rest.
    if (
      stagger === null ||
      carry === null ||
      carryEasing === null ||
      triggerLine === null ||
      carryVariance === null ||
      carryVariance >= 1 ||
      arc === null ||
      carryTilt === null ||
      typeof Element.prototype.animate !== "function"
    )
      return
    const typeDelay = toMs(tokens.getPropertyValue("--type-delay"))
    const typeChar = toMs(tokens.getPropertyValue("--type-char"))
    const typePause = toMs(tokens.getPropertyValue("--type-pause"))
    const caretBlink = toMs(tokens.getPropertyValue("--caret-blink"))
    // A missing or malformed typing token, or a browser without the CSS Custom Highlight API,
    // shows every quote in full, with no caret or outline.
    const supportsHighlights =
      typeof CSS !== "undefined" && "highlights" in CSS && typeof Highlight === "function" && typeof StaticRange === "function"
    const typingEnabled =
      supportsHighlights && typeDelay !== null && typeChar !== null && typePause !== null && caretBlink !== null
    const untyped = typingEnabled ? new Highlight() : null
    const untypedRanges = new Map<HTMLLIElement, StaticRange>()
    if (untyped) CSS.highlights.set(UNTYPED_HIGHLIGHT, untyped)
    const typingFade = toMs(tokens.getPropertyValue("--motion-lift")) ?? 0
    const desktopQuery = window.matchMedia(DESKTOP_QUERY)
    const isDesktop = desktopQuery.matches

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
      // Below 1100px each note triggers as it scrolls into view, and the observer sees its parked
      // position. Parking only at the sides keeps that at the note's own height, so its spot never
      // sits empty on screen while the note waits below it.
      if (!isDesktop) edges.splice(2)
      edges.sort((a, b) => a.distance - b.distance || a.tieBreak - b.tieBreak)
      note.style.setProperty("--carry-x", `${edges[0].x}px`)
      note.style.setProperty("--carry-y", `${edges[0].y}px`)
      return { x: edges[0].x, y: edges[0].y }
    }

    // A quadratic curve from the start edge, bowed sideways at its midpoint, past the resting
    // spot by OVERSHOOT, then back to rest. Positions are offsets from the resting spot.
    const carryKeyframes = (start: { x: number; y: number }, index: number, random: () => number) => {
      const length = Math.hypot(start.x, start.y)
      if (length === 0) return [{ translate: "0px 0px" }, { translate: "0px 0px" }]
      const along = { x: -start.x / length, y: -start.y / length }
      const side = index % 2 === 0 ? 1 : -1
      const bow = arc * length * (0.5 + 0.5 * random()) * side
      const end = { x: along.x * OVERSHOOT * length, y: along.y * OVERSHOOT * length }
      const mid = { x: (start.x + end.x) / 2 - along.y * bow, y: (start.y + end.y) / 2 + along.x * bow }
      const control = { x: 2 * mid.x - (start.x + end.x) / 2, y: 2 * mid.y - (start.y + end.y) / 2 }
      const frames: Keyframe[] = []
      for (let step = 0; step <= PATH_SAMPLES; step += 1) {
        const t = step / PATH_SAMPLES
        const u = 1 - t
        const x = u * u * start.x + 2 * u * t * control.x + t * t * end.x
        const y = u * u * start.y + 2 * u * t * control.y + t * t * end.y
        frames.push({ translate: `${x}px ${y}px`, offset: t * SETTLE_AT })
      }
      frames.push({ translate: "0px 0px", offset: 1 })
      return frames
    }

    const timers: number[] = []
    const animations: Animation[] = []
    const scheduled = new Set<HTMLLIElement>()
    let lastStart = Number.NEGATIVE_INFINITY
    let completed = 0
    let boardSeen = false
    let finished = false

    notes.forEach((note, index) => {
      placeAtNearestEdge(note, index)
      setState(note, "hidden")
      if (typingEnabled) note.dataset.typing = "pending"
    })

    const stopObserving = () => {
      desktopObserver?.disconnect()
      settleObserver?.disconnect()
      boardObserver?.disconnect()
      noteObserver?.disconnect()
      desktopQuery.removeEventListener("change", onBreakpointChange)
    }

    const completeNote = () => {
      completed += 1
      if (completed === notes.length) {
        finished = true
        stopObserving()
      }
    }

    // Paint the quote from `from` to its end transparent.
    const hideFrom = (note: HTMLLIElement, text: Text, from: number) => {
      if (!untyped) return
      const previous = untypedRanges.get(note)
      if (previous) untyped.delete(previous)
      untypedRanges.delete(note)
      if (from >= text.length) return
      const range = new StaticRange({ startContainer: text, startOffset: from, endContainer: text, endOffset: text.length })
      untyped.add(range)
      untypedRanges.set(note, range)
    }

    const clearTyping = (note: HTMLLIElement) => {
      delete note.dataset.typing
      const range = untypedRanges.get(note)
      if (range) untyped?.delete(range)
      untypedRanges.delete(note)
    }

    // The quote itself is never split or edited: a highlight hides what isn't typed yet, and the
    // caret is positioned over the text, so nothing inside the paragraph can move a line break.
    const typeNote = (note: HTMLLIElement, typeChar: number, typePause: number) => {
      const quote = note.querySelector<HTMLElement>("[data-quote]")
      const caret = note.querySelector<HTMLElement>("[data-caret]")
      const box = quote?.parentElement
      const text = quote?.firstChild
      if (!quote || !caret || !box || !(text instanceof Text) || text.length === 0) {
        clearTyping(note)
        completeNote()
        return
      }
      const characters = Array.from(text.data)
      // UTF-16 offset where each character starts, plus the end.
      const offsets = [0]
      characters.forEach((character) => offsets.push(offsets[offsets.length - 1] + character.length))
      const nextDelay = (previous?: string) =>
        typeChar * (1 + (Math.random() * 2 - 1) * TYPE_JITTER) + (previous && PAUSE_AFTER.has(previous) ? typePause : 0)

      // Put the caret after the last typed character (before the first one at the start).
      // Rects include the note's scale, so convert back to the blockquote's own pixels.
      const placeCaret = (count: number) => {
        const range = document.createRange()
        const index = Math.max(count - 1, 0)
        range.setStart(text, offsets[index])
        range.setEnd(text, offsets[index + 1])
        const rects = range.getClientRects()
        const rect = count === 0 ? rects[0] : rects[rects.length - 1]
        if (!rect) return
        const bounds = box.getBoundingClientRect()
        const scaleX = bounds.width ? box.offsetWidth / bounds.width : 1
        const scaleY = bounds.height ? box.offsetHeight / bounds.height : 1
        const x = ((count === 0 ? rect.left : rect.right) - bounds.left) * scaleX
        const y = (rect.top - bounds.top) * scaleY
        caret.style.translate = `${x}px ${y}px`
        caret.style.height = `${rect.height * scaleY}px`
      }

      let count = 0
      hideFrom(note, text, 0)
      placeCaret(0)
      note.dataset.typing = "active"

      const step = () => {
        count += 1
        hideFrom(note, text, offsets[count])
        placeCaret(count)
        if (count < characters.length) {
          timers.push(window.setTimeout(step, nextDelay(characters[count - 1])))
          return
        }
        note.dataset.typing = "done"
        timers.push(
          window.setTimeout(() => {
            clearTyping(note)
            completeNote()
          }, typingFade),
        )
      }
      timers.push(window.setTimeout(step, nextDelay()))
    }

    const startDrag = (note: HTMLLIElement) => {
      if (finished) return
      const index = notes.indexOf(note)
      const start = placeAtNearestEdge(note, index)
      const random = seededRandom(index)
      const duration = carry * (1 + (random() * 2 - 1) * carryVariance)
      note.style.setProperty("--carry-tilt", `${(random() * 2 - 1) * carryTilt}deg`)
      void note.offsetWidth
      setState(note, "carry")
      const animation = note.animate(carryKeyframes(start, index, random), { duration, easing: carryEasing })
      animations.push(animation)
      animation.onfinish = () => {
        if (finished) return
        setState(note, "drop")
        if (typingEnabled) {
          timers.push(window.setTimeout(() => typeNote(note, typeChar, typePause), typeDelay))
        } else {
          completeNote()
        }
      }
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
      animations.forEach((animation) => animation.cancel())
      notes.forEach((note) => {
        clearTyping(note)
        setState(note, "settled")
      })
      stopObserving()
    }

    // Crossing the breakpoint mid-sequence would mix the two triggers, so the board settles instead.
    function onBreakpointChange() {
      if (!finished) settleAll()
    }

    let desktopObserver: IntersectionObserver | undefined
    let settleObserver: IntersectionObserver | undefined
    let boardObserver: IntersectionObserver | undefined
    let noteObserver: IntersectionObserver | undefined

    if (isDesktop) {
      // The root shrinks to the band above --board-trigger-line, so the notes wrapper intersects
      // once its top edge scrolls above that line.
      desktopObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || boardSeen) return
          boardSeen = true
          notes.forEach(schedule)
        },
        { rootMargin: triggerLineMargin(triggerLine), threshold: 0 },
      )
      desktopObserver.observe(notesWrapper)

      // Settles a started sequence only once the notes wrapper has left the viewport entirely.
      settleObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting && boardSeen && !finished) settleAll()
        },
        { threshold: 0 },
      )
      settleObserver.observe(notesWrapper)
    } else {
      boardObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            boardSeen = true
          } else if (boardSeen && !finished) {
            settleAll()
          }
        },
        { rootMargin: VIEWPORT_MARGIN },
      )

      const perNoteObserver = new IntersectionObserver(
        (entries) => {
          entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target as HTMLLIElement)
            .sort((a, b) => notes.indexOf(a) - notes.indexOf(b))
            .forEach((note) => {
              perNoteObserver.unobserve(note)
              schedule(note)
            })
        },
        { rootMargin: VIEWPORT_MARGIN },
      )
      noteObserver = perNoteObserver

      boardObserver.observe(canvas)
      notes.forEach((note) => perNoteObserver.observe(note))
    }

    desktopQuery.addEventListener("change", onBreakpointChange)

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      animations.forEach((animation) => animation.cancel())
      stopObserving()
      if (untyped) CSS.highlights.delete(UNTYPED_HIGHLIGHT)
      notes.forEach((note) => {
        clearTyping(note)
        delete note.dataset.state
        note.style.removeProperty("--carry-x")
        note.style.removeProperty("--carry-y")
        note.style.removeProperty("--carry-tilt")
      })
    }
  }, [])

  return (
    // Below 1100px, notes waiting to be carried in sit past the board's left or right edge. iOS
    // Safari lets touch scrolling reach overflow that <body> clips, so the board clips it itself,
    // stretched over the gutters so the clip lands on the screen edge and selection outlines show.
    <div
      ref={canvasRef}
      className="relative isolate py-[calc(var(--section-gap)/2)] max-[1099px]:-mx-(--gutter) max-[1099px]:overflow-x-clip max-[1099px]:px-(--gutter)"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[calc(50%-50vw)] -z-10 w-screen bg-[radial-gradient(circle,var(--board-dot)_calc(var(--spacing)*0.375),transparent_0)] bg-size-[calc(var(--spacing)*5)_calc(var(--spacing)*5)] [mask-image:radial-gradient(ellipse_closest-side_at_center,black_var(--board-fade-start),transparent_100%)]"
      />
      <ul ref={notesRef} className="grid grid-cols-1 gap-6 py-12 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-3 min-[1100px]:items-start min-[1100px]:gap-x-8 min-[1100px]:gap-y-10 min-[1100px]:px-10 min-[1100px]:pt-16 min-[1100px]:pb-20">
        {testimonials.map((testimonial, index) => (
          <li
            key={testimonial.quote}
            ref={(node) => {
              noteRefs.current[index] = node
            }}
            className={cn(
              "group/note relative flex",
              "data-[state=hidden]:translate-x-(--carry-x) data-[state=hidden]:translate-y-(--carry-y) data-[state=hidden]:scale-(--board-carry-scale) data-[state=hidden]:opacity-0",
              "data-[state=carry]:z-10 data-[state=carry]:translate-x-0 data-[state=carry]:translate-y-0 data-[state=carry]:scale-(--board-carry-scale) data-[state=carry]:rotate-(--carry-tilt) data-[state=carry]:opacity-100 data-[state=carry]:[transition:scale_var(--board-carry),rotate_var(--motion-lift),opacity_var(--motion-lift)]",
              "data-[state=drop]:z-10 data-[state=drop]:scale-100 data-[state=drop]:rotate-0 data-[state=drop]:[transition:scale_var(--motion-spring),rotate_var(--motion-spring)]",
              // Set by useNoteDrag once the note is at rest, desktop only.
              "data-draggable:cursor-grab data-dragging:cursor-grabbing",
              boardPlacementClass[index],
            )}
          >
            {/* A visitor's drag moves this layer, on top of the note's layout position and the drag-in. */}
            <div
              data-drag-layer
              className={cn(
                "flex w-full translate-x-(--drag-x) translate-y-(--drag-y) min-[1100px]:w-auto",
                "[transition:scale_var(--motion-spring),rotate_var(--motion-spring)] motion-reduce:transition-none",
                "group-data-dragging/note:scale-(--board-carry-scale) group-data-dragging/note:rotate-(--drag-tilt) group-data-dragging/note:[transition:scale_var(--motion-lift)] motion-reduce:group-data-dragging/note:transition-none",
              )}
            >
              <figure
                className={cn(
                  "relative flex w-full flex-col justify-between gap-6 rounded-(--radius-note) p-6 text-note-foreground shadow-rest min-[1100px]:w-auto",
                  "[transition:box-shadow_var(--motion-spring)] motion-reduce:transition-none group-data-dragging/note:shadow-raised",
                  "group-data-[state=hidden]/note:shadow-raised group-data-[state=carry]/note:shadow-raised group-data-[state=drop]/note:[transition:box-shadow_var(--motion-spring)]",
                  noteColorClass[testimonial.color],
                  noteSizeClass[testimonial.size],
                )}
              >
                <blockquote className="relative">
                  <p
                    data-quote
                    className={cn(
                      "text-pretty group-data-[typing=pending]/note:text-transparent",
                      testimonial.size === "lg" ? "text-body" : "text-small",
                    )}
                  >
                    {testimonial.quote}
                  </p>
                  {/* Moved over the text by typeNote; hidden while the note is dragged, since rects
                      measured under the drag tilt would put it in the wrong place. */}
                  <span
                    aria-hidden="true"
                    data-caret
                    className={cn(
                      "pointer-events-none absolute top-0 left-0 hidden w-px bg-note-foreground animate-[bv-caret_var(--caret-blink)_step-end_infinite]",
                      "group-data-[typing=active]/note:block group-data-[typing=done]/note:block group-data-dragging/note:invisible",
                      "group-data-[typing=done]/note:animate-none group-data-[typing=done]/note:opacity-0 group-data-[typing=done]/note:[transition:opacity_var(--motion-lift)]",
                    )}
                  />
                </blockquote>
                <figcaption className="flex flex-col text-small">
                  <span className="font-semibold">{testimonial.name}</span>
                  <span className="text-pretty">
                    {testimonial.title}, {testimonial.company}
                  </span>
                </figcaption>
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-(--radius-note) opacity-0 outline-(length:--note-selection-width)",
                    "group-data-[typing=active]/note:opacity-100 group-data-[typing=done]/note:[transition:opacity_var(--motion-lift)]",
                    cursorOutlineClass[testimonial.color],
                  )}
                />
                {/* MousePointer2's tip sits 4px in from the icon's corner; -translate-1 lands it on the grab point. */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute top-1/4 left-1/4 flex -translate-1 items-start gap-1 opacity-0",
                    "group-data-[state=hidden]/note:opacity-100 group-data-[state=carry]/note:opacity-100",
                    "group-data-[state=drop]/note:translate-x-3 group-data-[state=drop]/note:translate-y-2 group-data-[state=drop]/note:[transition:opacity_var(--motion-focus)_var(--duration-240),translate_var(--motion-focus)_var(--duration-240)]",
                  )}
                >
                  <MousePointer2
                    className={cn("size-6 shrink-0 text-cursor-foreground", cursorArrowClass[testimonial.color])}
                    strokeWidth={1.75}
                  />
                  <span
                    className={cn(
                      "mt-4 rounded-(--radius-note) px-2 py-0.5 text-small font-semibold text-cursor-foreground shadow-raised",
                      cursorLabelClass[testimonial.color],
                    )}
                  >
                    {testimonial.name.split(" ")[0]}
                  </span>
                </div>
              </figure>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
