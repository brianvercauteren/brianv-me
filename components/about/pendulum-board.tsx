"use client"

import * as React from "react"

import { useReducedMotion } from "@/lib/use-reduced-motion"

// Fixed physics step, so the swing looks the same at any frame rate.
const STEP = 1 / 120
// Longest frame the loop catches up on, e.g. after a dropped frame.
const MAX_FRAME = 0.1
// A gap between pointer samples longer than this starts a fresh pass instead
// of reading as one huge, fast move (the pointer rested, or crossed an iframe).
const MAX_SAMPLE_GAP = 0.05
// Fastest pointer speed that counts, in px/s, so a flick can't overload a swing.
const MAX_SPEED = 4000
// A tap's nudge, as a multiple of --pendulum-push.
const TAP_NUDGE = 2
// A touch that moves less than this, in px, and lifts within TAP_TIME is a tap.
const TAP_SLOP = 10
const TAP_TIME = 300
// Below these the print is at rest: radians and radians per second.
const REST_ANGLE = 0.0005
const REST_SPEED = 0.005
// Tapping one of these plays or controls media, so it never moves the card.
const CONTROLS = "video, iframe, a, button, input"

type Swing = {
  angle: number // radians, positive is clockwise
  velocity: number // radians per second
  pivotY: number // px from the print's top edge, from --pin-pivot
}

type Sample = { x: number; y: number; t: number }

type Physics = { stiffness: number; damping: number; maxAngle: number; push: number; sway: number }

function readPhysics(element: Element): Physics {
  const style = getComputedStyle(element)
  const read = (name: string) => Number.parseFloat(style.getPropertyValue(name))
  return {
    stiffness: read("--pendulum-stiffness"),
    damping: read("--pendulum-damping"),
    maxAngle: (read("--pendulum-max-angle") * Math.PI) / 180,
    push: read("--pendulum-push"),
    sway: read("--pin-in-sway"),
  }
}

type PendulumBoardProps = React.ComponentPropsWithoutRef<"section">

/**
 * The About board's section. Every .bv-pendulum inside it hangs from its pin
 * as a damped pendulum: a cursor passing over it, or a finger tapping or
 * swiping it, pushes it by the pointer's real speed and direction, and harder
 * the further from the pin it lands. As each pin pops in during the pin-in
 * entrance, its print gets a small landing sway. One animation loop serves
 * the whole board. It runs only while something swings, and stops when
 * everything settles or the board leaves the screen. Under reduced motion
 * every print hangs still. Listeners are passive and never stop a click.
 */
