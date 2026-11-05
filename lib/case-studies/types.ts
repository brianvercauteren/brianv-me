import type { CaseStudyMetric } from "@/components/case-study-card"

export type CaseStudy = {
  slug: string
  title: string
  tags: string[]
  subhead: string
  cardDescription: string
  intro: string[]
  stats: CaseStudyMetric[]
  heroImage?: { src: string; alt: string }
}
