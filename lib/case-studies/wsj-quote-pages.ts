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
    { label: "Role", value: "Lead Product Designer, Market Data team" },
    {
      label: "Team",
      value:
        "WSJ design, branding and engineering teams; Dow Jones accessibility and design ops teams; my design manager; a PM partner",
    },
    {
      label: "Timeline",
      value:
        "Assigned in March; reprioritized to the top at the end of March; six-week MVP for the overview page, with a complete design by early June; page live by mid-October",
    },
    {
      label: "Scope",
      value: "IBD and WSJ quote pages; shared components for WSJ, Barron's, MarketWatch and IBD",
    },
    { label: "Tools", value: "Figma, Dev Mode, Figma Make, Claude, Claude Code with Figma MCP, Gemini" },
  ],
}
