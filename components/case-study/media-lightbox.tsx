"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch"
import { useReducedMotion } from "@/lib/use-reduced-motion"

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
              minScale={1}
              maxScale={4}
              doubleClick={{ mode: "toggle", step: 1, animationTime }}
              zoomAnimation={{ animationTime }}
              onTransform={(_ref, state) => setZoomed(state.scale > 1.01)}
            >
              <TransformComponent wrapperStyle={{ overflow: "visible", touchAction: "none" }}>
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
