"use client"

import { useEffect, useRef } from "react"

import { useReducedMotion } from "@/lib/use-reduced-motion"

/* Drawing geometry in viewBox units (the slot is 128px, so 1 unit = 1px). */
const DROP_HEIGHT = 46
const EXIT_RISE = 14
const PIVOT = "64px 84px"
const SIM_STEP = 1 / 240
const MAX_FRAME = 0.05

type ShapeState = "above" | "in" | "out"

type SeesawTimings = {
  stiffness: number
  damping: number
  tilt: number
  tiltUser: number
  beat: number
  step: number
  hold: number
  exit: number
}

function parseTime(value: string) {
  const match = value.trim().match(/^(-?[\d.]+)(ms|s)\b/)
  if (!match) return 0
  const amount = Number.parseFloat(match[1])
  return match[2] === "s" ? amount * 1000 : amount
}

function readTimings(node: Element): SeesawTimings {
  const styles = getComputedStyle(node)
  const raw = (name: string) => styles.getPropertyValue(name)
  const number = (name: string) => Number.parseFloat(raw(name)) || 0
  const time = (name: string) => parseTime(raw(name))
  return {
    stiffness: number("--seesaw-stiffness"),
    damping: number("--seesaw-damping"),
    tilt: number("--seesaw-tilt"),
    tiltUser: number("--seesaw-tilt-user"),
    beat: time("--seesaw-beat"),
    step: time("--seesaw-step"),
    hold: time("--seesaw-hold"),
    exit: time("--motion-focus"),
  }
}

function setShape(shape: SVGGElement, state: ShapeState) {
  if (state === "above") {
    shape.style.transition = "none"
    shape.style.translate = `0 -${DROP_HEIGHT}px`
    shape.style.opacity = "0"
  } else if (state === "in") {
    shape.style.transition = "translate var(--motion-drop), opacity var(--motion-drop)"
    shape.style.translate = "0 0"
    shape.style.opacity = "1"
  } else {
    shape.style.transition = "translate var(--motion-focus), opacity var(--motion-focus)"
    shape.style.translate = `0 -${EXIT_RISE}px`
    shape.style.opacity = "0"
  }
}

const hiddenShape = { translate: `0 -${DROP_HEIGHT}px`, opacity: 0 }

export function UsersSeesaw({ playing }: { playing: boolean }) {
  const reducedMotion = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const plankRef = useRef<SVGGElement>(null)
  const businessRef = useRef<SVGGElement>(null)
  const techRef = useRef<SVGGElement>(null)
  const userRef = useRef<SVGGElement>(null)
  const spring = useRef({ angle: 0, velocity: 0, target: 0 })

  useEffect(() => {
    const svg = svgRef.current
    const plank = plankRef.current
    const shapes = [businessRef.current, techRef.current, userRef.current]
    if (!svg || !plank || shapes.some((shape) => !shape) || reducedMotion || !playing) return
    const [business, tech, user] = shapes as SVGGElement[]

    const timers = new Set<number>()
    let frame = 0
    let lastTime = 0
    let timings = readTimings(svg)

    const schedule = (callback: () => void, delay: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id)
        callback()
      }, delay)
      timers.add(id)
    }

    const tick = (now: number) => {
      const state = spring.current
      let remaining = Math.min((now - lastTime) / 1000, MAX_FRAME)
      lastTime = now
      while (remaining > 0) {
        const dt = Math.min(SIM_STEP, remaining)
        state.velocity += (-timings.stiffness * (state.angle - state.target) - timings.damping * state.velocity) * dt
        state.angle += state.velocity * dt
        remaining -= dt
      }
      plank.style.rotate = `${state.angle}deg`
      const settled = Math.abs(state.angle - state.target) < 0.01 && Math.abs(state.velocity) < 0.01
      if (settled) {
        state.angle = state.target
        state.velocity = 0
        plank.style.rotate = `${state.angle}deg`
        frame = 0
      } else {
        frame = requestAnimationFrame(tick)
      }
    }

    const tipTo = (angle: number) => {
      spring.current.target = angle
      if (frame === 0) {
        lastTime = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const stop = () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.clear()
      cancelAnimationFrame(frame)
      frame = 0
    }

    const runCycle = () => {
      timings = readTimings(svg)
      // Without the seesaw tokens every delay is 0 and the loop would spin; stay at rest instead.
      if (timings.step <= 0 || timings.hold <= 0) return
      const { beat, step, hold, exit, tilt, tiltUser } = timings

      shapes.forEach((shape) => setShape(shape as SVGGElement, "above"))
      svg.getBoundingClientRect()

      setShape(business, "in")
      schedule(() => tipTo(-tilt), beat)

      schedule(() => setShape(tech, "in"), step)
      schedule(() => tipTo(0), step + beat)

      schedule(() => setShape(user, "in"), step * 2)
      schedule(() => tipTo(tiltUser), step * 2 + beat)

      const exitAt = step * 2 + beat + hold
      schedule(() => {
        shapes.forEach((shape) => setShape(shape as SVGGElement, "out"))
        tipTo(0)
      }, exitAt)

      schedule(runCycle, exitAt + exit)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (timers.size === 0) runCycle()
      } else {
        stop()
      }
    })
    observer.observe(svg)

    return () => {
      observer.disconnect()
      stop()
    }
  }, [playing, reducedMotion])

  const shapeStyle = reducedMotion ? undefined : hiddenShape

  return (
    <svg ref={svgRef} viewBox="17 0 128 128" className="size-full" focusable="false">
      <polygon points="64,84 52,104 76,104" className="fill-border" />
      <rect x="44" y="104" width="40" height="4" rx="2" className="fill-border" />
      <g
        ref={plankRef}
        style={{
          transformBox: "view-box",
          transformOrigin: PIVOT,
          rotate: reducedMotion ? "var(--seesaw-tilt-user)" : undefined,
        }}
      >
        <rect x="18" y="79" width="92" height="5" rx="2.5" className="fill-foreground-soft" />
        <g ref={businessRef} style={shapeStyle}>
          <rect x="22" y="61" width="18" height="18" rx="2" style={{ fill: "var(--backdrop-sun-shade)" }} />
        </g>
        <g ref={techRef} style={shapeStyle}>
          <rect x="88" y="61" width="18" height="18" rx="2" style={{ fill: "var(--backdrop-leaf-shade)" }} />
        </g>
        <g ref={userRef} style={{ ...shapeStyle, fill: "var(--backdrop-rose-shade)" }}>
          <circle cx="74" cy="63" r="5" />
          <path d="M65 79 A9 9 0 0 1 83 79 Z" />
        </g>
      </g>
    </svg>
  )
}
