import Image from "next/image"
import type { ReactNode } from "react"

import { BoardVideo, SpotifyPlayer } from "@/components/about/board-media"
import { PendulumBoard } from "@/components/about/pendulum-board"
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

// The pin sits on the print, near the top, like a pin pushed through a photo.
// Its centre is the point the print swings from (--pin-pivot).
function Pin() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-(--pin-pivot) left-1/2 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pin shadow-pin"
    >
      <span className="absolute top-0.5 left-1 size-1.5 rounded-full bg-pin-highlight" />
    </span>
  )
}

// Holds a swinging print and its pin. The wrapper never turns, so the pin
// stays fixed while the print swings beneath it.
function Pinned({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <Pin />
    </div>
  )
}

const printClass = "bv-pendulum relative rounded-(--radius-print) bg-card p-2 shadow-raised"

function BoardEntry({ item }: { item: BoardItem }) {
  if (item.kind === "note") {
    return (
      <Pinned>
        <div className="bv-card bv-pendulum relative p-6 pt-12">
          <p className="text-foreground-soft text-pretty">{item.caption}</p>
        </div>
      </Pinned>
    )
  }

  if (item.kind === "audio") {
    return (
      <Pinned>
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
      <Pinned>
        <figure className={cn(printClass, "p-3 pb-4")}>
          <div className="relative overflow-hidden">
            <Image
              src={item.src}
              width={item.width}
              height={item.height}
              sizes={imageSizes(item)}
              alt={item.alt}
              className="h-auto w-full"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-br from-(--shadow-highlight)/25 to-transparent to-50%"
            />
          </div>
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
        <Pinned>
          <div className={printClass}>
            <div className={cn("relative overflow-hidden", item.crop && cropClass[item.crop])}>
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                sizes={imageSizes(item)}
                alt={item.alt}
                className={cn("h-auto w-full", item.crop && "sm:h-full sm:object-cover")}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-br from-(--shadow-highlight)/25 to-transparent to-50%"
              />
            </div>
          </div>
        </Pinned>
        <figcaption className={captionClass(item)}>{item.caption}</figcaption>
      </figure>
    )
  }

  // The video plays in place with the browser's own controls, and pauses when it scrolls out of view.
  if (item.kind === "video" && item.src && item.poster && item.width && item.height) {
    return (
      <figure className="flex flex-col gap-3">
        <Pinned>
          <div className={printClass}>
            <BoardVideo
              src={item.src}
              poster={item.poster}
              width={item.width}
              height={item.height}
              label={item.alt}
            />
          </div>
        </Pinned>
        <figcaption className={captionClass(item)}>{item.caption}</figcaption>
      </figure>
    )
  }

  return (
    <figure className="flex flex-col gap-3">
      <Pinned>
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
        {boardItems.map((item) => (
          <ScrollReveal
            as="li"
            key={item.id}
            className={cn(
              "bv-reveal bv-focus-in bv-focus-sequence self-start",
              mobileSpanClass[item.mobileSpan],
              colStartClass[item.colStart],
              colSpanClass[item.colSpan],
              item.rowSpan === 2 && "sm:row-span-2",
            )}
          >
            <BoardEntry item={item} />
          </ScrollReveal>
        ))}
      </ul>
    </PendulumBoard>
  )
}
