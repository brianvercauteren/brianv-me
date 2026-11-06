"use client"

import { useRef, useState, type MouseEvent, type TouchEvent } from "react"
import Image from "next/image"
import { Dialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from "react-zoom-pan-pinch"
import { useReducedMotion } from "@/lib/use-reduced-motion"

const DOUBLE_TAP_SCALE = 2.5
const DOUBLE_TAP_WINDOW = 350
const DOUBLE_TAP_MAX_DISTANCE = 40
const TAP_MAX_DURATION = 250
const TAP_MAX_MOVE = 10

type TouchPoint = { time: number; x: number; y: number }

export function MediaLightbox({
  src,
  width,
  height,
  alt,
  sizes,
}: {
  src: string
  width: number
  height: number
  alt: string
  sizes: string
}) {
  const reducedMotion = useReducedMotion()
  const [zoomed, setZoomed] = useState(false)
  const animationTime = reducedMotion ? 0 : 200
  const transformRef = useRef<ReactZoomPanPinchRef>(null)
  const touchStartRef = useRef<TouchPoint | null>(null)
  const lastTapRef = useRef<TouchPoint | null>(null)

  function toggleZoom(clientX: number, clientY: number) {
    const transform = transformRef.current
    if (!transform) return
    const { scale, positionX, positionY } = transform.state
    if (scale > 1.01) {
      transform.resetTransform(animationTime)
      return
    }
    const wrapper = transform.instance.wrapperComponent
    if (!wrapper) return
    const rect = wrapper.getBoundingClientRect()
    const pointX = clientX - rect.left
    const pointY = clientY - rect.top
    const ratio = DOUBLE_TAP_SCALE / scale
    transform.setTransform(
      pointX - (pointX - positionX) * ratio,
      pointY - (pointY - positionY) * ratio,
      DOUBLE_TAP_SCALE,
      animationTime,
    )
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (event.touches.length === 1) {
      const touch = event.touches[0]
      touchStartRef.current = { time: event.timeStamp, x: touch.clientX, y: touch.clientY }
    } else {
      touchStartRef.current = null
    }
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (event.touches.length > 0) return
    const start = touchStartRef.current
    touchStartRef.current = null
    const touch = event.changedTouches[0]
    const isTap =
      start !== null &&
      touch !== undefined &&
      event.timeStamp - start.time < TAP_MAX_DURATION &&
      Math.hypot(touch.clientX - start.x, touch.clientY - start.y) < TAP_MAX_MOVE
    if (!isTap) {
      lastTapRef.current = null
      return
    }
    const tap = { time: event.timeStamp, x: touch.clientX, y: touch.clientY }
    const lastTap = lastTapRef.current
    if (
      lastTap &&
      tap.time - lastTap.time < DOUBLE_TAP_WINDOW &&
      Math.hypot(tap.x - lastTap.x, tap.y - lastTap.y) < DOUBLE_TAP_MAX_DISTANCE
    ) {
      toggleZoom(tap.x, tap.y)
      lastTapRef.current = null
    } else {
      lastTapRef.current = tap
    }
  }

  function handleDoubleClick(event: MouseEvent<HTMLDivElement>) {
    toggleZoom(event.clientX, event.clientY)
  }

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open) setZoomed(false)
      }}
    >
      <Dialog.Trigger
        aria-label={`View larger image: ${alt}`}
        className="bv-well block w-full cursor-zoom-in overflow-hidden outline-none transition-[translate,box-shadow] duration-(--duration-180) ease-(--easing-standard) focus-visible:ring-3 focus-visible:ring-ring/50 [@media(hover:hover)]:hover:translate-y-(--lift-distance) [@media(hover:hover)]:hover:shadow-raised"
      >
        <Image src={src} width={width} height={height} sizes={sizes} alt="" className="h-auto w-full" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/10 transition-opacity duration-(--duration-180) data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-(--gutter)">
          <Dialog.Popup className="flex max-h-full max-w-full flex-col items-end gap-3 outline-none transition-opacity duration-(--duration-180) data-ending-style:opacity-0 data-starting-style:opacity-0">
            <Dialog.Title className="sr-only">{alt}</Dialog.Title>
            <TransformWrapper
              ref={transformRef}
              minScale={1}
              maxScale={4}
              doubleClick={{ disabled: true }}
              zoomAnimation={{ animationTime }}
              onTransform={(_ref, state) => setZoomed(state.scale > 1.01)}
            >
              <TransformComponent
                wrapperStyle={{ overflow: "visible", touchAction: "none" }}
                wrapperProps={{
                  onTouchStart: handleTouchStart,
                  onTouchEnd: handleTouchEnd,
                  onDoubleClick: handleDoubleClick,
                }}
              >
                <Image
                  src={src}
                  width={width}
                  height={height}
                  alt={alt}
                  sizes="100vw"
                  className="h-auto max-h-[calc(100svh-var(--gutter)*2-var(--spacing)*14)] w-auto max-w-full rounded-sm border border-(--border-media) object-contain shadow-raised"
                />
              </TransformComponent>
            </TransformWrapper>
            <Dialog.Close
              data-zoomed={zoomed || undefined}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-muted px-4 text-sm font-medium text-foreground outline-none transition-opacity duration-(--duration-180) focus-visible:ring-3 focus-visible:ring-ring/50 data-zoomed:pointer-events-none data-zoomed:opacity-0 min-[1100px]:order-first"
            >
              <X className="size-4" aria-hidden="true" />
              Close
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
