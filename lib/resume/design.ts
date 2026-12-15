import { identity } from "./shared"
import type { Resume } from "./types"

/**
 * The design resume linked from the site (public/Brian-Vercauteren-Resume.pdf).
 * Source: the master resume, checked against the live case studies.
 * Use [brackets] for any value that is not confirmed yet, and resolve them
 * before publishing.
 */
export const design: Resume = {
  ...identity,
  slug: "design",
  published: true,
  output: "public/Brian-Vercauteren-Resume.pdf",
  headline: "Product Designer · Systems & Strategy",
  summary:
    "Product designer with 8+ years building financial products, from real-time market data and trading tools to checkout and subscriptions, most recently at Dow Jones for The Wall Street Journal and IBD, with shared components for MarketWatch and Barron's. I make dense data and complex flows clear, and I build the tokens and AI-assisted workflows that help teams ship them.",
  experience: [
    {
      name: "Dow Jones",
      note: "Wealth & Investing",
      roles: [
        {
          title: "Product Designer II",
          team: "Market Data Platform",
          dates: "Jul 2024 – Jun 2026",
          bullets: [
            "Redesigned The Wall Street Journal's stock quote pages as the sole designer with eight engineers. Delivered the MVP in **six weeks** after the CTO made it a company-wide priority. Now live on **10,000+** WSJ.com pages.",
            "Built the pages from shared market data components (charts, tickers, data strips) that any Dow Jones brand can theme.",
            "Structured Figma components and tokens so AI tools (Claude Code, Figma Make) could build from the files directly, getting a working prototype in front of the team in about a week.",
            "Paused a high-profile redesign to migrate IBD into Index, the Dow Jones design system: mapped **180+** color, type and spacing tokens with the Design Ops lead and owned two platform component libraries.",
            "Shipped a real-time Polymarket prediction market widget on Investors.com in **30 days** for a multi-million-dollar partnership.",
          ],
        },
        {
          title: "Senior UX Designer",
          dates: "Jul 2022 – Jul 2024",
          bullets: [
            "Finished a stalled cart and checkout redesign during a platform migration, resolving conflicting offers with marketing. It became Dow Jones's first reusable consumer cart and cut cart abandonment **12%**.",
            "Made the case to the VP of Product to modernize high-traffic quote and article pages before low-traffic landing pages, then ran a cross-functional workshop of about 20 people that set the roadmap.",
            "Launched MarketDiem, a low-price newsletter for investors under 25 who research showed were priced out: **1,600+** paid subscriptions in three weeks, about **10,000** by 2026.",
          ],
        },
      ],
    },
    {
      name: "Investor's Business Daily",
      roles: [
        {
          title: "UX Designer",
          dates: "Oct 2019 – Jul 2022",
          bullets: [
            "Owned UX for IBD Live, a real-time trading room scoped through a customer beta: about **5,000** active subscribers by 2026.",
            "Designed IBD's first subscriber onboarding: 30-day retention of **75%** for onboarded subscribers against **61%** for the rest.",
            "Designed the cancellation flow and a 28-day grace period for failed payments that recovered **$650K** in revenue.",
            "Redesigned site search with the vendor Queryly, lifting click-through from about **30% to 50%**.",
            "Tested an agency's homepage redesign that users had rated poorly, then redesigned the navigation and layout: bounce rate down **53%**, registrations up **20%**, conversions up **18%**.",
            "Co-owned IBD's first component library, started two-week design sprints and co-wrote the team's first design principles.",
          ],
        },
        {
          title: "Visual Designer",
          team: "Contract",
          dates: "Feb 2018 – Oct 2019",
          bullets: [
            "Became design lead on the Stock Screener redesign when the lead left, designing responsive layouts for dense data tables.",
          ],
        },
      ],
    },
  ],
  certifications: [
    "Project Management Professional (PMP), PMI",
    "Certified ScrumMaster (CSM), Scrum Alliance",
  ],
  skills: [
    {
      label: "Design",
      items: [
        "Product and interaction design",
        "Design systems and tokens",
        "Data visualization",
        "Prototyping",
        "Design QA",
      ],
    },
    {
      label: "Research",
      items: [
        "Usability testing",
        "User interviews",
        "Concept and preference testing",
        "Journey mapping",
        "Survey design",
        "A/B testing",
      ],
    },
    {
      label: "Collaboration",
      items: [
        "Workshop facilitation",
        "Stakeholder alignment",
        "Roadmap prioritization",
        "Mentorship",
        "Vendor management",
      ],
    },
    {
      label: "Tools",
      items: [
        "Figma",
        "Storybook",
        "Claude Code with Figma MCP",
        "Figma Make",
        "Qualtrics",
        "Mixpanel",
        "Jira",
        "Linear",
      ],
    },
  ],
}
