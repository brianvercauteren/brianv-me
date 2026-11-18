import { useId } from "react"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import type { CaseStudyBackdrop } from "@/lib/case-studies/types"

export type CaseStudyMetric = {
  value: string
  label: string
}

export type CaseStudyCardProps = {
  tags: string[]
  title: string
  description: string
  metrics?: CaseStudyMetric[]
  image?: { src: string; alt: string }
  href?: string
  comingSoon?: boolean
  backdrop?: CaseStudyBackdrop
}

const cardClassName = "bv-card @container/card block p-4"

export function CaseStudyCard({
  tags,
  title,
  description,
  metrics = [],
  image,
  href,
  comingSoon = false,
  backdrop,
}: CaseStudyCardProps) {
  const titleId = useId()
  const visibleTags = tags.slice(0, 3)
  const visibleMetrics = metrics.slice(0, 3)

  const content = (
    <div className="flex flex-col gap-4 @2xl/card:grid @2xl/card:grid-cols-[3fr_2fr]">
      <div
        className={`${backdrop ? "bv-backdrop" : "bv-well"} relative aspect-4/3 overflow-hidden @2xl/card:order-last @2xl/card:self-start`}
        data-backdrop={backdrop?.color}
      >
        {image ? (
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : null}
      </div>

      <div className="@container flex min-w-0 flex-col gap-4">
        {comingSoon ? (
          <div className="flex flex-wrap gap-2">
            <Badge variant="muted">Coming soon</Badge>
          </div>
        ) : visibleTags.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label="Tags">
            {visibleTags.map((tag, index) => (
              <li key={`${index}-${tag}`}>
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="flex flex-col gap-1">
          <h3 id={titleId} className="text-title text-pretty">
            {title}
          </h3>
          <p className="text-small text-foreground-soft text-pretty @2xl/card:line-clamp-2">{description}</p>
        </div>

        {visibleMetrics.length > 0 ? (
          <ul className="flex flex-col @stats:grid @stats:auto-cols-fr @stats:grid-flow-col @stats:grid-rows-[auto_auto]">
            {visibleMetrics.map((metric, index) => (
              <li
                key={`${index}-${metric.label}`}
                className="flex min-w-0 items-baseline gap-3 border-t border-border py-3 first:border-t-0 first:pt-0 last:pb-0 @stats:row-span-2 @stats:grid @stats:grid-rows-subgrid @stats:justify-start @stats:gap-1 @stats:border-t-0 @stats:border-l @stats:px-3 @stats:py-0 @stats:first:border-l-0 @stats:first:pl-0 @stats:last:pr-0"
              >
                <p className="min-w-0 break-words font-heading text-stat leading-tight text-primary @stats:self-baseline">
                  {metric.value}
                </p>
                <p className="min-w-0 text-tag uppercase tracking-(--eyebrow-tracking) text-muted-foreground @stats:self-start">
                  {metric.label}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  )

  if (comingSoon || !href) {
    return <div className={cardClassName}>{content}</div>
  }

  return (
    <Link href={href} className={cardClassName} aria-labelledby={titleId}>
      {content}
    </Link>
  )
}