export function PendulumBoard({ children, ...props }: PendulumBoardProps) {
  const ref = React.useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  // Pin-in stagger. Each item's <ScrollReveal> marks it data-inview as it
  // scrolls into view. Items marked between two frames arrived together, so
  // they get --bv-index 0, 1, 2… in board order and land --stagger-sequence
  // apart; an item that scrolls in alone starts at once. This runs as a
  // layout effect so it is watching before the first reveal. Mutation records
  // arrive before the next frame, so every index is final before any
  // entrance starts, even though reveals can be reported out of board order.
  React.useLayoutEffect(() => {
    const board = ref.current
    if (!board) return

    let batch: HTMLElement[] = []
    let frame = 0
    const observer = new MutationObserver((records) => {
      const before = batch.length
      for (const record of records) {
        const item = record.target
        if (!(item instanceof HTMLElement) || !item.classList.contains("bv-pin-in")) continue
        if (!item.hasAttribute("data-inview") || record.oldValue !== null) continue
        batch.push(item)
      }
      if (batch.length === before) return

      batch.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
      batch.forEach((item, index) => item.style.setProperty("--bv-index", String(index)))
      if (!frame) {
        frame = requestAnimationFrame(() => {
          batch = []
          frame = 0
        })
      }
    })
    observer.observe(board, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-inview"],
      attributeOldValue: true,
    })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  React.useEffect(() => {
    const board = ref.current
    if (!board || reducedMotion) return

    const physics = readPhysics(board)
    const swings = new Map<HTMLElement, Swing>()
    const moving = new Set<HTMLElement>()
    // Pushed since the last frame. A slow pass adds many small pushes, so a
    // print isn't counted as at rest until a frame goes by without one.
    const pushed = new Set<HTMLElement>()
    const samples = new Map<number, Sample>()
    const taps = new Map<number, Sample>()
    let visible = true
    let frame = 0
    let lastFrame = 0
    let carry = 0

    const swingFor = (print: HTMLElement) => {
      let swing = swings.get(print)
      if (!swing) {
        // Computed transform-origin is in px, so this resolves the --pin-pivot token.
        const pivotY = Number.parseFloat(getComputedStyle(print).transformOrigin.split(" ")[1])
        swing = { angle: 0, velocity: 0, pivotY: Number.isFinite(pivotY) ? pivotY : 0 }
        swings.set(print, swing)
      }
      return swing
    }

    // The pivot on screen. It stays put as the print turns, so it is worked
    // back from the centre of the turned print's bounding box.
    const pivotOf = (print: HTMLElement, swing: Swing) => {
      const rect = print.getBoundingClientRect()
      const drop = print.offsetHeight / 2 - swing.pivotY
      return {
        x: rect.left + rect.width / 2 + drop * Math.sin(swing.angle),
        y: rect.top + rect.height / 2 - drop * Math.cos(swing.angle),
      }
    }

    const settle = (print: HTMLElement) => {
      const swing = swings.get(print)
      if (swing) {
        swing.angle = 0
        swing.velocity = 0
      }
      print.style.rotate = ""
      moving.delete(print)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      carry = 0
      for (const print of [...moving]) settle(print)
      pushed.clear()
    }

    const tick = (now: number) => {
      const elapsed = Math.min((now - lastFrame) / 1000, MAX_FRAME)
      lastFrame = now
      carry += elapsed
      const { stiffness, damping, maxAngle } = physics

      for (const print of moving) {
        const swing = swingFor(print)
        for (let t = carry; t >= STEP; t -= STEP) {
          swing.velocity += (-stiffness * swing.angle - damping * swing.velocity) * STEP
          swing.angle += swing.velocity * STEP
          if (Math.abs(swing.angle) > maxAngle) {
            swing.angle = Math.sign(swing.angle) * maxAngle
            if (Math.sign(swing.velocity) === Math.sign(swing.angle)) swing.velocity = 0
          }
        }
        const atRest = Math.abs(swing.angle) < REST_ANGLE && Math.abs(swing.velocity) < REST_SPEED
        if (atRest && !pushed.has(print)) {
          settle(print)
        } else {
          print.style.rotate = `${swing.angle}rad`
        }
      }
      carry %= STEP
      pushed.clear()

      frame = moving.size > 0 ? requestAnimationFrame(tick) : 0
    }

    const kick = (print: HTMLElement, swing: Swing, deltaVelocity: number) => {
      if (!visible || !Number.isFinite(deltaVelocity) || deltaVelocity === 0) return
      swing.velocity += deltaVelocity
      moving.add(print)
      pushed.add(print)
      if (!frame) {
        lastFrame = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const printAt = (event: PointerEvent, x: number, y: number) => {
      // A touch stays captured by the element it started on, so look up what is under the finger.
      const target = event.pointerType === "mouse" ? event.target : document.elementFromPoint(x, y)
      const print = target instanceof Element ? target.closest<HTMLElement>(".bv-pendulum") : null
      return print && board.contains(print) ? print : null
    }

    // The push is the torque of the pointer's velocity about the pivot (r × v),
    // so a pass low on the print swings it more than one beside the pin, and a
    // move straight along the line through the pin does nothing. Sizes are
    // measured in print heights, so a big print is harder to swing. Each
    // sample is weighted by its duration and the push grows with speed, so a
    // quick pass swings harder and the pointer's event rate doesn't matter.
    const onMove = (event: PointerEvent) => {
      const points = event.getCoalescedEvents?.() ?? []
      for (const point of points.length > 0 ? points : [event]) {
        const sample = { x: point.clientX, y: point.clientY, t: point.timeStamp / 1000 }
        const previous = samples.get(event.pointerId)
        samples.set(event.pointerId, sample)
        const tap = taps.get(event.pointerId)
        if (tap && Math.hypot(sample.x - tap.x, sample.y - tap.y) > TAP_SLOP) taps.delete(event.pointerId)
        if (!previous) continue

        const dt = sample.t - previous.t
        if (dt <= 0 || dt > MAX_SAMPLE_GAP) continue

        const print = printAt(event, sample.x, sample.y)
        if (!print) continue

        const dx = sample.x - previous.x
        const dy = sample.y - previous.y
        const speed = Math.hypot(dx, dy) / dt

        const swing = swingFor(print)
        const pivot = pivotOf(print, swing)
        const height = print.offsetHeight
        const rx = (sample.x - pivot.x) / height
        const ry = (sample.y - pivot.y) / height
        // r × v · dt, which is r × the distance moved, in print heights.
        const torque = (rx * dy - ry * dx) / height
        const pace = Math.min(speed, MAX_SPEED) / height
        kick(print, swing, physics.push * torque * pace)
      }
    }

    // A tap on the paper nudges the print away from the side that was tapped.
    const onDown = (event: PointerEvent) => {
      samples.set(event.pointerId, { x: event.clientX, y: event.clientY, t: event.timeStamp / 1000 })
      if (event.pointerType === "mouse") return
      if (event.target instanceof Element && event.target.closest(CONTROLS)) return
      taps.set(event.pointerId, { x: event.clientX, y: event.clientY, t: event.timeStamp })
    }

    const onUp = (event: PointerEvent) => {
      const tap = taps.get(event.pointerId)
      taps.delete(event.pointerId)
      if (event.pointerType !== "mouse") samples.delete(event.pointerId)
      if (!tap || event.timeStamp - tap.t > TAP_TIME) return

      const print = printAt(event, tap.x, tap.y)
      if (!print) return
      const swing = swingFor(print)
      const pivot = pivotOf(print, swing)
      const height = print.offsetHeight
      const side = tap.x >= pivot.x ? 1 : -1
      const depth = Math.max(0, (tap.y - pivot.y) / height)
      kick(print, swing, side * physics.push * TAP_NUDGE * depth)
    }

    // Landing sway: when a pin's pop (CSS, so the timing stays in CSS) ends,
    // its print gets a small push, alternating direction in board order. The
    // pendulum settles it like any other swing.
    const onPinLanded = (event: AnimationEvent) => {
      if (event.animationName !== "bv-pin-pop" || !(event.target instanceof Element)) return
      const print = event.target.parentElement?.querySelector<HTMLElement>(":scope > .bv-pendulum")
      if (!print) return
      const order = Array.prototype.indexOf.call(board.querySelectorAll(".bv-pendulum"), print)
      kick(print, swingFor(print), (order % 2 === 0 ? 1 : -1) * physics.sway)
    }

    const forget = (event: PointerEvent) => {
      samples.delete(event.pointerId)
      taps.delete(event.pointerId)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) stop()
    })
    observer.observe(board)

    const passive = { passive: true }
    board.addEventListener("pointermove", onMove, passive)
    board.addEventListener("pointerdown", onDown, passive)
    board.addEventListener("pointerup", onUp, passive)
    board.addEventListener("pointercancel", forget, passive)
    board.addEventListener("pointerleave", forget, passive)
    board.addEventListener("animationend", onPinLanded)

    return () => {
      observer.disconnect()
      board.removeEventListener("pointermove", onMove)
      board.removeEventListener("pointerdown", onDown)
      board.removeEventListener("pointerup", onUp)
      board.removeEventListener("pointercancel", forget)
      board.removeEventListener("pointerleave", forget)
      board.removeEventListener("animationend", onPinLanded)
      stop()
    }
  }, [reducedMotion])

  return (
    <section ref={ref} {...props}>
      {children}
    </section>
  )
}
