import { CaseStudyCard } from "@/components/case-study-card"
import { caseStudies, isLive } from "@/lib/case-studies"

export function CaseStudyList() {
  return (
    <section aria-label="Case studies" className="flex flex-col gap-6 pb-(--section-gap) min-[1100px]:pt-(--header-clearance)">
      {caseStudies.map((study) => {
        const live = isLive(study)
        return (
          <CaseStudyCard
            key={study.slug}
            tags={study.tags}
            title={study.title}
            description={study.cardDescription}
            metrics={study.stats}
            image={study.cardImage}
            href={live ? `/work/${study.slug}` : undefined}
            comingSoon={!live}
            backdrop={study.backdrop}
          />
        )
      })}
    </section>
  )
}
