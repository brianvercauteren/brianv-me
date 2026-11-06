import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import type { CaseStudyMedia } from "@/lib/case-studies/types"

export function MediaFrame({ media, sizes }: { media: CaseStudyMedia; sizes: string }) {
  if (media.src && media.width && media.height) {
    return (
      <div className="bv-well shadow-rest overflow-hidden">
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          alt={media.alt}
          sizes={sizes}
          className="h-auto w-full"
        />
      </div>
    )
  }

  return <div className="bv-well aspect-16/10" aria-hidden="true" />
}

export function MediaCaption({ caption, tag }: { caption?: string; tag?: string }) {
  if (!caption && !tag) return null

  return (
    <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 text-small text-muted-foreground text-pretty">
      {tag ? <Badge>{tag}</Badge> : null}
      {caption ? <span>{caption}</span> : null}
    </figcaption>
  )
}
