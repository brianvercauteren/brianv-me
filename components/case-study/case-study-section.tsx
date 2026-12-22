import type { CSSProperties } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { MediaCaption, MediaFrame } from "@/components/case-study/case-study-media"
import { CaseStudyVideo } from "@/components/case-study/case-study-video"
import { NavStructureDiagram } from "@/components/case-study/nav-structure-diagram"
import { OnboardingCohortsDiagram } from "@/components/case-study/onboarding-cohorts-diagram"
import { OnboardingFunnelDiagram } from "@/components/case-study/onboarding-funnel-diagram"
import { TokenRoles } from "@/components/case-study/token-roles"
import { ScrollReveal } from "@/components/scroll-reveal"
import type {
  CaseStudyBlock,
  CaseStudyPairItem,
  CaseStudySection as CaseStudySectionData,
} from "@/lib/case-studies/types"

const REVEAL = "bv-reveal bv-focus-in bv-focus-sequence bv-focus-plain"
const REVEAL_ITEM = "bv-focus-in bv-reveal-item"

function itemIndex(index: number) {
  return { "--bv-index": index + 1 } as CSSProperties
}

const PAIR_SIZES = "(min-width: 1100px) 35vw, (min-width: 640px) 50vw, 100vw"
const PORTRAIT_PAIR_SIZES = "(min-width: 41rem) 20rem, 50vw"

function aspectRatio(item: CaseStudyPairItem) {
  return item.width && item.height ? item.width / item.height : 1
}

function isPortrait(item: CaseStudyPairItem) {
  return Boolean(item.width && item.height && item.height > item.width)
}

