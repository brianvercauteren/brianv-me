"use client"

import { useEffect, useRef } from "react"

import { useReducedMotion } from "@/lib/use-reduced-motion"

const COLUMNS = 3
const ROWS = 4
const MIDDLE_COLUMN = 1
const BLOCK_COUNT = COLUMNS * ROWS

const SHADES = [
  "var(--backdrop-sky-shade)",
  "var(--backdrop-sun-shade)",
  "var(--backdrop-rose-shade)",
  "var(--backdrop-leaf-shade)",
  "var(--backdrop-clay-shade)",
]

type CascadeTimings = {
  beat: number
  rowStep: number
  sideStep: number
  rest: number
  fade: number
}

function parseTime(value: string) {
  const match = value.trim().match(/^(-?[\d.]+)(ms|s)\b/)
  if (!match) return 0
  const amount = Number.parseFloat(match[1])
  return match[2] === "s" ? amount * 1000 : amount
}

function readTimings(node: HTMLElement): CascadeTimings {
  const styles = getComputedStyle(node)
  const read = (name: string) => parseTime(styles.getPropertyValue(name))
  return {
    beat: read("--cascade-beat"),
    rowStep: read("--cascade-row-step"),
    sideStep: read("--cascade-side-step"),
    rest: read("--cascade-rest"),
    fade: read("--cascade-fade"),
  }
}

/* Delay for each block, bottom-middle first. Blocks are in reading order (top row first). */
function cascadeDelays({ beat, rowStep, sideStep }: CascadeTimings) {
  const delays: number[] = []
  for (let index = 0; index < BLOCK_COUNT; index++) {
    const rowFromBottom = ROWS - 1 - Math.floor(index / COLUMNS)
    const isMiddle = index % COLUMNS === MIDDLE_COLUMN
    if (rowFromBottom === 0) {
      delays.push(isMiddle ? 0 : beat)
    } else {
      const rowStart = beat + rowFromBottom * rowStep
      delays.push(isMiddle ? rowStart : rowStart + sideStep)
    }
  }
  return delays
}

function paint(block: HTMLElement, shade: string) {
  block.style.backgroundColor = shade
  block.dataset.dip = ""
  const springBack = (event: TransitionEvent) => {
    if (event.propertyName !== "scale") return
    delete block.dataset.dip
    block.removeEventListener("transitionend", springBack)
  }
  block.addEventListener("transitionend", springBack)
}

export function FoundationCascade({ playing }: { playing: boolean }) {
  const reducedMotion = useReducedMotion()
  const gridRef = useRef<HTMLDivElement>(null)
  const blockRefs = useRef<(HTMLDivElement | null)[]>([])
  const nextShade = useRef(0)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || reducedMotion || !playing) return

    const timers = new Set<number>()
    const schedule = (callback: () => void, delay: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id)
        callback()
      }, delay)
      timers.add(id)
    }
    const stop = () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.clear()
    }

    const runCycle = () => {
      const timings = readTimings(grid)
      // Without the cascade tokens every delay is 0 and the loop would spin; stay at rest instead.
      if (timings.rest <= 0) return
      const delays = cascadeDelays(timings)
      const shade = SHADES[nextShade.current]
      nextShade.current = (nextShade.current + 1) % SHADES.length

      delays.forEach((delay, index) => {
        schedule(() => {
          const block = blockRefs.current[index]
          if (block) paint(block, shade)
        }, delay)
      })

      const finished = Math.max(...delays) + timings.fade
      schedule(runCycle, finished + timings.rest)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (timers.size === 0) runCycle()
      } else {
        stop()
      }
    })
    observer.observe(grid)

    return () => {
      observer.disconnect()
      stop()
    }
  }, [playing, reducedMotion])

  return (
    <div ref={gridRef} className="mr-auto grid grid-cols-3 gap-1">
      {Array.from({ length: BLOCK_COUNT }, (_, index) => (
        <div
          key={index}
          ref={(node) => {
            blockRefs.current[index] = node
          }}
          className="size-4.5 rounded-xs bg-border [transition:background-color_var(--cascade-fade),scale_var(--motion-spring)] data-dip:scale-86"
          style={reducedMotion ? { backgroundColor: SHADES[0] } : undefined}
        />
      ))}
    </div>
  )
}
