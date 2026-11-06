import { CaseStudyCard, type CaseStudyCardProps } from "@/components/case-study-card"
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
    tags: ["[Tag]", "[Tag]", "[Tag]"],
    title: "Building a design foundation at IBD",
    description: "[One-line case study description.]",
    metrics: [
      { value: "[Value]", label: "[Metric]" },
      { value: "[Value]", label: "[Metric]" },
      { value: "[Value]", label: "[Metric]" },
    ],
    href: "#",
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
