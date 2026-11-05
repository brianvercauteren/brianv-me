import type { CaseStudy } from "./types"

export const wsjQuotePages: CaseStudy = {
  slug: "wsj-quote-pages",
  title: "Redesigning stock quote pages at The Wall Street Journal",
  tags: ["Financial data", "Data visualization", "Design systems", "AI prototyping"],
  subhead:
    "I redesigned the stock pages nearly a million WSJ readers a month use to make money decisions, and built them from components every Dow Jones brand can share.",
  cardDescription: "A redesign of WSJ's stock quote pages, built from components every Dow Jones brand can share.",
  intro: [
    "Most of the job was juggling: two brands, a design system migration still underway, a six-week MVP, an app redesign to stay in step with, and engineers building while I was still designing.",
  ],
  stats: [
    { value: "10,000+", label: "pages live" },
    { value: "6 wks", label: "MVP sprint" },
    { value: "4", label: "Dow Jones brands" },
  ],
  facts: [
    { label: "Role", value: "Lead Product Designer, Market Data" },
    { label: "Team", value: "PM partner, WSJ design and engineering, Dow Jones accessibility" },
    { label: "Timeline", value: "March to October · 6-week MVP sprint" },
    { label: "Scope", value: "WSJ and IBD quote pages, shared components for 4 brands" },
  ],
}
