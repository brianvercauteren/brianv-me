"use client"

import { useEffect, useRef } from "react"

import { useReducedMotion } from "@/lib/use-reduced-motion"

/* Drawing geometry in viewBox units (the slot is 128px, so 1 unit = 1px). */
const COLUMNS = [
  { x: 22, width: 30 },
  { x: 57, width: 22 },
  { x: 84, width: 22 },
]
const ROWS = [20, 34, 48, 62]
const CELL_HEIGHT = 9
const CELL_RADIUS = 2
const KNOB_SIMPLE = 32
const KNOB_DENSE = 96
const MORPHING_CELLS = 3
const MAX_FRAME = 50

type Box = { x: number; y: number; width: number; height: number; rx: number }

const denseCells: Box[] = ROWS.flatMap((y) =>
  COLUMNS.map(({ x, width }) => ({ x, y, width, height: CELL_HEIGHT, rx: CELL_RADIUS })),
)

const simpleCells: Box[] = denseCells.map((cell, index) => {
  if (index === 0) return { x: 24, y: 26, width: 62, height: 11, rx: CELL_RADIUS }
  if (index === 1) return { x: 24, y: 43, width: 44, height: 7, rx: CELL_RADIUS }
  if (index === 2) return { x: 24, y: 58, width: 32, height: 11, rx: 5.5 }
  return { x: cell.x + cell.width / 2, y: cell.y + cell.height / 2, width: 0, height: 0, rx: 0 }
})

const cellFill = (index: number) => {
  if (index === 0) return "fill-foreground-soft"
  if (index % 3 === 2) return undefined
  return "fill-border"
}

type DensityTimings = {
  hold: number
  move: number
  staggerStart: number
  staggerStep: number
  staggerSpan: number
  ease: (t: number) => number
}

function parseTime(value: string) {
  const match = value.trim().match(/^(-?[\d.]+)(ms|s)\b/)
  if (!match) return 0
  const amount = Number.parseFloat(match[1])
  return match[2] === "s" ? amount * 1000 : amount
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const curve = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  return (x: number) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let low = 0
    let high = 1
    let t = x
    for (let i = 0; i < 24; i++) {
      if (curve(x1, x2, t) < x) low = t
      else high = t
      t = (low + high) / 2
    }
    return curve(y1, y2, t)
  }
}

function parseEasing(value: string) {
  const match = value.match(/cubic-bezier\(([^)]+)\)/)
  const points = match?.[1].split(",").map((point) => Number.parseFloat(point))
  if (!points || points.length !== 4 || points.some(Number.isNaN)) return (t: number) => t
  return cubicBezier(points[0], points[1], points[2], points[3])
}

function readTimings(node: Element): DensityTimings {
  const styles = getComputedStyle(node)
  const raw = (name: string) => styles.getPropertyValue(name)
  const number = (name: string) => Number.parseFloat(raw(name)) || 0
  return {
    hold: parseTime(raw("--density-hold")),
    move: parseTime(raw("--density-move")),
    staggerStart: number("--density-stagger-start"),
    staggerStep: number("--density-stagger-step"),
    staggerSpan: number("--density-stagger-span"),
    ease: parseEasing(raw("--easing-breeze")),
  }
}

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount
const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

function progressAt(time: number, { hold, move, ease }: DensityTimings) {
  if (time < hold) return 0
  if (time < hold + move) return ease((time - hold) / move)
  if (time < hold * 2 + move) return 1
  return 1 - ease((time - hold * 2 - move) / move)
}

function cellAt(index: number, progress: number, timings: DensityTimings | null) {
  let amount = progress
  let opacity = 1
  if (index >= MORPHING_CELLS) {
    const order = index - MORPHING_CELLS
    const start = timings ? timings.staggerStart + order * timings.staggerStep : 0
    const span = timings?.staggerSpan || 1
    amount = timings ? clamp01((progress - start) / span) : progress
    opacity = amount
  }
  const from = simpleCells[index]
  const to = denseCells[index]
  return {
    x: mix(from.x, to.x, amount),
    y: mix(from.y, to.y, amount),
    width: mix(from.width, to.width, amount),
    height: mix(from.height, to.height, amount),
    rx: mix(from.rx, to.rx, amount),
    opacity,
  }
}

export function ComplexitySlider({ playing }: { playing: boolean }) {
  const reducedMotion = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const knobRef = useRef<SVGCircleElement>(null)
  const cellRefs = useRef<(SVGRectElement | null)[]>([])
  const elapsed = useRef(0)

  useEffect(() => {
    const svg = svgRef.current
    const knob = knobRef.current
    if (!svg || !knob || reducedMotion || !playing) return

    let frame = 0
    let lastTime = 0
    let timings = readTimings(svg)

    const render = (progress: number) => {
      knob.setAttribute("cx", String(mix(KNOB_SIMPLE, KNOB_DENSE, progress)))
      cellRefs.current.forEach((cell, index) => {
        if (!cell) return
        const box = cellAt(index, progress, timings)
        cell.setAttribute("x", String(box.x))
        cell.setAttribute("y", String(box.y))
        cell.setAttribute("width", String(box.width))
        cell.setAttribute("height", String(box.height))
        cell.setAttribute("rx", String(box.rx))
        cell.style.opacity = String(box.opacity)
      })
    }

    const tick = (now: number) => {
      const cycle = (timings.hold + timings.move) * 2
      elapsed.current = (elapsed.current + Math.min(now - lastTime, MAX_FRAME)) % cycle
      lastTime = now
      render(progressAt(elapsed.current, timings))
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      if (frame !== 0) return
      timings = readTimings(svg)
      // Without the density tokens the cycle has no length; stay on the current frame instead.
      if (timings.hold <= 0 || timings.move <= 0) return
      lastTime = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start()
      else stop()
    })
    observer.observe(svg)

    return () => {
      observer.disconnect()
      stop()
    }
  }, [playing, reducedMotion])

  const initialProgress = reducedMotion ? 1 : 0
  const knobX = mix(KNOB_SIMPLE, KNOB_DENSE, initialProgress)

  return (
    <svg ref={svgRef} viewBox="13.5 0 128 128" className="size-full" focusable="false">
      <rect x="14" y="12" width="100" height="66" rx="6" strokeWidth={1} className="fill-card stroke-border" />
      {denseCells.map((_, index) => {
        const box = cellAt(index, initialProgress, null)
        const fill = cellFill(index)
        return (
          <rect
            key={index}
            ref={(node) => {
              cellRefs.current[index] = node
            }}
            x={box.x}
            y={box.y}
            width={box.width}
            height={box.height}
            rx={box.rx}
            className={fill}
            style={{ opacity: box.opacity, fill: fill ? undefined : "var(--backdrop-sky-shade)" }}
          />
        )
      })}
      <rect x="26" y="98" width="76" height="4" rx="2" className="fill-border" />
      <circle ref={knobRef} cx={knobX} cy="100" r="6.5" className="fill-foreground-soft" />
    </svg>
  )
}
