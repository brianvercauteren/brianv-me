import Image from "next/image"
import type { CaseStudyBlock, CaseStudySection as CaseStudySectionData } from "@/lib/case-studies/types"

export function CaseStudySection({ id, eyebrow, heading, blocks }: CaseStudySectionData) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="flex scroll-mt-(--header-clearance) flex-col gap-6">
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
        <figure className="flex flex-col gap-3 pt-2">
          {block.src && block.width && block.height ? (
            <div className="bv-well overflow-hidden">
              <Image
                src={block.src}
                width={block.width}
                height={block.height}
                alt={block.alt}
                sizes="(min-width: 1100px) 70vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          ) : (
            <div className="bv-well aspect-16/10" aria-hidden="true" />
          )}
          {block.caption ? (
            <figcaption className="text-small text-muted-foreground text-pretty">{block.caption}</figcaption>
          ) : null}
        </figure>
      )
  }
}
