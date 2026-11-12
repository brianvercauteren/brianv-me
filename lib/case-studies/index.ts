import { ibdFoundations } from "./ibd-foundations"
import { subscriptionJourney } from "./subscription-journey"
import { swingtraderApp } from "./swingtrader-app"
import type { CaseStudy } from "./types"
import { wsjQuotePages } from "./wsj-quote-pages"

export type { CaseStudy } from "./types"

export const caseStudies: CaseStudy[] = [wsjQuotePages, ibdFoundations, swingtraderApp, subscriptionJourney]

export function isLive(study: CaseStudy): boolean {
  return (study.status ?? "live") === "live"
}

export const liveCaseStudies: CaseStudy[] = caseStudies.filter(isLive)

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  if (liveCaseStudies.length < 2) return undefined
  const index = liveCaseStudies.findIndex((study) => study.slug === slug)
  if (index === -1) return undefined
  return liveCaseStudies[(index + 1) % liveCaseStudies.length]
}
