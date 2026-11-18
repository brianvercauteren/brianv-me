import type { CSSProperties } from "react"

import { CaseStudyCard } from "@/components/case-study-card"
import { ScrollReveal } from "@/components/scroll-reveal"
import { caseStudies, isLive } from "@/lib/case-studies"

export function CaseStudyList() {
  return (
    <section aria-labelledby="case-studies-heading" className="flex flex-col gap-6 pb-(--section-gap) min-[1100px]:pt-(--header-clearance)">
      <h2 id="case-studies-heading" className="sr-only">
        Case studies
      </h2>
      {caseStudies.map((study, index) => {
        const live = isLive(study)
        return (
          <ScrollReveal
            key={study.slug}
            className="bv-focus-in bv-focus-sequence bv-reveal-narrow"
            style={{ "--bv-index": index + 1 } as CSSProperties}
          >
            <CaseStudyCard
              tags={study.tags}
              title={study.title}
              description={study.cardDescription}
              metrics={study.cardStats ?? study.stats}
              image={study.cardImage}
              href={live ? `/work/${study.slug}` : undefined}
              comingSoon={!live}
              backdrop={study.backdrop}
            />
          </ScrollReveal>
        )
      })}
    </section>
  )
}