export function CaseStudySection({ id, eyebrow, heading, blocks }: CaseStudySectionData) {
  return (
    <section id={id} className="flex scroll-mt-[calc(var(--header-clearance)-var(--header-height))] flex-col gap-6">
      <ScrollReveal className={`flex flex-col gap-2 ${REVEAL}`}>
        <p className="bv-eyebrow text-muted-foreground">{eyebrow}</p>
        <h2 id={`${id}-heading`} tabIndex={-1} className="text-title text-balance outline-none">
          {heading}
        </h2>
      </ScrollReveal>
      <div className="flex flex-col gap-4">
        {blocks.map((block, index) => (
          <ScrollReveal key={index} className={REVEAL}>
            <CaseStudyBlockContent block={block} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

export function CaseStudyBlockContent({ block, wide = false }: { block: CaseStudyBlock; wide?: boolean }) {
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
    case "outcomes":
      return (
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-8 pt-2 min-[640px]:grid-cols-[repeat(2,minmax(0,1fr))]">
          {block.items.map((item, index) => (
            <li
              key={index}
              className={`flex flex-col gap-1.5 border-t border-border pt-4 ${REVEAL_ITEM}`}
              style={itemIndex(index)}
            >
              <h3 className="font-sans text-body font-semibold text-foreground text-balance">{item.title}</h3>
              <p className="text-small text-foreground-soft text-pretty">{item.text}</p>
            </li>
          ))}
        </ul>
      )
    case "scope":
      return (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 py-2 min-[640px]:grid-cols-[repeat(2,minmax(0,1fr))]">
          {block.columns.map((column, index) => (
            <div
              key={index}
              className={`flex flex-col gap-4 rounded-xl border p-6 ${
                index === 0 ? "border-border bg-card" : "border-dashed border-border bg-muted"
              } ${REVEAL_ITEM}`}
              style={itemIndex(index)}
            >
              <h4 className="bv-eyebrow text-muted-foreground">{column.title}</h4>
              <ul className="flex flex-col gap-2 text-foreground">
                {column.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{item}</li>
                ))}
              </ul>
              {column.note ? (
                <p className="mt-auto text-small text-muted-foreground text-pretty">{column.note}</p>
              ) : null}
            </div>
          ))}
        </div>
      )
    case "image":
      return (
        <figure className="flex flex-col gap-3 py-4">
          <MediaFrame media={block} sizes={wide ? "(min-width: 80rem) 77rem, 100vw" : "(min-width: 1100px) 70vw, 100vw"} />
          <MediaCaption caption={block.caption} tag={block.tag} />
        </figure>
      )
    case "imagePair": {
      const [first, second] = block.items
      const bothPortrait = isPortrait(first) && isPortrait(second)
      // Two phone screens are capped (--portrait-pair-max) so they don't render far larger than life on desktop.
      const pairSizes = bothPortrait
        ? PORTRAIT_PAIR_SIZES
        : wide
          ? "(min-width: 80rem) 38rem, (min-width: 640px) 50vw, 100vw"
          : PAIR_SIZES
      const hasLabels = Boolean(first.label || second.label)
      const pairStyle = {
        "--pair-cols": `minmax(0, ${aspectRatio(first)}fr) minmax(0, ${aspectRatio(second)}fr)`,
      } as CSSProperties
      return (
        <figure className={`flex flex-col gap-3 py-4${bothPortrait ? " w-full max-w-(--portrait-pair-max)" : ""}${bothPortrait && wide ? " mx-auto" : ""}`}>
          <div
            style={pairStyle}
            className={`grid items-start gap-4 ${bothPortrait ? "grid-cols-(--pair-cols)" : "sm:grid-cols-(--pair-cols)"}${hasLabels ? " grid-rows-[auto_auto]" : ""}`}
          >
            {block.items.map((item, index) => {
              const media =
                "type" in item ? (
                  <CaseStudyVideo
                    label={item.description}
                    src={item.src}
                    poster={item.poster}
                    width={item.width}
                    height={item.height}
                    sizes={pairSizes}
                  />
                ) : (
                  <MediaFrame media={item} sizes={pairSizes} />
                )
              return hasLabels ? (
                <div key={index} className={`row-span-2 grid grid-rows-subgrid gap-3 ${REVEAL_ITEM}`} style={itemIndex(index)}>
                  {item.label ? <p className="bv-eyebrow text-muted-foreground">{item.label}</p> : null}
                  <div className="row-start-2">{media}</div>
                </div>
              ) : (
                <div key={index} className={`flex flex-col gap-2 ${REVEAL_ITEM}`} style={itemIndex(index)}>
                  {media}
                </div>
              )
            })}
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
            className="-mx-(--gutter) flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pb-2 focus-visible:-outline-offset-3 sm:mx-0 sm:grid sm:auto-cols-fr sm:grid-flow-col sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {block.items.map((item, index) => (
              <div
                key={index}
                className={`flex shrink-0 basis-3/4 snap-start flex-col gap-2 sm:basis-auto ${REVEAL_ITEM}`}
                style={itemIndex(index)}
              >
                <MediaFrame media={item} sizes={
                    wide
                      ? "(min-width: 80rem) 26rem, (min-width: 640px) 33vw, 75vw"
                      : "(min-width: 1100px) 25vw, (min-width: 640px) 33vw, 75vw"
                  }
                />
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
            {...(wide ? { sizes: "(min-width: 80rem) 77rem, 100vw" } : {})}
          />
          <MediaCaption caption={block.caption} tag={block.tag} />
        </figure>
      )
    case "diagram":
      return (
        <figure className="flex flex-col gap-3 py-4">
          {block.diagram === "cs1-nav-structure" ? <NavStructureDiagram label={block.label} /> : null}
          {block.diagram === "cs4-onboarding-cohorts" ? <OnboardingCohortsDiagram label={block.label} /> : null}
          {block.diagram === "cs4-onboarding-funnel" ? <OnboardingFunnelDiagram label={block.label} /> : null}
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
    case "steps":
      return (
        <figure className="flex flex-col gap-3 py-4 md:gap-4">
          <ol className="flex flex-col gap-2 md:grid md:auto-cols-fr md:grid-flow-col md:gap-8">
            {block.steps.map((step, index) => {
              const isLast = index === block.steps.length - 1
              const transition = block.transitions?.[index]
              return (
                <li key={index} className={`flex flex-col gap-3 md:relative md:gap-2 ${REVEAL_ITEM}`} style={itemIndex(index)}>
                  <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4 shadow-rest md:flex-1">
                    <p className="bv-eyebrow text-muted-foreground">{step.eyebrow}</p>
                    <p className="font-heading text-body text-foreground">{step.title}</p>
                    <p className="text-small text-foreground-soft text-pretty">{step.body}</p>
                    {step.tag ? (
                      <div className="mt-auto">
                        <Badge>{step.tag}</Badge>
                      </div>
                    ) : null}
                  </div>
                  {isLast ? null : (
                    <div className="flex flex-col items-center gap-1 text-center md:hidden">
                      <ArrowDown aria-hidden="true" className="size-4 text-muted-foreground" />
                      {transition ? (
                        <p className="text-tag text-muted-foreground text-pretty">{transition}</p>
                      ) : null}
                    </div>
                  )}
                  {isLast ? null : (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute top-1/2 -right-4 hidden size-4 translate-x-1/2 -translate-y-1/2 text-muted-foreground md:block"
                    />
                  )}
                </li>
              )
            })}
          </ol>
          {block.transitions?.length ? (
            <div className="hidden md:grid md:auto-cols-fr md:grid-flow-col md:gap-8">
              {block.steps.map((_, index) => {
                const isLast = index === block.steps.length - 1
                const transition = isLast ? undefined : block.transitions?.[index]
                return (
                  <div key={index}>
                    {transition ? (
                      <p className="relative left-4 translate-x-1/2 text-center text-tag text-muted-foreground text-pretty">
                        {transition}
                      </p>
                    ) : null}
                  </div>
                )
              })}
            </div>
          ) : null}
          {block.goal ? (
            <p className="rounded-lg bg-muted px-4 py-3 text-center md:rounded-full md:py-2 text-small text-foreground-soft text-pretty">
              {block.goal}
            </p>
          ) : null}
        </figure>
      )
    case "tokenRoles":
      return (
        <TokenRoles
          fromLabel={block.fromLabel}
          toLabel={block.toLabel}
          source={block.source}
          roles={block.roles}
          example={block.example}
          caption={block.caption}
        />
      )
  }
}
