import type { Metadata } from "next"
import Image from "next/image"
import { notFound, redirect } from "next/navigation"
import { Suspense, type CSSProperties } from "react"
import { CaseStudyBlockContent, CaseStudySection } from "@/components/case-study/case-study-section"
import { CaseStudySectionBar } from "@/components/case-study/case-study-section-bar"
import { CaseStudySummary } from "@/components/case-study/case-study-summary"
import { CaseStudyToc } from "@/components/case-study/case-study-toc"
import { NextCaseStudy } from "@/components/case-study/next-case-study"
import { FocusHeadline } from "@/components/focus-headline"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Badge } from "@/components/ui/badge"
import { pageMetadata } from "@/lib/metadata"
import { getCaseStudy, getNextCaseStudy, isLive, liveCaseStudies } from "@/lib/case-studies"

const NEXT_CASE_STUDY_ID = "next-case-study"

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return liveCaseStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  return pageMetadata({
    title: study.title,
    description: study.cardDescription,
    path: `/work/${study.slug}`,
  })
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <main id="top" className="mx-auto min-h-svh w-full max-w-[80rem] px-(--gutter) pt-(--header-clearance) pb-(--section-gap) min-[1100px]:pt-[calc(var(--header-clearance)+var(--section-gap))]">
      <Suspense fallback={null}>
        <CaseStudyContent params={params} />
      </Suspense>
    </main>
  )
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()
  if (!isLive(study)) redirect("/")

  const tocItems = study.sections.map((section) => ({ id: section.id, label: section.eyebrow }))
  const next = getNextCaseStudy(study.slug)

  return (
    <>
      {/* After the header and before the content in the DOM; it takes no space in the flow. */}
      <CaseStudySectionBar items={tocItems} endId={next ? NEXT_CASE_STUDY_ID : undefined} />
      <div className="flex flex-col gap-10">
        <header className="grid grid-cols-[minmax(0,1fr)] gap-6 min-[1100px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] min-[1100px]:gap-x-(--column-gap)">
          <div className="flex flex-col gap-4">
            {study.tags.length > 0 ? (
              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {study.tags.map((tag, index) => (
                  <li
                    key={`${index}-${tag}`}
                    className="bv-focus-in bv-focus-slide"
                    style={{ "--bv-index": index } as CSSProperties}
                  >
                    <Badge>{tag}</Badge>
                  </li>
                ))}
              </ul>
            ) : null}
            <h1 id="top-heading" tabIndex={-1} className="text-hero text-balance outline-none">
              <FocusHeadline text={study.title} />
            </h1>
            <p
              className="bv-fade-in max-w-prose text-foreground-soft text-pretty"
              style={{ "--bv-index": 3 } as CSSProperties}
            >
              {study.subhead}
            </p>
          </div>
          <dl className="bv-fade-in flex flex-col gap-4" style={{ "--bv-index": 3 } as CSSProperties}>
            {study.facts.map((fact, index) => (
              <div key={`${index}-${fact.label}`}>
                <dt className="bv-eyebrow text-muted-foreground">{fact.label}</dt>
                <dd className="text-small text-foreground-soft text-pretty">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div
          className={`${study.backdrop ? "bv-backdrop" : "bv-well"} bv-focus-in bv-focus-sequence relative aspect-16/10 overflow-hidden`}
          style={{ "--bv-index": 2 } as CSSProperties}
          data-backdrop={study.backdrop?.color}
          {...(study.heroImage ? { role: "img", "aria-label": study.heroImage.alt } : {})}
        >
          {/* The wrapper carries the alt text. A bare <img> also gets VoiceOver's text recognition,
              which reads every line of text in the mockup (BRI-26). Lightbox images avoid it the same way. */}
          {study.heroImage ? (
            <Image
              src={study.heroImage.src}
              alt=""
              fill
              preload
              sizes="(min-width: 80rem) 80rem, 100vw"
              className="object-cover"
            />
          ) : null}
        </div>

        {study.stats.length > 0 ? (
          <ScrollReveal as="ul" className="bv-reveal mt-4 grid grid-cols-[minmax(0,1fr)] gap-8 min-[640px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[1100px]:grid-cols-[repeat(4,minmax(0,1fr))]">
            {study.stats.map((stat, index) => (
              <li
                key={`${index}-${stat.label}`}
                className="bv-focus-in bv-reveal-item flex min-w-0 flex-col justify-start gap-2 border-t border-border pt-5"
                style={{ "--bv-index": index + 1 } as CSSProperties}
              >
                <p className="font-heading text-heading leading-tight text-primary">{stat.value}</p>
                <p className="text-small text-foreground-soft text-pretty">{stat.label}</p>
              </li>
            ))}
          </ScrollReveal>
        ) : null}

        {study.summary ? <CaseStudySummary summary={study.summary} /> : null}

        {study.featured ? (
          <ScrollReveal className="bv-reveal bv-focus-in bv-focus-sequence bv-focus-plain mt-6">
            <CaseStudyBlockContent block={study.featured} wide />
          </ScrollReveal>
        ) : null}

        <div className="grid grid-cols-[minmax(0,1fr)] gap-(--section-gap) pt-(--section-gap) min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] min-[1100px]:gap-x-(--column-gap)">
          <aside className="hidden min-[1100px]:block">
            <CaseStudyToc items={tocItems} />
          </aside>
          <div className="flex flex-col gap-[calc(var(--section-gap)*2)]">
            {study.sections.map((section) => (
              <CaseStudySection key={section.id} {...section} />
            ))}
            {next ? (
              <ScrollReveal className="bv-reveal bv-focus-in bv-focus-sequence">
                <NextCaseStudy id={NEXT_CASE_STUDY_ID} study={next} />
              </ScrollReveal>
            ) : null}
          </div>
        </div>
      </div>
    </>
  )
}
