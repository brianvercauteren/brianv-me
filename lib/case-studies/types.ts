import type { CaseStudyMetric } from "@/components/case-study-card"

export type CaseStudyBlock =
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: { lead?: string; text: string }[] }
  | { type: "image"; alt: string; caption?: string; src?: string; width?: number; height?: number }

export type CaseStudySection = {
  id: string
  eyebrow: string
  heading: string
  blocks: CaseStudyBlock[]
}

export type CaseStudy = {
  slug: string
  title: string
  tags: string[]
  subhead: string
  cardDescription: string
  intro: string[]
  stats: CaseStudyMetric[]
  facts: { label: string; value: string }[]
  heroImage?: { src: string; alt: string }
  sections: CaseStudySection[]
}
