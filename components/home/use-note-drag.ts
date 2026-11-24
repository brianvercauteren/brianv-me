"use client"

import { useEffect, type RefObject } from "react"

const DESKTOP_QUERY = "(min-width: 1100px)"
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"
// Horizontal pointer speed, in px/ms, that tilts a note the full --board-carry-tilt.
const TILT_SPEED = 1
// Each frame the tilt moves this fraction of the way to its target.
const TILT_EASE = 0.2
// Smoothing for the pointer's speed: the share of each new sample.
const VELOCITY_SMOOTHING = 0.4
// With no pointer movement for this long, in ms, a held note straightens out.
const TILT_IDLE = 60
// A dragged note stacks above the z-10 the drag-in leaves on every note.
const Z_BASE = 20

type Offset = { x: number; y: number }

type Drag = {
  note: HTMLLIElement
  layer: HTMLElement
  pointerId: number
  start: Offset
  origin: Offset
  active: boolean
  lastX: number
  lastTime: number
  lastMove: number
  velocity: number
  tilt: number
  frame: number
}

function toPx(value: string) {
  const match = value.trim().match(/^(\d*\.?\d+)px$/)
  if (!match) return null
  const px = Number(match[1])
  return Number.isFinite(px) ? px : null
}

function toDeg(value: string) {
  const match = value.trim().match(/^(\d*\.?\d+)deg$/)
  if (!match) return null
  const deg = Number(match[1])
  return Number.isFinite(deg) ? deg : null
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

/**
 * Lets a visitor pick up a resting note and move it around the board, desktop mouse or pen only.
 * Each note's [data-drag-layer] carries the drag in --drag-x / --drag-y (and --drag-tilt while
 * held), on top of its layout position, and never leaves the notes wrapper. A note is draggable
 * only once the drag-in is done with it: not hidden or carried, and not typing. Positions reset
 * on reload and below 1100px.
 */
export function useNoteDrag(wrapperRef: RefObject<HTMLUListElement | null>) {
  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const tokens = getComputedStyle(wrapper)
    const threshold = toPx(tokens.getPropertyValue("--board-drag-threshold"))
    if (threshold === null) return
    const maxTilt = toDeg(tokens.getPropertyValue("--board-carry-tilt")) ?? 0

    const desktop = window.matchMedia(DESKTOP_QUERY)
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY)
    const notes = Array.from(wrapper.querySelectorAll<HTMLLIElement>(":scope > li"))
    const offsets = new Map<HTMLLIElement, Offset>()
    let top = Z_BASE
    let drag: Drag | null = null
    let resizeFrame = 0

    const layerOf = (note: HTMLLIElement) => note.querySelector<HTMLElement>("[data-drag-layer]")

    const atRest = (note: HTMLLIElement) =>
      note.dataset.state !== "hidden" && note.dataset.state !== "carry" && note.dataset.typing === undefined

    const refresh = () => {
      notes.forEach((note) => {
        if (desktop.matches && atRest(note)) note.dataset.draggable = ""
        else delete note.dataset.draggable
      })
    }

    // The layer's untransformed position inside the wrapper's padding box.
    const positionInWrapper = (element: HTMLElement): Offset => {
      let x = 0
      let y = 0
      let node: HTMLElement | null = element
      const stop = wrapper.offsetParent
      while (node && node !== wrapper && node !== stop) {
        x += node.offsetLeft
        y += node.offsetTop
        node = node.offsetParent as HTMLElement | null
      }
      if (node === stop) {
        x -= wrapper.offsetLeft
        y -= wrapper.offsetTop
      }
      return { x, y }
    }

    // Keeps the whole note inside the wrapper, whatever offset is asked for.
    const clampOffset = (layer: HTMLElement, x: number, y: number): Offset => {
      const base = positionInWrapper(layer)
      const maxX = wrapper.clientWidth - base.x - layer.offsetWidth
      const maxY = wrapper.clientHeight - base.y - layer.offsetHeight
      return {
        x: maxX < -base.x ? 0 : clamp(x, -base.x, maxX),
        y: maxY < -base.y ? 0 : clamp(y, -base.y, maxY),
      }
    }

    const setOffset = (note: HTMLLIElement, offset: Offset) => {
      offsets.set(note, offset)
      note.style.setProperty("--drag-x", `${offset.x}px`)
      note.style.setProperty("--drag-y", `${offset.y}px`)
    }

    const tick = () => {
      if (!drag) return
      const idle = performance.now() - drag.lastMove > TILT_IDLE
      const target = idle ? 0 : clamp((drag.velocity / TILT_SPEED) * maxTilt, -maxTilt, maxTilt)
      drag.tilt += (target - drag.tilt) * TILT_EASE
      drag.note.style.setProperty("--drag-tilt", `${drag.tilt}deg`)
      drag.frame = requestAnimationFrame(tick)
    }

    const stopListening = () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerEnd)
      window.removeEventListener("pointercancel", onPointerEnd)
    }

    const release = () => {
      if (!drag) return
      stopListening()
      if (drag.active) {
        cancelAnimationFrame(drag.frame)
        delete drag.note.dataset.dragging
        drag.note.style.removeProperty("--drag-tilt")
        document.documentElement.style.removeProperty("user-select")
        document.documentElement.style.removeProperty("-webkit-user-select")
        if (drag.note.hasPointerCapture(drag.pointerId)) drag.note.releasePointerCapture(drag.pointerId)
      }
      drag = null
    }

    function onPointerDown(event: PointerEvent) {
      if (drag || event.button !== 0) return
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
      const note = (event.target as Element | null)?.closest<HTMLLIElement>("li[data-draggable]")
      if (!note || note.parentElement !== wrapper) return
      const layer = layerOf(note)
      if (!layer) return
      const now = performance.now()
      drag = {
        note,
        layer,
        pointerId: event.pointerId,
        start: { x: event.clientX, y: event.clientY },
        origin: offsets.get(note) ?? { x: 0, y: 0 },
        active: false,
        lastX: event.clientX,
        lastTime: now,
        lastMove: now,
        velocity: 0,
        tilt: 0,
        frame: 0,
      }
      window.addEventListener("pointermove", onPointerMove)
      window.addEventListener("pointerup", onPointerEnd)
      window.addEventListener("pointercancel", onPointerEnd)
    }

    function onPointerMove(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.pointerId) return
      const dx = event.clientX - drag.start.x
      const dy = event.clientY - drag.start.y

      if (!drag.active) {
        if (Math.hypot(dx, dy) < (threshold ?? 0)) return
        drag.active = true
        try {
          drag.note.setPointerCapture(event.pointerId)
        } catch {
          // The pointer is already gone; pointerup on window still ends the drag.
        }
        window.getSelection()?.removeAllRanges()
        document.documentElement.style.setProperty("user-select", "none")
        document.documentElement.style.setProperty("-webkit-user-select", "none")
        top += 1
        drag.note.style.zIndex = String(top)
        drag.note.dataset.dragging = ""
        if (!reducedMotion.matches && maxTilt > 0) drag.frame = requestAnimationFrame(tick)
      }

      setOffset(drag.note, clampOffset(drag.layer, drag.origin.x + dx, drag.origin.y + dy))

      const now = performance.now()
      const elapsed = now - drag.lastTime
      if (elapsed > 0) {
        const speed = (event.clientX - drag.lastX) / elapsed
        drag.velocity = drag.velocity * (1 - VELOCITY_SMOOTHING) + speed * VELOCITY_SMOOTHING
      }
      drag.lastX = event.clientX
      drag.lastTime = now
      drag.lastMove = now
    }

    function onPointerEnd(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.pointerId) return
      release()
    }

    const reset = () => {
      release()
      notes.forEach((note) => {
        note.style.removeProperty("--drag-x")
        note.style.removeProperty("--drag-y")
        note.style.removeProperty("z-index")
      })
      offsets.clear()
      top = Z_BASE
    }

    function onBreakpointChange() {
      if (!desktop.matches) reset()
      refresh()
    }

    // A narrower window can leave a moved note hanging past the board, so pull it back in.
    function onResize() {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => {
        if (!desktop.matches) return
        offsets.forEach((offset, note) => {
          const layer = layerOf(note)
          if (layer) setOffset(note, clampOffset(layer, offset.x, offset.y))
        })
      })
    }

    // The drag-in sets data-state and data-typing; a note becomes draggable once it's done.
    const restObserver = new MutationObserver(refresh)
    notes.forEach((note) => restObserver.observe(note, { attributes: true, attributeFilter: ["data-state", "data-typing"] }))
    refresh()

    wrapper.addEventListener("pointerdown", onPointerDown)
    desktop.addEventListener("change", onBreakpointChange)
    window.addEventListener("resize", onResize)

    return () => {
      reset()
      cancelAnimationFrame(resizeFrame)
      restObserver.disconnect()
      wrapper.removeEventListener("pointerdown", onPointerDown)
      desktop.removeEventListener("change", onBreakpointChange)
      window.removeEventListener("resize", onResize)
      notes.forEach((note) => delete note.dataset.draggable)
    }
  }, [wrapperRef])
}
