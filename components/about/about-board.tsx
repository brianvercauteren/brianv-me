import Image from "next/image"
import type { ReactNode } from "react"
import { Play } from "lucide-react"

import { SpotifyPlayer } from "@/components/about/board-media"
import { PendulumBoard } from "@/components/about/pendulum-board"
import { MediaLightbox } from "@/components/case-study/media-lightbox"
import { Lightbox, LightboxContent, LightboxTrigger, LightboxVideo } from "@/components/lightbox"
import { ScrollReveal } from "@/components/scroll-reveal"
import { boardItems, type BoardAspect, type BoardColumn, type BoardItem } from "@/lib/about"
import { cn } from "@/lib/utils"

const colStartClass: Record<BoardColumn, string> = {
  1: "sm:col-start-1",
  2: "sm:col-start-2",
  3: "sm:col-start-3",
  4: "sm:col-start-4",
  5: "sm:col-start-5",
  6: "sm:col-start-6",
}

const colSpanClass: Record<BoardColumn, string> = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
  5: "sm:col-span-5",
  6: "sm:col-span-6",
}

const mobileSpanClass: Record<BoardItem["mobileSpan"], string> = {
  1: "col-span-1",
  2: "col-span-2",
}

const aspectClass: Record<BoardAspect, string> = {
  "3/4": "aspect-3/4",
  "3/2": "aspect-3/2",
  "1/1": "aspect-square",
  "4/3": "aspect-4/3",
  "9/16": "aspect-9/16",
  "2/1": "aspect-2/1",
}

// The cropped shape applies from sm up; on phones the photo keeps its own shape.
const cropClass: Record<BoardAspect, string> = {
  "3/4": "sm:aspect-3/4",
  "3/2": "sm:aspect-3/2",
  "1/1": "sm:aspect-square",
  "4/3": "sm:aspect-4/3",
  "9/16": "sm:aspect-9/16",
  "2/1": "sm:aspect-2/1",
}

// Rough rendered width, so the browser picks a suitably sized file.
function imageSizes(item: BoardItem) {
  const desktop = item.colSpan >= 5 ? "760px" : item.colSpan >= 3 ? "500px" : "240px"
  const tablet = item.colSpan >= 5 ? "100vw" : item.colSpan >= 3 ? "66vw" : "33vw"
  const phone = item.mobileSpan === 2 ? "100vw" : "50vw"
  return `(min-width: 1100px) ${desktop}, (min-width: 640px) ${tablet}, ${phone}`
}

function captionClass(item: BoardItem) {
  return cn("text-small text-pretty", item.lead ? "text-foreground-soft" : "text-muted-foreground")
}

// Pin colors cycle through five in board order, so no color lines up down a
// column in the 2- or 3-column grid.
const pinColorClass = {
  1: { head: "bg-pin-1", glint: "bg-pin-1-highlight" },
  2: { head: "bg-pin-2", glint: "bg-pin-2-highlight" },
  3: { head: "bg-pin-3", glint: "bg-pin-3-highlight" },
  4: { head: "bg-pin-4", glint: "bg-pin-4-highlight" },
  5: { head: "bg-pin-5", glint: "bg-pin-5-highlight" },
} as const

// The pin sits on the print, near the top, like a pin pushed through a photo.
// Its centre is the point the print swings from (--pin-pivot).
function Pin({ index }: { index: number }) {
  const color = pinColorClass[((index % 5) + 1) as keyof typeof pinColorClass]
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bv-pin pointer-events-none absolute top-(--pin-pivot) left-1/2 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-pin",
        color.head,
      )}
    >
      <span className={cn("absolute top-0.5 left-1 size-1.5 rounded-full", color.glint)} />
    </span>
  )
}

// Holds a swinging print and its pin. The wrapper never turns, so the pin
// stays fixed while the print swings beneath it.
function Pinned({ index, children }: { index: number; children: ReactNode }) {
  return (
    <div className="bv-pin-press relative">
      {children}
      <Pin index={index} />
    </div>
  )
}

const printClass = "bv-pendulum relative rounded-(--radius-print) bg-card p-2 shadow-raised"

// The photo inside a print opens the lightbox. A tap opens it; a cursor
// passing over still swings the print (taps on buttons never nudge it).
const printTriggerClass =
  "relative block w-full overflow-hidden"

function Gloss() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-linear-to-br from-(--shadow-highlight)/25 to-transparent to-50%"
    />
  )
}

