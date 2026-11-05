import { CaseStudyCard, type CaseStudyCardProps } from "@/components/case-study-card"

const caseStudies: CaseStudyCardProps[] = [
  {
    tags: ["[Tag]", "[Tag]", "[Tag]"],
    title: "Redesigning stock quote pages at The Wall Street Journal",
    description: "A redesign of WSJ's stock quote pages, built from components every Dow Jones brand can share.",
    metrics: [
      { value: "10,000+", label: "pages live" },
      { value: "6 wks", label: "MVP sprint" },
      { value: "4", label: "Dow Jones brands" },
    ],
    href: "/work/wsj-quote-pages",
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
