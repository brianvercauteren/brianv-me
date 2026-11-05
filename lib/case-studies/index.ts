import type { CaseStudy } from "./types"
import { wsjQuotePages } from "./wsj-quote-pages"

export type { CaseStudy } from "./types"

export const caseStudies: CaseStudy[] = [wsjQuotePages]

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}
