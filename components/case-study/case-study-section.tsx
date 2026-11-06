import type { CSSProperties } from "react"
import { MediaCaption, MediaFrame } from "@/components/case-study/case-study-media"
import { CaseStudyVideo } from "@/components/case-study/case-study-video"
import type {
  CaseStudyBlock,
  CaseStudyPairItem,
  CaseStudySection as CaseStudySectionData,
} from "@/lib/case-studies/types"

const PAIR_SIZES = "(min-width: 1100px) 35vw, (min-width: 640px) 50vw, 100vw"

function aspectRatio(item: CaseStudyPairItem) {
  return item.width && item.height ? item.width / item.height : 1
}

function isPortrait(item: CaseStudyPairItem) {
  return Boolean(item.width && item.height && item.height > item.width)
}

export function CaseStudySection({ id, eyebrow, heading, blocks }: CaseStudySectionData) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="flex scroll-mt-(--section-gap) flex-col min-[1100px]:scroll-mt-(--header-clearance) gap-6">
      <div className="flex flex-col gap-2">
        <p className="bv-eyebrow text-muted-foreground">{eyebrow}</p>
        <h2 id={`${id}-heading`} className="text-title text-balance">
          {heading}
        </h2>
      </div>
      <div className="flex flex-col gap-4">
        {blocks.map((block, index) => (
          <CaseStudyBlockContent key={index} block={block} />
        ))}
      </div>
    </section>
  )
}

function CaseStudyBlockContent({ block }: { block: CaseStudyBlock }) {
  switch (block.type) {
    case "subheading":
      return <h3 className="pt-4 text-body">{block.text}</h3>
    case "paragraph":
      return <p className="max-w-prose text-foreground-soft text-pretty">{block.text}</p>
    case "list":
      return (
        <ul className="flex max-w-prose list-disc flex-col gap-3 pl-5 text-foreground-soft marker:text-border">
          {block.items.map((item, index) => (
            <li key={index}>
              {item.lead ? (
                <>
                  <strong className="font-semibold text-foreground">{item.lead}</strong>{" "}
                </>
              ) : null}
              {item.text}
            </li>
          ))}
        </ul>
      )
    case "image":
      return (
        <figure className="flex flex-col gap-3 py-4">
          <MediaFrame media={block} sizes="(min-width: 1100px) 70vw, 100vw" />
          <MediaCaption caption={block.caption} tag={block.tag} />
        </figure>
      )
    case "imagePair": {
      const [first, second] = block.items
      const bothPortrait = isPortrait(first) && isPortrait(second)
      const pairStyle = {
        "--pair-cols": `minmax(0, ${aspectRatio(first)}fr) minmax(0, ${aspectRatio(second)}fr)`,
      } as CSSProperties
      return (
        <figure className="flex flex-col gap-3 py-4">
          <div
            style={pairStyle}
            className={
              bothPortrait
                ? "grid grid-cols-(--pair-cols) items-start gap-4"
                : "grid items-start gap-4 sm:grid-cols-(--pair-cols)"
            }
          >
            {block.items.map((item, index) => (
              <div key={index} className="flex flex-col gap-2">
                {item.label ? <p className="bv-eyebrow text-muted-foreground">{item.label}</p> : null}
                {"type" in item && item.type === "video" ? (
                  <CaseStudyVideo
                    label={item.description}
                    src={item.src}
                    poster={item.poster}
                    width={item.width}
                    height={item.height}
                    sizes={PAIR_SIZES}
                  />
                ) : (
                  <MediaFrame media={item} sizes={PAIR_SIZES} />
                )}
              </div>
            ))}
          </div>
          <MediaCaption caption={block.caption} tag={block.tag} />
        </figure>
      )
    }
    case "imageRow":
      return (
        <figure className="flex flex-col gap-3 py-4">
          <div
            role="region"
            aria-label={block.caption ?? "Image sequence"}
            tabIndex={0}
            className="-mx-(--gutter) flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pb-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:mx-0 sm:grid sm:auto-cols-fr sm:grid-flow-col sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {block.items.map((item, index) => (
              <div key={index} className="flex shrink-0 basis-3/4 snap-start flex-col gap-2 sm:basis-auto">
                <MediaFrame media={item} sizes="(min-width: 1100px) 25vw, (min-width: 640px) 33vw, 75vw" />
                {item.caption ? <p className="text-small text-muted-foreground text-pretty">{item.caption}</p> : null}
              </div>
            ))}
          </div>
          <MediaCaption caption={block.caption} tag={block.tag} />
        </figure>
      )
    case "video":
      return (
        <figure className="flex flex-col gap-3 py-4">
          <CaseStudyVideo
            label={block.label}
            src={block.src}
            poster={block.poster}
            width={block.width}
            height={block.height}
            stills={block.stills}
          />
          <MediaCaption caption={block.caption} tag={block.tag} />
        </figure>
      )
    case "quote":
      return (
        <figure className="my-4 max-w-prose border-l-2 border-highlight py-1 pl-6">
          <blockquote className="font-heading text-title text-foreground text-pretty">&ldquo;{block.text}&rdquo;</blockquote>
          {block.attribution ? (
            <figcaption className="pt-3 text-small text-muted-foreground">&mdash; {block.attribution}</figcaption>
          ) : null}
        </figure>
      )
    case "metric":
      return (
        <div className="flex flex-col gap-1 py-2">
          <p className="font-heading text-hero leading-tight text-primary">{block.value}</p>
          <p className="max-w-prose text-small text-foreground-soft text-pretty">{block.label}</p>
        </div>
      )
  }
}
