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
  }
}