function BoardEntry({ item, index }: { item: BoardItem; index: number }) {
  if (item.kind === "note") {
    return (
      <Pinned index={index}>
        <div className="bv-card bv-pendulum relative p-6 pt-12">
          <p className="text-foreground-soft text-pretty">{item.caption}</p>
        </div>
      </Pinned>
    )
  }

  if (item.kind === "audio") {
    return (
      <Pinned index={index}>
        <div className="bv-card bv-pendulum relative flex flex-col gap-3 p-6 pt-12">
          {item.embedUrl ? (
            <SpotifyPlayer embedUrl={item.embedUrl} title={item.embedTitle ?? "Audio player"} />
          ) : null}
          <p className={captionClass(item)}>{item.caption}</p>
        </div>
      </Pinned>
    )
  }

  // An instant-camera print: a wider paper border, with the caption written on the bottom margin.
  if (item.kind === "photo" && item.polaroid && item.src && item.width && item.height) {
    return (
      <Pinned index={index}>
        <figure className={cn(printClass, "p-3 pb-4")}>
          <MediaLightbox
            src={item.src}
            width={item.width}
            height={item.height}
            alt={item.alt}
            sizes={imageSizes(item)}
            triggerClassName={cn(printTriggerClass, "cursor-zoom-in")}
          >
            <Image
              src={item.src}
              width={item.width}
              height={item.height}
              sizes={imageSizes(item)}
              alt=""
              className="h-auto w-full"
            />
            <Gloss />
          </MediaLightbox>
          <figcaption className="px-1 pt-3 text-center text-small text-balance text-foreground-soft">
            {item.caption}
          </figcaption>
        </figure>
      </Pinned>
    )
  }

  if (item.kind === "photo" && item.src && item.width && item.height) {
    return (
      <figure className="flex flex-col gap-3">
        <Pinned index={index}>
          <div className={printClass}>
            <MediaLightbox
              src={item.src}
              width={item.width}
              height={item.height}
              alt={item.alt}
              sizes={imageSizes(item)}
              triggerClassName={cn(printTriggerClass, "cursor-zoom-in", item.crop && cropClass[item.crop])}
            >
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                sizes={imageSizes(item)}
                alt=""
                className={cn("h-auto w-full", item.crop && "sm:h-full sm:object-cover")}
              />
              <Gloss />
            </MediaLightbox>
          </div>
        </Pinned>
        <figcaption className={captionClass(item)}>{item.caption}</figcaption>
      </figure>
    )
  }

  // The poster shows on the board with a play button. Pressing it opens the
  // video in the lightbox, where it plays with sound and the browser's own
  // controls. Closing the lightbox stops it.
  if (item.kind === "video" && item.src && item.poster && item.width && item.height) {
    return (
      <figure className="flex flex-col gap-3">
        <Pinned index={index}>
          <div className={printClass}>
            <Lightbox>
              <LightboxTrigger
                aria-label={`Play video: ${item.label ?? item.alt}`}
                className={cn(printTriggerClass, "group cursor-pointer")}
              >
                <Image
                  src={item.poster}
                  width={item.width}
                  height={item.height}
                  sizes={imageSizes(item)}
                  alt=""
                  className="h-auto w-full"
                />
                <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex size-14 items-center justify-center rounded-full border border-border bg-background/70 text-foreground shadow-rest backdrop-blur-md transition-colors duration-(--duration-180) group-hover:bg-muted">
                    <Play className="size-5 fill-current" />
                  </span>
                </span>
              </LightboxTrigger>
              <LightboxContent title={item.alt}>
                <LightboxVideo
                  src={item.src}
                  poster={item.poster}
                  width={item.width}
                  height={item.height}
                  label={item.alt}
                />
              </LightboxContent>
            </Lightbox>
          </div>
        </Pinned>
        <figcaption className={captionClass(item)}>{item.caption}</figcaption>
      </figure>
    )
  }

  return (
    <figure className="flex flex-col gap-3">
      <Pinned index={index}>
        <div className={printClass}>
          <div
            role="img"
            aria-label={item.alt}
            className={cn(
              "bv-well flex items-center justify-center",
              item.aspect ? aspectClass[item.aspect] : "aspect-3/2",
            )}
          >
            <span aria-hidden="true" className="bv-eyebrow text-muted-foreground">
              {item.kind}
            </span>
          </div>
        </div>
      </Pinned>
      <figcaption className={captionClass(item)}>{item.caption}</figcaption>
    </figure>
  )
}

export function AboutBoard() {
  return (
    <PendulumBoard
      aria-label="Scrapbook"
      className="pb-(--section-gap) min-[1100px]:pt-(--header-clearance)"
    >
      <ul className="grid grid-cols-2 pt-2 gap-x-4 gap-y-8 max-sm:grid-flow-row-dense sm:grid-cols-6 sm:gap-x-6 sm:gap-y-10">
        {boardItems.map((item, index) => (
          <ScrollReveal
            as="li"
            key={item.id}
            className={cn(
              "bv-pin-in self-start",
              mobileSpanClass[item.mobileSpan],
              colStartClass[item.colStart],
              colSpanClass[item.colSpan],
              item.rowSpan === 2 && "sm:row-span-2",
            )}
          >
            <BoardEntry item={item} index={index} />
          </ScrollReveal>
        ))}
      </ul>
    </PendulumBoard>
  )
}
