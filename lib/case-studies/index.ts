import { ibdFoundations } from "./ibd-foundations"
import type { CaseStudy } from "./types"
import { wsjQuotePages } from "./wsj-quote-pages"

export type { CaseStudy } from "./types"

export const caseStudies: CaseStudy[] = [wsjQuotePages, ibdFoundations]

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  // BRI-63: skip coming-soon studies here once status exists.
  if (caseStudies.length < 2) return undefined
  const index = caseStudies.findIndex((study) => study.slug === slug)
  if (index === -1) return undefined
  return caseStudies[(index + 1) % caseStudies.length]
}
