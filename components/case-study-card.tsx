import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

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
}: CaseStudyCardProps) {
  const visibleTags = tags.slice(0, 3)
  const visibleMetrics = metrics.slice(0, 3)

  const content = (
    <div className="flex flex-col gap-4 @2xl/card:grid @2xl/card:grid-cols-[3fr_2fr]">
      <div className="bv-well relative aspect-4/3 overflow-hidden @2xl/card:order-last @2xl/card:self-start">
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
          <h3 className="text-title text-pretty">{title}</h3>
          <p className="text-small text-foreground-soft text-pretty @2xl/card:line-clamp-2">{description}</p>
        </div>

        {visibleMetrics.length > 0 ? (
          <dl className="flex flex-col @xs:grid @xs:auto-cols-fr @xs:grid-flow-col @xs:grid-rows-[auto_auto]">
            {visibleMetrics.map((metric, index) => (
              <div
                key={`${index}-${metric.label}`}
                className="flex min-w-0 flex-row-reverse items-baseline justify-end gap-3 border-t border-border py-3 first:border-t-0 first:pt-0 last:pb-0 @xs:row-span-2 @xs:grid @xs:grid-rows-subgrid @xs:justify-start @xs:gap-1 @xs:border-t-0 @xs:border-l @xs:px-3 @xs:py-0 @xs:first:border-l-0 @xs:first:pl-0 @xs:last:pr-0"
              >
                <dt className="min-w-0 text-tag uppercase tracking-(--eyebrow-tracking) text-muted-foreground @xs:row-start-2 @xs:self-start">
                  {metric.label}
                </dt>
                <dd className="min-w-0 break-words font-heading text-stat leading-tight text-primary @xs:row-start-1 @xs:self-baseline">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </div>
  )

  if (comingSoon || !href) {
    return <div className={cardClassName}>{content}</div>
  }

  return (
    <Link href={href} className={cardClassName}>
      {content}
    </Link>
  )
}
