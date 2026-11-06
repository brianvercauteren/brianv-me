"use client"

import Image from "next/image"
import { Dialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"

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
  return (
    <Dialog.Root>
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
            <Image
              src={src}
              width={width}
              height={height}
              alt={alt}
              sizes="100vw"
              className="h-auto max-h-[calc(100svh-var(--gutter)*2-var(--spacing)*14)] w-auto max-w-full rounded-sm border border-(--border-media) object-contain shadow-raised"
            />
            <Dialog.Close className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-muted px-4 text-sm font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 min-[1100px]:order-first">
              <X className="size-4" aria-hidden="true" />
              Close
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
