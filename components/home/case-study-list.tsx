import { CaseStudyCard, type CaseStudyCardProps } from "@/components/case-study-card"
import { ibdFoundations } from "@/lib/case-studies/ibd-foundations"
import { wsjQuotePages } from "@/lib/case-studies/wsj-quote-pages"

const caseStudies: CaseStudyCardProps[] = [
  {
    tags: wsjQuotePages.tags,
    title: wsjQuotePages.title,
    description: wsjQuotePages.cardDescription,
    metrics: wsjQuotePages.stats,
    image: wsjQuotePages.cardImage,
    href: `/work/${wsjQuotePages.slug}`,
  },
  {
    tags: ibdFoundations.tags,
    title: ibdFoundations.title,
    description: ibdFoundations.cardDescription,
    metrics: ibdFoundations.stats,
    image: ibdFoundations.cardImage,
    href: `/work/${ibdFoundations.slug}`,
  },
  {
    tags: ["[Tag]", "[Tag]", "[Tag]"],
    title: "[Case study 3 title]",
    description: "[One-line case study description.]",
    metrics: [
      { value: "[Value]", label: "[Metric]" },
      { value: "[Value]", label: "[Metric]" },
      { value: "[Value]", label: "[Metric]" },
    ],
    href: "#",
  },
]

export function CaseStudyList() {
  return (
    <section aria-label="Case studies" className="flex flex-col gap-6 pb-(--section-gap) min-[1100px]:pt-(--header-clearance)">
      {caseStudies.map((study) => (
        <CaseStudyCard key={study.title} {...study} />
      ))}
    </section>
  )
}
