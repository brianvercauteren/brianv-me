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
  href: string
}

export function CaseStudyCard({ tags, title, description, metrics = [], image, href }: CaseStudyCardProps) {
  const visibleTags = tags.slice(0, 4)
  const visibleMetrics = metrics.slice(0, 3)

  return (
    <Link href={href} className="bv-card @container flex flex-col gap-4 p-4">
      <div className="bv-well relative aspect-video overflow-hidden">
        {image ? (
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
        ) : null}
      </div>

      {visibleTags.length > 0 ? (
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
        <p className="text-small text-foreground-soft text-pretty">{description}</p>
      </div>

      {visibleMetrics.length > 0 ? (
        <dl className="flex flex-col @md:grid @md:auto-cols-fr @md:grid-flow-col">
          {visibleMetrics.map((metric, index) => (
            <div
              key={`${index}-${metric.label}`}
              className="flex min-w-0 flex-row-reverse items-baseline justify-end gap-3 border-t border-border py-3 first:border-t-0 first:pt-0 last:pb-0 @md:flex-col-reverse @md:items-stretch @md:justify-start @md:gap-1 @md:border-t-0 @md:border-l @md:px-3 @md:py-0 @md:first:border-l-0 @md:first:pl-0 @md:last:pr-0"
            >
              <dt className="min-w-0 text-tag uppercase tracking-(--eyebrow-tracking) text-muted-foreground">
                {metric.label}
              </dt>
              <dd className="min-w-0 break-words font-heading text-stat leading-tight text-primary">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </Link>
  )
}
