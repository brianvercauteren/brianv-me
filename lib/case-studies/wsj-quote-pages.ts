import type { CaseStudy } from "./types"

export const wsjQuotePages: CaseStudy = {
  slug: "wsj-quote-pages",
  backdrop: { palette: "sweep", color: "sky" },
  title: "Redesigning stock quote pages at The Wall Street Journal",
  tags: ["Data visualization", "Design systems", "AI prototyping", "Financial data"],
  subhead:
    "I redesigned the stock pages nearly a million WSJ readers a month use to make money decisions, and built them from components every Dow Jones brand can share.",
  cardDescription: "A redesign of WSJ's stock quote pages, built from components every Dow Jones brand can share.",
  intro: [
    "Most of the job was juggling: two brands, a design system migration still underway, a six-week MVP, an app redesign to stay in step with, and engineers building while I was still designing.",
  ],
  cardStats: [
    { value: "10,000+", label: "pages live" },
    { value: "~1M", label: "monthly readers" },
    { value: "4", label: "Dow Jones brands" },
  ],
  stats: [
    { value: "~1M", label: "WSJ readers a month use these pages to make money decisions." },
    { value: "10,000+", label: "Pages now run the redesigned overview, covering every US-traded stock." },
    { value: "1 day", label: "To a clickable first prototype with Figma Make, down from about a month." },
    { value: "4", label: "Dow Jones brands can pull the new charts and modules from one shared library." },
  ],
  summary: {
    context:
      "WSJ's quote pages serve **nearly a million readers a month** making money decisions. As **Lead Product Designer for Market Data**, I owned the component library every Dow Jones brand would pull from.",
    problem:
      "Data was **buried and breaking**: charts that looked broken, 404s straight from search, key stats hidden behind a mobile accordion. WSJ also trailed our other brands in search, and the MVP had **six weeks**.",
    whatIDid:
      "Instead of one template, I designed **a library of components each brand can theme**. AI got us moving: a **one-day Figma Make prototype** replaced wireframes, and chart prototypes I built with **Claude and Gemini** shaped the final charts.",
    impact:
      "The redesigned overview went live on **10,000+ pages**, every US-traded stock, **on the milestones I set**. **AI sped up the hand-off:** engineers built from my Figma Make prototype instead of waiting on final specs. The components are **ready for all four Dow Jones brands**.",
  },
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
  lead: "AI sped up the hand-off.",
  text: "Developers built the page's scaffolding from my Figma Make prototype instead of waiting on final specs, and many final chart decisions came from interactive chart prototypes I built with Claude and Gemini.",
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
      ],
    },
    {
      id: "design",
      eyebrow: "Design",
      heading: "An overview that answers most questions without leaving it",
      blocks: [
        {
          type: "paragraph",
          text: "The new WSJ overview page answers most questions without leaving it, and nothing sits deeper than one subpage. Four changes did most of the work.",
        },

        { type: "subheading", text: "1. A flatter structure, mobile first" },
        {
          type: "list",
          items: [
            {
              lead: "No in-between pages.",
              text: "Financials used to open a landing page you clicked through to reach cash flow or the balance sheet. Now nothing sits more than one level down.",
            },
            {
              lead: "A consistent nav.",
              text: "No more one-off dropdown menus in the secondary nav. On mobile web, a horizontally scrolling bar replaced the dropdown modal.",
            },
            {
              lead: "Signposts on the overview.",
              text: "Section callouts lead into subpages: a financial snapshot into Financials, the company description into Profile.",
            },
            {
              lead: "Fewer tabs.",
              text: "I moved analyst ratings and price targets onto the overview and retired the Research & Ratings tab.",
            },
            {
              lead: "A price that stays in view.",
              text: "On mobile web, a compact quote header sticks to the top as you scroll, so readers can watch the price move while they research. Competitor sites already did this, and so did another Dow Jones brand.",
            },
          ],
        },
        {
          type: "paragraph",
          text: "Readers find things faster, and search crawlers no longer have to dig.",
        },
        {
          type: "video",
          label: "Animated diagram of the navigation change across tabs, level 1 pages and level 2 pages. The Financials and Research & Ratings landing pages disappear, the three financial statements merge into one level 1 page with a toggle, Historical Prices and Options become level 1 pages with their own tabs, analyst ratings and estimate trends are absorbed into the Overview page, and no level 2 pages remain. The tabs then become a horizontally scrolling bar.",
          src: "/work/wsj-quote-pages/cs1-nav-structure-diagram.mp4",
          poster: "/work/wsj-quote-pages/cs1-nav-structure-diagram-poster.png",
          width: 1520,
          height: 950,
          stills: [
            {
              src: "/work/wsj-quote-pages/cs1-nav-structure-diagram-1-before.png",
              width: 1520,
              height: 950,
              alt: "Navigation before the redesign. Each tab leads to a level 1 page; Financials and Research & Ratings lead to landing pages with level 2 pages beneath them.",
            },
            {
              src: "/work/wsj-quote-pages/cs1-nav-structure-diagram-2-removed.png",
              width: 1520,
              height: 950,
              alt: "The same structure with the Research & Ratings tab and both landing pages struck through in red to show what was removed.",
            },
            {
              src: "/work/wsj-quote-pages/cs1-nav-structure-diagram-3-after.png",
              width: 1520,
              height: 950,
              alt: "Navigation after the redesign. Every tab leads directly to a level 1 page: Overview now includes analyst ratings and estimate trends, Financials uses a segmented control, and Historical Prices and Options have their own tabs.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Before",
              src: "/work/wsj-quote-pages/cs1-nav-legacy-dropdown-mobile.png",
              width: 780,
              height: 1546,
              alt: "Legacy mobile navigation: a dropdown menu with nested links under Financials and Research & Ratings.",
            },
            {
              type: "video",
              label: "After",
              description: "On the redesigned mobile page, the tab bar swipes sideways and the price stays pinned to the top while scrolling.",
              src: "/work/wsj-quote-pages/cs1-nav-sticky-swipe-mobile.mp4",
              poster: "/work/wsj-quote-pages/cs1-nav-sticky-swipe-mobile-poster.png",
              width: 780,
              height: 1546,
            },
          ],
        },

        { type: "subheading", text: "2. A price chart built for comparison" },
        {
          type: "list",
          items: [
            {
              lead: "Accessible by default.",
              text: "With the accessibility team, I chose a colorblind-safe palette for comparison lines and gave each line a differently shaped endpoint, so color isn't the only cue.",
            },
            {
              lead: "A fixed values table.",
              text: "I replaced the tooltip that followed the cursor with a table beside the chart, so readers can compare prices and changes as they hover.",
            },
            {
              lead: "Comparison on mobile.",
              text: "Mobile web didn't offer stock comparison before. Now it does. Touching anywhere on the chart brings up the crosshair, so readers don't need to hit a thin line.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              type: "video",
              label: "Desktop",
              description: "Compare mode on desktop. Hovering across the chart updates a fixed table of prices and changes for each compared symbol.",
              src: "/work/wsj-quote-pages/cs1-compare-chart-hover-desktop.mp4",
              poster: "/work/wsj-quote-pages/cs1-compare-chart-hover-desktop-poster.png",
              width: 1920,
              height: 1200,
            },
            {
              label: "Mobile",
              src: "/work/wsj-quote-pages/cs1-compare-chart-mobile.png",
              width: 780,
              height: 1688,
              alt: "Compare mode on mobile with five symbols, each line marked by a different shape, and a table showing values at 11:45 AM.",
            },
          ],
        },

        { type: "subheading", text: "3. Earnings charts that each say one thing" },
        {
          type: "paragraph",
          text: "The old visualizations mixed forecasts with actual results, and their tables didn't connect to the graphs. I split them apart.",
        },
        {
          type: "list",
          items: [
            {
              lead: "Earnings vs. estimates.",
              text: "A simple chart showing whether the company beat, met or missed estimates each quarter or year, plus the next two estimates when available. It barely changed in critique.",
            },
            {
              lead: "Estimate trends.",
              text: "A separate chart of high, low and consensus estimates today, one month ago and three months ago, toggleable between quarterly and yearly. I started with a shaded range band and a connected consensus line, then switched to vertical bars with a consensus dot inside each: these are snapshots at three fixed points in time, and a line implies data between them that doesn't exist.",
            },
            {
              lead: "Financial snapshot.",
              text: "Early versions had bar charts for income and cash flow. That was too much for an overview, so I cut it to a snapshot table and price performance that point readers into the subpages.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "First version",
              src: "/work/wsj-quote-pages/cs1-estimate-trends-v1-range-band.png",
              width: 1240,
              height: 1040,
              alt: "Estimate trends, first version: a shaded analyst range with a connected consensus line.",
            },
            {
              label: "Final version",
              src: "/work/wsj-quote-pages/cs1-estimate-trends-v2-bars.png",
              width: 1240,
              height: 1040,
              alt: "Estimate trends, final version: vertical range bars with a consensus dot for each snapshot.",
            },
          ],
        },

        { type: "subheading", text: "4. Analyst ratings and price targets up front" },
        {
          type: "list",
          items: [
            {
              lead: "Ratings that scan.",
              text: "Every Dow Jones brand showed analyst ratings in a single color, which made them hard to tell apart. I gave each its own: green for Buy and Overweight, black for Hold, red for Underweight and Sell. A portfolio analyst might call that misleading, since Buy isn't strictly a \"good\" signal, but we argued retail investors mainly need to tell the bars apart at a glance, and green and red are the convention they already read.",
            },
            {
              lead: "Price target, in three tries.",
              text: "The first version, a point on a horizontal line, looked like a slider people would try to drag. A tooltip version came next, but it broke whenever the current price sat outside the analysts' range. The final chart shows the last 12 months of price, then fans out into the range of estimates for the next 12, so you can see where the targets sit against today's price. We also tried green and red in the callout version to show whether the average target sat above or below today's price, but the color only made sense once the fan chart showed that direction on its own.",
            },
          ],
        },
        {
          type: "imagePair",
          items: [
            {
              label: "First version",
              src: "/work/wsj-quote-pages/cs1-ratings-v0-single-color.png",
              width: 1860,
              height: 1119,
              alt: "Analyst ratings, first version: bars in a single color across three time periods.",
            },
            {
              label: "Final version",
              src: "/work/wsj-quote-pages/cs1-ratings-v1-color-coded.png",
              width: 1240,
              height: 727,
              alt: "Analyst ratings, final version: Buy and Overweight in green, Hold in black, Underweight and Sell in red.",
            },
          ],
        },
        {
          type: "image",
          caption: "Try 1: looked like a slider people would drag.",
          src: "/work/wsj-quote-pages/cs1-price-target-v0-slider.png",
          width: 906,
          height: 332,
          alt: "Price target, first version: a dot on a horizontal line between the low and high targets, which looked like a slider.",
        },
        {
          type: "image",
          caption: "Try 2: broke when the current price fell outside the analysts' range.",
          src: "/work/wsj-quote-pages/cs1-price-target-v1-callouts-above-range.png",
          width: 906,
          height: 440,
          alt: "Price target, second version: callouts mark the current price and the average target, breaking down when the current price falls outside the analysts' range.",
        },
        {
          type: "image",
          caption: "Final: past price fans out into the range of analyst targets.",
          src: "/work/wsj-quote-pages/cs1-price-target-v3-fan.png",
          width: 1240,
          height: 737,
          alt: "Price target, final version: past price fans out into a shaded range of analyst targets for the next 12 months.",
        },
        { type: "subheading", text: "The system underneath" },
        {
          type: "paragraph",
          text: "Every element is tied to existing tokens. New components went into the Market Data library with documentation, so Barron's, MarketWatch or IBD can drop them in and apply their own theme.",
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Components",
              src: "/work/wsj-quote-pages/cs1-system-components-overview.png",
              width: 3390,
              height: 2035,
              alt: "The Figma components page for the quote page redesign: 38 components with 175 variants, including the watchlist modal, quote headers, price charts, compare charts, price performance, key data, earnings and news modules.",
            },
            {
              label: "Quote header states",
              src: "/work/wsj-quote-pages/cs1-system-quote-header-states.png",
              width: 1952,
              height: 3992,
              alt: "Quote header variants on desktop and mobile: real-time, last updated, pre-market and after-hours trading with the previous close shown alongside, and a pre-IPO state with no price data.",
            },
          ],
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
          alt: "Financials page design with Income Statement, Balance Sheet and Cash Flow toggles, quarterly and yearly views, and an expandable five-year income statement table.",
          tag: "Designed, not shipped",
        },
      ],
    },
    {
      id: "process",
      eyebrow: "Process",
      heading: "Iterating fast without leaving engineering behind",
      blocks: [
        { type: "subheading", text: "Iterating on charts with AI as a thought partner" },
        {
          type: "paragraph",
          text: "When I got stuck on the data visualizations, I used Claude and Gemini to build interactive artifacts, like charts with real hover behavior, and tested them with internal teams to see what worked. Claude was most useful when I came in knowing exactly what the data needed to say. Many of our final chart decisions came out of those sessions.",
        },
        {
          type: "paragraph",
          text: "The charts changed several times after critique, which made the next problem harder.",
        },

        { type: "subheading", text: "Keeping engineers on the current version" },
        {
          type: "paragraph",
          text: "With developers building while I iterated, the risk was someone building last week's design. Some of them didn't have Figma Dev Mode, so I made the case to get them access. Then I used it like version control: components marked \"Ready for dev\" lived on their own page, apart from the ones still in progress, and every change after a critique was flagged so the right developers were notified. Looking back, I was making design commits. We also met daily, and I kept track of which Figma Make prototype was current. That's how engineering built the page while I kept refining it.",
        },

        { type: "subheading", text: "Testing an agent on the canvas" },
        {
          type: "paragraph",
          text: "I also wanted to see whether an agent could design directly in Figma. This was before Figma released its own agents. I connected Claude Code to Figma's MCP server in VS Code, pointed it at the Dow Jones design system and brand libraries, and told it to use only established tokens, never hard-coded values, and to check its work with screenshots.",
        },
        {
          type: "paragraph",
          text: "It drafted the Profile and Financials subpages, but the drafts were rough. Some tokens were misapplied and some fonts didn't render, because each brand was at a different stage of its migration. The agent was only as connected as the system it was pointed at.",
        },
        {
          type: "paragraph",
          text: "Still, those drafts gave me starting concepts to refine and bring to the team.",
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Agent draft",
              src: "/work/wsj-quote-pages/cs1-approach-agent-profile-draft.png",
              width: 2880,
              height: 1800,
              alt: "A Profile page drafted by Claude Code through Figma's MCP server, with a company description, company info and key people cards, before refinement.",
            },
            {
              label: "Final design",
              src: "/work/wsj-quote-pages/cs1-subpage-profile-desktop.png",
              width: 2880,
              height: 1800,
              alt: "The final Profile page design: company details, description and five-year average growth rates for revenue, net income and earnings per share.",
            },
          ],
        },
      ],
    },
    {
      id: "reflection",
      eyebrow: "Reflection",
      heading: "AI roughed out the stone. I carved the details.",
      blocks: [
        { type: "subheading", text: "What I learned" },
        {
          type: "paragraph",
          text: "AI is best at the big cuts. Figma Make and Claude got us from a blank canvas to something the team could react to and argue about. The finer work, like wiring up tokens and deciding exactly what a chart should say, still needed me on the canvas. And an agent is only as reliable as the design system it's pointed at. It's also why the IBD Foundations work mattered: the cleaner the system, the more an agent can do with it.",
        },

        { type: "subheading", text: "What I'd do differently" },
        {
          type: "paragraph",
          text: "This was my first real experiment with AI in my workflow, and I'd spend my Figma Make credits more wisely. I learned late that I could match the model to how complex a prompt was. And I was prompting for tiny tweaks I could have made faster with point-and-click edits on the canvas.",
        },
        {
          type: "paragraph",
          text: "I'd also put the prototype in front of real customers, even just for high-level feedback, to check that the new data visualizations made sense to them. Our newly formed UX research team already had a full backlog, so that step never happened.",
        },

        { type: "subheading", text: "Finding it live" },
        {
          type: "paragraph",
          text: "In October, after I'd left, I found out WSJ had shipped the stock overview tab on the milestones I'd set. It was a thrilling, bittersweet moment to see our hard work come to life. I'm excited to see how the rest of the quote pages take shape on the foundation I laid.",
        },
      ],
    },
  ],
}
