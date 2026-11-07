import type { CaseStudy } from "./types"

export const wsjQuotePages: CaseStudy = {
  slug: "wsj-quote-pages",
  title: "Redesigning stock quote pages at The Wall Street Journal",
  tags: ["Data visualization", "Design systems", "AI prototyping", "Financial data"],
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
  heroImage: {
    src: "/work/wsj-quote-pages/cs1-hero-overview-desktop-mobile.png",
    alt: "Redesigned WSJ stock quote page for Oklo Inc., shown on desktop and mobile.",
  },
  cardImage: {
    src: "/work/wsj-quote-pages/cs1-card-thumb.png",
    alt: "Redesigned WSJ stock quote page on desktop and mobile.",
  },
  sections: [
    {
      id: "outcomes",
      eyebrow: "Outcomes",
      heading: "Flatter architecture, mobile-first and live on 10,000+ pages",
      blocks: [
        {
          type: "paragraph",
          text: "WSJ's Market Data center is one of the most heavily trafficked data hubs in financial media. WSJ trusted me with its quote pages, where institutional investors, day traders and everyday readers make high-stakes financial decisions every day. By mid-October, after I'd left, the redesigned overview tab was live for every US-traded stock, more than 10,000 pages including over-the-counter listings, following the milestones I set: overview first, then subpages, then indices, ETFs, bonds, forex and crypto.",
        },
        {
          type: "list",
          items: [
            {
              lead: "Shipped on plan.",
              text: "WSJ's design team, engineers and leadership said the rollout stayed on the milestones I'd set.",
            },
            {
              lead: "A faster start for engineering.",
              text: "Developers built the page's scaffolding from my prototype instead of waiting on final specs.",
            },
            {
              lead: "Ready for every brand.",
              text: "The new charts and modules live in the Market Data library. No other brand has used them yet, but any of them can pull a component and apply its own theme without a redesign.",
            },
            {
              lead: "Built for the business goal.",
              text: "Stable pages, a flatter structure and a mobile-first layout were designed to win back the search traffic WSJ was losing to our other brands. I left before results came in.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Before",
              src: "/work/wsj-quote-pages/cs1-problem-wsj-before-desktop.png",
              width: 2880,
              height: 1800,
              alt: "Legacy WSJ quote page for Toyota's Tokyo listing, with a dark quote module and blue area chart above stacked news and data tables.",
            },
            {
              label: "After",
              src: "/work/wsj-quote-pages/cs1-outcomes-wsj-after-desktop.png",
              width: 2880,
              height: 1800,
              alt: "Redesigned WSJ quote page for Toyota's U.S. listing, with price, tabs, a one-day chart and sidebar on one screen.",
            },
          ],
        },
      ],
    },
    {
      id: "problem",
      eyebrow: "The problem",
      heading: "Two brands, two broken experiences",
      blocks: [
        {
          type: "paragraph",
          text: "IBD readers had to visit three pages to research one stock: a quote page for IBD's proprietary ratings, a Stock Checkup page ranking it against its industry group, and a chart page that only made the price chart bigger.",
        },
        {
          type: "quote",
text: "IBD is a maze of good information, but you have to dig or go in circles to find it.",
        attribution: "IBD reader",
        },
        {
          type: "paragraph",
          text: "WSJ had plenty of data, but it was buried and breaking. Nearly a million visitors a month hit pages that rendered badly, showed charts that looked broken, and sometimes returned a 404 straight from search. The competitors widget didn't work at all.",
        },
        {
          type: "paragraph",
          text: "The structure made it worse. Tabs led to landing pages that led to more pages, and on mobile the key stock data sat behind an accordion. WSJ's quote pages also trailed our other brands in search, and we suspected why: crawlers had to dig as hard as readers did.",
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Accordion closed",
              src: "/work/wsj-quote-pages/cs1-problem-wsj-before-mobile.png",
              width: 780,
              height: 1688,
              alt: "Legacy WSJ quote page on mobile, with key stock data collapsed behind an accordion.",
            },
            {
              label: "Accordion opened",
              src: "/work/wsj-quote-pages/cs1-problem-legacy-key-data-expanded-mobile.png",
              width: 780,
              height: 1546,
              alt: "Legacy mobile page with the Key Stock Data accordion opened, showing P/E, EPS, market cap and dividend data.",
            },
          ],
        },
        { type: "subheading", text: "The real question" },
        {
          type: "paragraph",
          text: "I owned the Market Data team's component library, so every chart I designed would become the standard for every Dow Jones brand. My earnings graph would be the earnings graph on every quote page.",
        },
        {
          type: "paragraph",
          text: "That raised the question underneath the whole project: should every brand's quote page be the same template when each brand serves different readers with different goals?",
        },
      ],
    },
    {
      id: "constraints",
      eyebrow: "Constraints",
      heading: "Designing while the ground moved",
      blocks: [
        {
          type: "paragraph",
          text: "I came to the WSJ project as an outsider, a Market Data designer working in another team's system. And the ground was moving.",
        },
        {
          type: "list",
          items: [
            {
              lead: "A migration underway.",
              text: "WSJ was moving its tokens and components onto the global Dow Jones design system. Some components I needed weren't migrated yet, so I tracked those dependencies with WSJ's design and branding teams. Modernizing the front end was a goal, so I flagged early that WSJ's library needed the new global semantic tokens before I could use them, and that held up my work.",
            },
            {
              lead: "Six weeks to an MVP.",
              text: "The project started as an experiment with a PM. When leadership moved it to the top of the list at the end of March, we planned to ship in increments: the overview tab first, subpages next, other asset types later.",
            },
            {
              lead: "An app redesign in parallel.",
              text: "The WSJ app was redesigning its markets section at the same time. I kept the web pages consistent with it so we wouldn't build up design debt between the two.",
            },
            {
              lead: "Engineers building alongside me.",
              text: "Developers built signed-off components while I was still iterating on others.",
            },
            {
              lead: "New tools.",
              text: "We were learning Figma Make, Claude Code and Gemini in the middle of all of it.",
            },
          ],
        },
      ],
    },
    {
      id: "approach",
      eyebrow: "Approach",
    heading: "A library of components, not one template",
    blocks: [
      {
        type: "paragraph",
        text: "Each step built on the last: the IBD work earned me the project, a fast prototype got the team talking, the template debate set the direction, and then I designed the page change by change while keeping engineering in step.",
      },
      { type: "subheading", text: "Earning the WSJ project at IBD" },
      {
        type: "paragraph",
        text: "IBD's consolidated quote page had been scrapped twice as designers turned over before it came to me. By then Dow Jones had acquired IBD, so I first mapped IBD's styles onto the global design system (that's the IBD Foundations case study).",
      },
      {
        type: "paragraph",
        text: "Then I designed one page to replace the three, with new components, guided by user testing from earlier rounds. Leadership liked how I made IBD's dense ratings readable, and my manager asked me to take on WSJ next.",
      },
      {
        type: "imageRow",
        caption: "Before: three legacy IBD pages for one stock",
        items: [
          {
            caption: "Quote",
            src: "/work/wsj-quote-pages/cs1-approach-ibd-legacy-quote-desktop.png",
            width: 2880,
            height: 1552,
            alt: "Legacy IBD stock quote page for Atlassian (TEAM).",
          },
          {
            caption: "Stock Checkup",
            src: "/work/wsj-quote-pages/cs1-approach-ibd-legacy-checkup-desktop.png",
            width: 2880,
            height: 1552,
            alt: "Legacy IBD Stock Checkup page for Atlassian, ranking it within its industry group.",
          },
          {
            caption: "Chart",
            src: "/work/wsj-quote-pages/cs1-approach-ibd-legacy-chart-desktop.png",
            width: 2880,
            height: 1552,
            alt: "Legacy IBD chart page for Atlassian, showing an enlarged price chart.",
          },
        ],
      },
      {
        type: "image",
        caption: "After: one consolidated page",
        src: "/work/wsj-quote-pages/cs1-approach-ibd-consolidated-desktop.png",
        width: 2880,
        height: 1800,
        alt: "Redesigned IBD quote page combining the quote, Stock Checkup and chart content into one page.",
      },

      { type: "subheading", text: "A working prototype instead of wireframes" },
      {
        type: "paragraph",
        text: "We had a few ideas for WSJ, so I used Figma Make to get a mobile-web-first v0 in front of the team fast. It got us past the blank canvas and straight into talking about scope.",
      },
      {
        type: "paragraph",
        text: "I treated AI like sculpting. Figma Make chiseled out the big chunks; then I moved to the Figma canvas to refine details and connect design tokens.",
      },
      {
        type: "paragraph",
        text: "The prototype showed interactions that static frames couldn't, so we skipped low-fidelity wireframes entirely. Developers used it to start building the page's scaffolding weeks sooner than they otherwise could have. Getting it to look and behave right took more than 300 prompts.",
      },
      {
        type: "video",
        label: "Three Figma Make prototype drafts side by side, from a rough wireframe to a WSJ-styled mobile page.",
        src: "/work/wsj-quote-pages/cs1-approach-prototype-evolution-mobile.mp4",
        poster: "/work/wsj-quote-pages/cs1-approach-prototype-evolution-mobile-poster.png",
        width: 1152,
        height: 810,
      },

      { type: "subheading", text: "Making the case against one template" },
      {
        type: "paragraph",
        text: "My design manager proposed a single standardized quote page, modeled on the editorial article templates Dow Jones already used.",
      },
      {
        type: "paragraph",
        text: "I pushed back. I'd just designed for IBD readers, who live in proprietary ratings and rarely open financial statements. Market research showed WSJ readers lean on macro economic data, historical earnings and analyst estimates. Same stock, different questions.",
      },
      {
        type: "paragraph",
        text: "So I proposed a library of quote page components that each brand picks from and themes as its own, inside the global design system. That argument won, and it shaped every decision that followed.",
      },

        { type: "subheading", text: "1. A flatter structure, mobile first" },
        {
          type: "paragraph",
          text: "Readers find things faster, and search crawlers no longer have to dig.",
        },
        {
          type: "video",
          label: "[Video description: navigation structure collapsing from nested landing pages to one level]",
          src: "/work/wsj-quote-pages/cs1-nav-structure-diagram.mp4",
          poster: "/work/wsj-quote-pages/cs1-nav-structure-diagram-poster.png",
          width: 1520,
          height: 950,
          caption: "[Caption]",
          stills: [
            {
              src: "/work/wsj-quote-pages/cs1-nav-structure-diagram-1-before.png",
              width: 1520,
              height: 950,
              alt: "[Alt text: navigation structure before]",
            },
            {
              src: "/work/wsj-quote-pages/cs1-nav-structure-diagram-2-removed.png",
              width: 1520,
              height: 950,
              alt: "[Alt text: navigation structure, pages removed]",
            },
            {
              src: "/work/wsj-quote-pages/cs1-nav-structure-diagram-3-after.png",
              width: 1520,
              height: 950,
              alt: "[Alt text: navigation structure after]",
            },
          ],
        },
        { type: "subheading", text: "2. A price chart built for comparison" },
        {
          type: "video",
          label: "[Video description: comparison chart hover, desktop]",
          src: "/work/wsj-quote-pages/cs1-compare-chart-hover-desktop.mp4",
          poster: "/work/wsj-quote-pages/cs1-compare-chart-hover-desktop-poster.png",
          width: 1920,
          height: 1200,
          caption: "[Caption]",
        },
        {
          type: "paragraph",
          text: "Before I left, I also designed the Historical Prices, Profile and Financials subpages.",
        },
        {
          type: "image",
          src: "/work/wsj-quote-pages/cs1-subpage-financials-desktop.png",
          width: 2880,
          height: 1800,
          alt: "[Alt text: Financials subpage, desktop]",
          tag: "Designed, not shipped",
          caption: "[Caption]",
        },
      ],
    },
  ],
}
