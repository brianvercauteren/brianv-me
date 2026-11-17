"use client"

import type { CSSProperties, ReactNode } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { X } from "lucide-react"

/**
 * The site's lightbox, shared by case study media and the About board.
 * Wrap a trigger and <LightboxContent> in <Lightbox>.
 */
export const Lightbox = Dialog.Root
export const LightboxTrigger = Dialog.Trigger

/**
 * Sizes media to the largest box the lightbox allows, by width or by height,
 * whichever runs out first, and never past the file's own pixels. Tall phone
 * screens are sized by height. Pair with lightboxMediaClass.
 */
export function lightboxMediaStyle(width: number, height: number) {
  return { "--media-ratio": width / height, "--media-width": `${width}px` } as CSSProperties
}

export const lightboxMediaClass =
  "aspect-(--media-ratio) h-auto w-[min(var(--lightbox-width),var(--lightbox-height)*var(--media-ratio),var(--media-width))]"

// The space media can fill. Below 1100px the close button sits below the
// media, centered, so it takes height; from 1100px it sits beside it, so it
// takes width. On phones the toolbar band below keeps the close button clear
// of mobile Safari's floating toolbar, which covers the bottom of the screen.
// iOS 26 Safari reports the whole
// screen as the viewport (100svh), yet starts fixed layers below the status
// bar and draws its toolbar on top, hiding about 150px at the bottom. Touch
// screens below 1100px keep that band clear so the media is always in full view.
// In portrait on those screens the band is smaller (24 units), and the height
// limit starts from 100lvh, the room the Viewport really has, then subtracts
// exactly what the Viewport's padding takes (top: --gutter plus the top inset;
// bottom: --gutter plus the band) plus the close row, so the band is not
// counted twice. The media and close button are centered together as a group.
// A phone turned sideways (the landscape query below: narrow, touch, short)
// uses the 1100px layout with no toolbar band. There --gutter grows to the side
// safe-area inset, so top and bottom space come from --spacing plus the top and
// bottom insets instead, and the media is sized by height.
const lightboxSpace =
  "[--lightbox-toolbar:0px] max-[1099px]:pointer-coarse:[--lightbox-toolbar:calc(var(--spacing)*36)] [--lightbox-width:calc(100vw-var(--gutter)*2)] [--lightbox-height:calc(100svh-var(--gutter)*2-var(--spacing)*14-var(--lightbox-toolbar))] min-[1100px]:[--lightbox-width:calc(100vw-var(--gutter)*2-var(--spacing)*28)] min-[1100px]:[--lightbox-height:calc(100svh-var(--gutter)*2)] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:portrait)]:[--lightbox-toolbar:calc(var(--spacing)*24)] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:portrait)]:[--lightbox-height:calc(100lvh-var(--gutter)*2-env(safe-area-inset-top)-var(--lightbox-toolbar)-var(--spacing)*14)] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:landscape)_and_(max-height:500px)]:[--lightbox-toolbar:0px] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:landscape)_and_(max-height:500px)]:[--lightbox-width:calc(100vw-var(--gutter)*2-var(--spacing)*28)] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:landscape)_and_(max-height:500px)]:[--lightbox-height:calc(100svh-var(--spacing)*12-env(safe-area-inset-top)-env(safe-area-inset-bottom))]"

export function LightboxContent({
  title,
  closeHidden = false,
  children,
}: {
  title: string
  // Hides the close button while the media is zoomed, so it doesn't sit on top of it.
  closeHidden?: boolean
  children: ReactNode
}) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-50 bg-foreground/10 transition-opacity duration-(--duration-180) data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs" />
      <Dialog.Viewport
        className={`${lightboxSpace} fixed inset-0 z-50 flex items-center justify-center p-(--gutter) pb-[calc(var(--gutter)+var(--lightbox-toolbar))] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:portrait)]:pt-[calc(var(--gutter)+env(safe-area-inset-top))] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:landscape)_and_(max-height:500px)]:pt-[calc(var(--spacing)*6+env(safe-area-inset-top))] [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:landscape)_and_(max-height:500px)]:pb-[calc(var(--spacing)*6+env(safe-area-inset-bottom))]`}
      >
        <Dialog.Popup
          className="flex max-h-full max-w-full flex-col items-center gap-3 outline-none transition-opacity duration-(--duration-180) data-ending-style:opacity-0 data-starting-style:opacity-0 min-[1100px]:flex-row min-[1100px]:items-start [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:landscape)_and_(max-height:500px)]:flex-row [@media(max-width:1099px)_and_(pointer:coarse)_and_(orientation:landscape)_and_(max-height:500px)]:items-start"
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Close
            data-hidden={closeHidden || undefined}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-muted px-4 text-sm font-medium text-foreground outline-none transition-opacity duration-(--duration-180) focus-visible:ring-3 focus-visible:ring-ring/50 data-hidden:pointer-events-none data-hidden:opacity-0 order-last"
          >
            <X className="size-4" aria-hidden="true" />
            Close
          </Dialog.Close>
          {children}
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  )
}

/**
 * A video playing in the lightbox with the browser's own controls. It starts
 * as soon as the lightbox opens (the visitor's press counts as permission to
 * play), and stops when the lightbox closes and it unmounts.
 */
export function LightboxVideo({
  src,
  poster,
  width,
  height,
  label,
  muted = false,
  loop = false,
  startAt = 0,
}: {
  src: string
  poster?: string
  width: number
  height: number
  label: string
  muted?: boolean
  loop?: boolean
  // Seconds in, so a loop that was already playing on the page carries on from the same frame.
  startAt?: number
}) {
  return (
    <video
      src={src}
      poster={poster}
      width={width}
      height={height}
      controls
      autoPlay
      playsInline
      muted={muted}
      loop={loop}
      aria-label={label}
      onLoadedMetadata={(event) => {
        if (startAt > 0) event.currentTarget.currentTime = startAt
      }}
      style={lightboxMediaStyle(width, height)}
      className={`${lightboxMediaClass} rounded-sm border border-(--border-media) shadow-raised`}
    />
  )
}
