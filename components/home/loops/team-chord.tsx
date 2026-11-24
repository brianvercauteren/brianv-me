"use client"

import { useEffect, useRef } from "react"

import { useReducedMotion } from "@/lib/use-reduced-motion"

/* Drawing geometry in viewBox units (the slot is 128px, so 1 unit = 1px). */
const STAFF_Y = [30, 38, 46, 54, 62]
const STAFF_START = 16
const STAFF_END = 112
const BEAM_START = { x: 35.5, y: 24 }
const BEAM_END = { x: 101.5, y: 13 }
const NOTE_RISE_FROM = 80
const BOB = 4

const VOICES = [
  { x: 31, y: 54, color: "var(--backdrop-sky-shade)" },
  { x: 53, y: 42, color: "var(--backdrop-sun-shade)" },
  { x: 75, y: 46, color: "var(--backdrop-rose-shade)" },
  { x: 97, y: 34, color: "var(--backdrop-leaf-shade)" },
]

function beamYAt(x: number) {
  const slope = (BEAM_END.y - BEAM_START.y) / (BEAM_END.x - BEAM_START.x)
  return BEAM_START.y + (x - BEAM_START.x) * slope
}

const STEMS = VOICES.map(({ x, y }) => {
  const stemX = x + 4.5
  return { x: stemX, from: y - 1, to: beamYAt(stemX) }
})

type ChordTimings = {
  voiceStep: number
  lineStep: number
  hold: number
  spring: number
  drop: number
  draw: number
  exit: number
}

function parseTime(value: string) {
  const match = value.trim().match(/^(-?[\d.]+)(ms|s)\b/)
  if (!match) return 0
  const amount = Number.parseFloat(match[1])
  return match[2] === "s" ? amount * 1000 : amount
}

function readTimings(node: Element): ChordTimings {
  const styles = getComputedStyle(node)
  const time = (name: string) => parseTime(styles.getPropertyValue(name))
  return {
    voiceStep: time("--chord-voice-step"),
    lineStep: time("--chord-line-step"),
    hold: time("--chord-hold"),
    spring: time("--motion-spring"),
    drop: time("--motion-drop"),
    draw: time("--motion-draw"),
    exit: time("--motion-focus"),
  }
}

function hideNote(note: SVGGElement, y: number) {
  note.style.transition = "none"
  note.style.translate = `0 ${NOTE_RISE_FROM - y}px`
  note.style.opacity = "0"
}

function hideStroke(line: SVGLineElement) {
  line.style.transition = "none"
  line.style.strokeDashoffset = "1"
  line.style.opacity = "1"
}

function drawStroke(line: SVGLineElement) {
  line.style.transition = "stroke-dashoffset var(--motion-draw)"
  line.style.strokeDashoffset = "0"
}

function fadeOut(element: SVGElement) {
  element.style.transition = "opacity var(--motion-focus)"
  element.style.opacity = "0"
}

const hiddenStroke = { strokeDasharray: 1, strokeDashoffset: 1 }
const stillStroke = { strokeDasharray: 1, strokeDashoffset: 0 }

