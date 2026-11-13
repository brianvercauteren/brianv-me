import Image from "next/image"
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

const aspectClass: Record<BoardAspect, string> = {
  "3/4": "aspect-3/4",
  "3/2": "aspect-3/2",
  "1/1": "aspect-square",
  "4/3": "aspect-4/3",
  "9/16": "aspect-9/16",
}

const nudgeClass: Record<BoardItem["nudge"], string> = {
  up: "sm:-translate-y-8",
  down: "sm:translate-y-8",
  none: "",
}

function tiltClass(item: BoardItem) {
  if (item.tilt === "none") return ""
  if (item.lead)
    return item.tilt === "left"
      ? "-rotate-(--tilt-sm) sm:-rotate-(--tilt-lg)"
      : "rotate-(--tilt-sm) sm:rotate-(--tilt-lg)"
  return item.tilt === "left" ? "-rotate-(--tilt-sm)" : "rotate-(--tilt-sm)"
}

function spansBothMobileColumns(item: BoardItem) {
  return item.lead || item.kind === "video" || item.kind === "audio" || item.kind === "note"
}

function captionClass(item: BoardItem) {
  return cn("text-small text-pretty", item.lead ? "text-foreground-soft" : "text-muted-foreground")
}

function BoardEntry({ item }: { item: BoardItem }) {
  if (item.kind === "note") {
    return (
      <div className="bv-card p-6">
        <p className="text-foreground-soft text-pretty">{item.caption}</p>
      </div>
    )
  }

  if (item.kind === "audio") {
    return (
      <div className="bv-card flex flex-col gap-3 p-6">
        <p className="text-foreground-soft">[Spotify player]</p>
        <p className={captionClass(item)}>{item.caption}</p>
      </div>
    )
  }

  if (item.kind === "photo" && item.src && item.width && item.height) {
    return (
      <figure className="flex flex-col gap-3">
        <div className="bv-well overflow-hidden">
          <Image
            src={item.src}
            width={item.width}
            height={item.height}
            sizes="(min-width: 1100px) 380px, (min-width: 640px) 50vw, 100vw"
            alt={item.alt}
            className="h-auto w-full"
          />
        </div>
        <figcaption className={captionClass(item)}>{item.caption}</figcaption>
      </figure>
    )
  }

  return (
    <figure className="flex flex-col gap-3">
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
      <figcaption className={captionClass(item)}>{item.caption}</figcaption>
    </figure>
  )
}

export function AboutBoard() {
  return (
    <section
      aria-label="Scrapbook"
      className="pb-(--section-gap) min-[1100px]:pt-(--header-clearance)"
    >
      <ul className="grid grid-cols-2 max-sm:grid-flow-row-dense gap-x-4 gap-y-8 sm:grid-cols-6 sm:gap-x-6 sm:gap-y-12">
        {boardItems.map((item) => (
          <li
            key={item.id}
            className={cn(
              "max-sm:px-3 sm:self-start",
              spansBothMobileColumns(item) ? "col-span-2" : "col-span-1",
              colStartClass[item.colStart],
              colSpanClass[item.colSpan],
              nudgeClass[item.nudge],
              tiltClass(item),
            )}
          >
            <BoardEntry item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}
