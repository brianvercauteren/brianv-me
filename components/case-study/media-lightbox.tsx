"use client"

import { useRef, useState, type MouseEvent, type ReactNode, type TouchEvent } from "react"
import Image from "next/image"
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from "react-zoom-pan-pinch"
import {
  Lightbox,
  LightboxContent,
  LightboxTrigger,
  lightboxMediaClass,
  lightboxMediaStyle,
} from "@/components/lightbox"
import { useReducedMotion } from "@/lib/use-reduced-motion"

const TRIGGER_CLASS =
  "bv-well block w-full cursor-zoom-in overflow-hidden outline-none transition-[translate,box-shadow] duration-(--duration-180) ease-(--easing-standard) focus-visible:ring-3 focus-visible:ring-ring/50 [@media(hover:hover)]:hover:translate-y-(--lift-distance) [@media(hover:hover)]:hover:shadow-raised"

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
  triggerClassName = TRIGGER_CLASS,
  children,
}: {
  src: string
  width: number
  height: number
  alt: string
  sizes: string
  // A trigger with its own look, e.g. a print on the About board. Children replace the default thumbnail.
  triggerClassName?: string
  children?: ReactNode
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
    <Lightbox
      onOpenChange={(open) => {
        if (!open) setZoomed(false)
      }}
    >
      <LightboxTrigger aria-label={`View larger image: ${alt}`} className={triggerClassName}>
        {children ?? <Image src={src} width={width} height={height} sizes={sizes} alt="" className="h-auto w-full" />}
      </LightboxTrigger>
      <LightboxContent title={alt} closeHidden={zoomed}>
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
              style={lightboxMediaStyle(width, height)}
              className={`${lightboxMediaClass} rounded-sm border border-(--border-media) object-contain shadow-raised`}
            />
          </TransformComponent>
        </TransformWrapper>
      </LightboxContent>
    </Lightbox>
  )
}
