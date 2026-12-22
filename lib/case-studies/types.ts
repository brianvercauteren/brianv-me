import type { CaseStudyMetric } from "@/components/case-study-card"

export type CaseStudyMedia = { alt: string; src?: string; width?: number; height?: number }

export type CaseStudyBackdrop = { palette: "sweep"; color: "sky" | "leaf" | "sun" | "clay" | "rose" }

export type CaseStudyPairItem =
  | (CaseStudyMedia & { label?: string })
  | {
      type: "video"
      label?: string
      description: string
      src?: string
      poster?: string
      width?: number
      height?: number
    }

export type CaseStudyBlock =
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: { lead?: string; text: string }[] }
  /** Outcomes grid: best with 2 or 4 items. An odd last item sits alone in the left column. */
  | { type: "outcomes"; items: { title: string; text: string }[] }
  | ({ type: "image"; caption?: string; tag?: string } & CaseStudyMedia)
  | {
      type: "imagePair"
      items: [CaseStudyPairItem, CaseStudyPairItem]
      caption?: string
      tag?: string
    }
  | { type: "imageRow"; items: (CaseStudyMedia & { caption?: string })[]; caption?: string; tag?: string }
  | {
      type: "video"
      label: string
      src?: string
      poster?: string
      width?: number
      height?: number
      stills?: CaseStudyMedia[]
      caption?: string
      tag?: string
    }
  /** A coded diagram, rendered in case-study-section.tsx. The label is its text alternative. */
  | {
      type: "diagram"
      diagram: "cs1-nav-structure" | "cs4-onboarding-cohorts" | "cs4-onboarding-funnel"
      label: string
      caption?: string
      tag?: string
    }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "metric"; value: string; label: string }
  | {
      type: "steps"
      steps: { eyebrow: string; title: string; body: string; tag?: string }[]
      /** transitions[i] explains why step i led to step i + 1. */
      transitions?: string[]
      goal?: string
    }
  | {
      type: "tokenRoles"
      fromLabel: string
      toLabel: string
      source: { name: string; hex: string; detail: string }
      roles: { hex: string; role: string; detail: string; tokens: string[] }[]
      example?: {
        label: string
        modes: { name: string; surface: string; pill: string; icon: string; text: string }[]
        note?: string
      }
      caption?: string
    }
  | { type: "scope"; columns: { title: string; items: string[]; note?: string }[] }

export type CaseStudyFeaturedBlock = Extract<CaseStudyBlock, { type: "image" | "imagePair" | "imageRow" | "video" }>

export type CaseStudySection = {
  id: string
  eyebrow: string
  heading: string
  blocks: CaseStudyBlock[]
}

export type CaseStudy = {
  slug: string
  /** Missing status means the study is live. */
  status?: "live" | "coming-soon"
  title: string
  /** Short noun label for the Work menus. */
  navLabel: string
  tags: string[]
  subhead: string
  cardDescription: string
  stats: CaseStudyMetric[]
  /** Short stats for the homepage card. Falls back to `stats` when missing. */
  cardStats?: CaseStudyMetric[]
  /** The short version: four cards under the stats. Wrap key phrases in **double asterisks** to bold them. */
  summary?: { context: string; problem: string; whatIDid: string; impact: string }
  /** Optional full-width visual under the short version. Use it only for what the hero can't show: a contrast (before/after), the system across brands, a sequence, or a working prototype. Leave it out if it would repeat the hero. */
  featured?: CaseStudyFeaturedBlock
  facts: { label: string; value: string }[]
  heroImage?: { src: string; alt: string }
  cardImage?: { src: string; alt: string }
  backdrop?: CaseStudyBackdrop
  sections: CaseStudySection[]
}