export function TeamChord({ playing }: { playing: boolean }) {
  const reducedMotion = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const staffRefs = useRef<(SVGLineElement | null)[]>([])
  const stemRefs = useRef<(SVGLineElement | null)[]>([])
  const beamRef = useRef<SVGLineElement>(null)
  const noteRefs = useRef<(SVGGElement | null)[]>([])
  const singerRefs = useRef<(SVGGElement | null)[]>([])

  useEffect(() => {
    const svg = svgRef.current
    const beam = beamRef.current
    const staff = staffRefs.current
    const stems = stemRefs.current
    const notes = noteRefs.current
    const singers = singerRefs.current
    const all = [...staff, ...stems, ...notes, ...singers]
    if (!svg || !beam || all.some((element) => !element) || reducedMotion || !playing) return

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
      const { voiceStep, lineStep, hold, spring, drop, draw, exit } = readTimings(svg)
      // Without the chord tokens every delay is 0 and the loop would spin; stay at rest instead.
      if (voiceStep <= 0 || hold <= 0) return

      notes.forEach((note, index) => hideNote(note as SVGGElement, VOICES[index].y))
      ;[...staff, ...stems, beam].forEach((line) => hideStroke(line as SVGLineElement))
      singers.forEach((singer) => {
        const element = singer as SVGGElement
        element.style.transition = "none"
        element.style.translate = "0 0"
      })
      svg.getBoundingClientRect()

      VOICES.forEach((_, index) => {
        const singer = singers[index] as SVGGElement
        const note = notes[index] as SVGGElement
        schedule(() => {
          singer.style.transition = "translate var(--motion-spring)"
          singer.style.translate = `0 -${BOB}px`
          note.style.transition = "translate var(--motion-drop), opacity var(--motion-drop)"
          note.style.translate = "0 0"
          note.style.opacity = "1"
        }, index * voiceStep)
        schedule(() => {
          singer.style.translate = "0 0"
        }, index * voiceStep + spring)
      })

      const staffAt = (VOICES.length - 1) * voiceStep + drop
      staff.forEach((line, index) => schedule(() => drawStroke(line as SVGLineElement), staffAt + index * lineStep))

      const stemsAt = staffAt + (staff.length - 1) * lineStep + draw
      stems.forEach((line, index) => schedule(() => drawStroke(line as SVGLineElement), stemsAt + index * lineStep))

      const beamAt = stemsAt + (stems.length - 1) * lineStep + draw
      schedule(() => drawStroke(beam), beamAt)

      const exitAt = beamAt + draw + hold
      schedule(() => {
        ;[...notes, ...staff, ...stems, beam].forEach((element) => fadeOut(element as SVGElement))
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

  const strokeStyle = reducedMotion ? stillStroke : hiddenStroke

  return (
    <svg ref={svgRef} viewBox="16 0 128 128" className="size-full" focusable="false">
      {STAFF_Y.map((y, index) => (
        <line
          key={y}
          ref={(node) => {
            staffRefs.current[index] = node
          }}
          x1={STAFF_START}
          y1={y}
          x2={STAFF_END}
          y2={y}
          pathLength={1}
          strokeWidth={1}
          style={{ ...strokeStyle, stroke: "var(--staff-line)" }}
        />
      ))}
      {STEMS.map((stem, index) => (
        <line
          key={stem.x}
          ref={(node) => {
            stemRefs.current[index] = node
          }}
          x1={stem.x}
          y1={stem.from}
          x2={stem.x}
          y2={stem.to}
          pathLength={1}
          strokeWidth={1.4}
          className="stroke-foreground-soft"
          style={strokeStyle}
        />
      ))}
      <line
        ref={beamRef}
        x1={BEAM_START.x}
        y1={BEAM_START.y}
        x2={BEAM_END.x}
        y2={BEAM_END.y}
        pathLength={1}
        strokeWidth={3.4}
        className="stroke-foreground-soft"
        style={strokeStyle}
      />
      {VOICES.map((voice, index) => (
        <g
          key={voice.x}
          ref={(node) => {
            noteRefs.current[index] = node
          }}
          style={reducedMotion ? undefined : { translate: `0 ${NOTE_RISE_FROM - voice.y}px`, opacity: 0 }}
        >
          <ellipse
            cx={voice.x}
            cy={voice.y}
            rx={5.2}
            ry={3.9}
            transform={`rotate(-20 ${voice.x} ${voice.y})`}
            style={{ fill: voice.color }}
          />
        </g>
      ))}
      {VOICES.map((voice, index) => (
        <g
          key={voice.x}
          ref={(node) => {
            singerRefs.current[index] = node
          }}
          style={{ fill: voice.color }}
        >
          <circle cx={voice.x} cy={90} r={4.5} />
          <path d={`M${voice.x - 8} 106 A8 8 0 0 1 ${voice.x + 8} 106 Z`} />
        </g>
      ))}
    </svg>
  )
}
