import type { CaseStudy, CaseStudyBlock } from "./types"

/** Also shown as the steps sample on /tokens. */
export const ibdApproachSteps: Extract<CaseStudyBlock, { type: "steps" }> = {
  type: "steps",
  steps: [
    {
      eyebrow: "Start",
      title: "Shared language",
      body: "Agree on what good looks like before changing any process.",
      tag: "Design principles",
    },
    {
      eyebrow: "Step 1",
      title: "Visibility",
      body: "Every design request becomes a ticket in a groomed backlog.",
      tag: "Jira and sprints",
    },
    {
      eyebrow: "Step 2",
      title: "Inspection",
      body: "Design checks the build on stage before each release.",
      tag: "Acceptance testing",
    },
    {
      eyebrow: "Step 3",
      title: "Prevention",
      body: "Fix the recurring drift at the source, not on stage.",
      tag: "Design tokens",
    },
  ],
  transitions: [
    "“Collaborate early and often” moved intake into Jira",
    "Visibility showed where quality slipped after handoff",
    "The checks kept catching the same value drift",
  ],
  goal: "Every step had one goal: the next designer starts ahead, not from scratch.",
}

export const ibdFoundations: CaseStudy = {
  slug: "ibd-foundations",
  navLabel: "IBD design foundations",
  backdrop: { palette: "sweep", color: "rose" },
  title: "Building a design foundation at Investor's Business Daily",
  tags: ["Design ops", "Design QA", "Design tokens"],
  subhead:
    "I brought order to design at a 200+ person fintech company still running on newspaper-era processes, so the designers after me wouldn't start from scratch the way I did.",
  cardDescription:
    "Sprints, design QA and tokens that brought IBD into Dow Jones's shared system, so the next designer starts ahead.",
  stats: [
    { value: "3+ yrs", label: "Of two-week design sprints in Jira, with a groomed backlog and a pace we could sustain." },
    {
      value: "85%+",
      label: "Less time to a working prototype on IBD's new theme: about two months, after a redesign on the old kit ran over a year.",
    },
    { value: "180+", label: "IBD tokens mapped into the Dow Jones system, each color with a light and a dark value." },
    { value: "10–20", label: "Design requests groomed each week in one backlog, not passed along by word of mouth." },
  ],
  cardStats: [
    { value: "3+ yrs", label: "design sprints" },
    { value: "85%+", label: "less time to a prototype" },
    { value: "180+", label: "IBD tokens mapped" },
  ],
  summary: {
    context:
      "IBD began as a newspaper, and **its design processes were still print-era**. On a team of **2–\u20603 designers**, I took on **design ops** alongside my product design role: how requests came in, how builds got checked, and what components were made of.",
    problem:
      "Requests arrived **by word of mouth**, files lived wherever their designer left them, and QA checked whether pages worked, **not whether they matched the design**. With **no design system**, a change never cascaded, and every designer started from scratch.",
    whatIDid:
      "I made design work **visible in Jira sprints**, added **design acceptance testing (DAT)** before each release, then fixed the drift at its source: with Dow Jones's design ops team, I **defined IBD's tokens from scratch** and mapped them into the global design system.",
    impact:
      "IBD became **a theme in the Dow Jones design system** alongside WSJ, MarketWatch and Barron's, with **a light and a dark value for every color**. A stalled redesign that ran over a year became **a working prototype in about two months**. DAT's track record got me **trusted with the WSJ app's release**.",
  },
  featured: {
    type: "image",
    caption: "One Watchlists modal in three brand themes, light and dark: the Dow Jones base theme, IBD and WSJ.",
    src: "/work/ibd-foundations/cs2-payoff-modal-brands.png",
    width: 2880,
    height: 1800,
    alt: "The same Watchlists modal in the Dow Jones base theme (teal), the default every brand themes on top of, and in the IBD (navy) and WSJ (black) themes, in light and dark, each showing the error \"This name already exists.\"",
  },
  facts: [
    { label: "Role", value: "Senior UX Designer, then Product Designer; design ops alongside" },
    { label: "Team", value: "2–3 designers, 3–4 PMs, 2 business analysts" },
    { label: "Timeline", value: "Late 2020–2026: sprints to 2024, then the token migration" },
    { label: "Scope", value: "Design intake, sprints and QA; IBD's theme in the Dow Jones design system" },
  ],
  heroImage: {
    src: "/work/ibd-foundations/cs2-hero.png",
    alt: "Token sheets from four Dow Jones brands in a tilted collage: Barron's content tokens, IBD's action tokens in front and in focus, WSJ's action tokens in dark mode, and MarketWatch's component tokens.",
  },
  cardImage: {
    src: "/work/ibd-foundations/cs2-card-thumb.png",
    alt: "Token sheets from Barron's, IBD, WSJ and MarketWatch in a tilted collage, with IBD's in front.",
  },
  sections: [
    {
      id: "outcomes",
      eyebrow: "Outcomes",
      heading: "Order for the team, and a head start for every designer who came after me",
      blocks: [
        {
          type: "paragraph",
          text: "Design stopped being a game of telephone and became work with a backlog, a pace and a quality gate.",
        },
        {
          type: "outcomes",
          items: [
            {
              title: "A year became two months",
              text: "A redesign on the old kit ran over a year and stalled. On IBD's Figma theme, a colleague had a working prototype in about two months.",
            },
            {
              title: "A design gate before release",
              text: "DAT caught font, value and interaction drift before it shipped. Its track record is why leadership had me run it on the WSJ app.",
            },
            {
              title: "A seat at the table",
              text: "IBD became a theme in the Dow Jones global design system, alongside WSJ, MarketWatch and Barron's.",
            },
            {
              title: "Ready for agents",
              text: "Tokens made IBD's design values machine-readable, so I could point Claude Code at the library and switch on the IBD theme.",
            },
          ],
        },
      ],
    },
    {
      id: "problem",
      eyebrow: "The problem",
      heading: "Requests by word of mouth, design lost after handoff",
      blocks: [
        { type: "subheading", text: "Print-era processes in a digital product" },
        {
          type: "paragraph",
          text: "IBD began as a newspaper, and many of its processes were still old-school. Design requests arrived informally, passed along the grapevine. Management couldn't see how much design work was in progress, so nobody could say when the team was stretched.",
        },
        {
          type: "paragraph",
          text: "The work itself was scattered. Design files and deliverables lived wherever their designer left them.",
        },
        {
          type: "paragraph",
          text: "There was no design system, either. The team used a styled component library straight out of the box. Even then, designers didn't always know how to use it. Values were hard-coded, primitives were used directly as values, and a design change in one place didn't cascade to the rest.",
        },
        {
          type: "paragraph",
          text: "And after handoff, design was left in a void. It felt like we threw our work over a wall, never to be seen again until release. QA checked whether a page worked, not whether it matched the design. The pages that passed weren't broken, but weren't quite right.",
        },
        {
          type: "paragraph",
          text: "I felt every one of these gaps when I started. Most of what follows exists so the next designer wouldn't.",
        },
        { type: "quote", text: "Functional isn't the same as faithful to the design." },
        { type: "subheading", text: "The challenge" },
        {
          type: "paragraph",
          text: "The question I kept coming back to: how can we enable designers at IBD to work more efficiently and sustainably?",
        },
        {
          type: "paragraph",
          text: "The answer changed as we went. At first, we needed repeatable components and trackable work, so we wouldn't drift into silos and scope creep. After the Dow Jones acquisition, we needed a system that fit into Dow Jones's, sped up design and engineering, and that agentic tools could read clearly.",
        },
      ],
    },
    {
      id: "constraints",
      eyebrow: "Constraints",
      heading: "Building the process while doing the work",
      blocks: [
        {
          type: "paragraph",
          text: "I took this on alongside a full product design role, with no ops title, on a team that could fit around one table.",
        },
        {
          type: "list",
          items: [
            {
              lead: "A lean team.",
              text: "Never more than 2–3 designers at a time, working with 3–4 PMs and 2 business analysts across three product pods. The full team never passed 10.",
            },
            {
              lead: "Inherited culture.",
              text: "A 200+ person company with print-era habits. Changing the process meant changing habits, not just tools.",
            },
            {
              lead: "Covid.",
              text: "Our rituals had to move remote, including participatory exercises and workshops across teams.",
            },
            {
              lead: "The Dow Jones integration.",
              text: "Later, the process had to be refined and IBD's system migrated into the Dow Jones global design system.",
            },
          ],
        },
      ],
    },
    {
      id: "approach",
      eyebrow: "Approach",
      heading: "Make work visible, check it, then fix the source",
      blocks: [
        {
          type: "paragraph",
          text: "Each step built on the last. Design task tickets made the work visible. Visibility showed where quality slipped after handoff, so we added a check before release. Those checks kept catching the same kind of problem, so I fixed it at the source. Every step had the same goal: the next designer should have the right resources available, be able to focus on the problem instead of endless tweaking, and be protected from scope creep.",
        },
        ibdApproachSteps,

        { type: "subheading", text: "Starting with shared language" },
        {
          type: "paragraph",
          text: "Before changing any process, we needed to agree on what good looked like. I led the effort to define the product team's first design principles, using internal interviews, collective brainstorming, and an Airtable poll where the team voted on the ones we'd share:",
        },
        {
          type: "list",
          items: [
            { text: "Uncover the real problem" },
            { text: "Collaborate early and often" },
            { text: "Design for the customer" },
            { text: "Customers drive decisions" },
          ],
        },
        {
          type: "paragraph",
          text: "“Collaborate early and often” is why request intake moved into Jira.",
        },

        { type: "subheading", text: "1. Making work visible" },
        {
          type: "paragraph",
          text: "Every design request became a Jira ticket. PMs filed them, and design estimated, groomed and prioritized them in a backlog.",
        },
        {
          type: "paragraph",
          text: "Each week, we groomed 10–20 design items. PMs who needed design work, wanted to talk through a ticket or needed clarity came to that meeting. The conversation finally happened in one place.",
        },
        {
          type: "paragraph",
          text: "I ran my own two-week design sprints in Jira, with a Kanban board and retrospectives, and tracked velocity to keep a sustainable pace. All design artifacts and deliverables moved into Figma, with a file structure I helped standardize.",
        },
        {
          type: "paragraph",
          text: "Sizing took a correction. We started with Fibonacci points, borrowed from engineering. But design tasks are more ambiguous than engineering tasks, so we switched to T-shirt sizes. Agile worked once we shaped it for design instead of copying it.",
        },
        {
          type: "paragraph",
          text: "The payoff: whenever PMs or leadership asked about my bandwidth, I pointed them to the board. Capacity conversations ran on hard evidence instead of telephone.",
        },
        { type: "quote", text: "If it wasn't documented and tracked on our board, we weren't doing it. Period." },
        {
          type: "image",
          src: "/work/ibd-foundations/cs2-visibility-jira-board.png",
          width: 2048,
          height: 1121,
          alt: "Jira board for Design Sprint 10, with Ready for design, In progress, Review and Done columns holding IBD design tickets such as a cancellation UX plan, custom alerts, video page mocks and a checkout flow.",
        },

        { type: "subheading", text: "2. Checking the build before release" },
        {
          type: "paragraph",
          text: "Visibility fixed how work came in. We now needed to fix what came out.",
        },
        {
          type: "paragraph",
          text: "UI in production never lined up with our work. I raised it with the other designers: all of us needed a part in QA and UAT. Together we took it to the PMs and built design acceptance testing (DAT) into our process. Before each release, design reviewed the build on stage and flagged what didn't match: font discrepancies, wrong values, and missing or odd interactions. Design critiques ran alongside it, so work got a second look before it reached engineering, too.",
        },
        {
          type: "paragraph",
          text: "The practice traveled. While WSJ's lead designer focused on other projects, leadership trusted me to run DAT on the WSJ app before its market data redesign shipped. I tracked inconsistencies between the specs and the build on stage, and prioritized them by severity before release.",
        },
        {
          type: "image",
          caption: "WSJ app \"Sort by\" sheet: the Figma component next to the beta build, with my DAT note.",
          src: "/work/ibd-foundations/cs2-inspection-wsj-dat-sort.png",
          width: 1341,
          height: 1036,
          alt: "The WSJ app's \"Sort by\" sheet as the Figma component next to the beta build, with a note: the close button is thicker than in the component, and the padding above the \"Sort by\" header is inconsistent.",
        },
        {
          type: "image",
          caption: "My proposed fix for the market-hours banner.",
          src: "/work/ibd-foundations/cs2-inspection-market-hours-banner.png",
          width: 3888,
          height: 1164,
          alt: "Proposed market-hours banner for the WSJ app's markets section redesign, across four times of day: \"U.S. markets open in 2 hrs\" from 7:30 to 9:30 AM EST, no banner during trading, \"U.S. markets close in 2 hrs\" from 2 to 4 PM, and no banner overnight.",
        },

        { type: "subheading", text: "3. Fixing design debt at the source" },
        {
          type: "paragraph",
          text: "Most of what DAT caught was value drift: a font or a value that no longer matched the spec. Catching it on stage meant fixing the same kind of bug over and over. Tokens went after the root cause instead of the symptom.",
        },
        {
          type: "paragraph",
          text: "We started lean: another designer introduced a Figma starter kit, and we worked on an 8/4px grid, so every designer could start from the same base.",
        },
        {
          type: "paragraph",
          text: "After the acquisition came the bigger job: moving IBD into the Dow Jones global design system. There were no tokens to move. I sat down with Dow Jones's design ops team and defined IBD's foundations from scratch: primitives, color, type, spacing and shadows.",
        },
        {
          type: "paragraph",
          text: "Our pages had already been redesigned on the old styled library, so we mapped those values back to Dow Jones's semantic tokens after the fact. Some roles had no IBD value at all. IBD had never had an alternative color palette, for example, so I worked one out with them.",
        },
        {
          type: "paragraph",
          text: "IBD had no dark mode, either. Mapping its foundations to Dow Jones's tokens gave it one: 180+ tokens, each color with a light and a dark value. Where IBD had no existing value to migrate, I started from the system's out-of-the-box value, so every role had a working starting point.",
        },
        {
          type: "image",
          src: "/work/ibd-foundations/cs2-prevention-token-anatomy.png",
          width: 2880,
          height: 795,
          alt: "Token naming formula: category / subcategory / token kind - degree or modifier, with the examples action/primary-low and comp/button/solid/primary-hover.",
        },
        {
          type: "imagePair",
          caption: "Content tokens for text and icons. Many had no IBD value before this; the alternative palette was new.",
          items: [
            {
              label: "Light",
              src: "/work/ibd-foundations/cs2-prevention-content-tokens-light.png",
              width: 1920,
              height: 4415,
              alt: "IBD's content token sheet in light mode: neutral tokens from content/contrast to content/inverse, and colorful tokens for primary, alternative, positive and negative in low and high contrast, plus content/attention, each with an \"Aa\" sample.",
            },
            {
              label: "Dark",
              src: "/work/ibd-foundations/cs2-prevention-content-tokens-dark.png",
              width: 1920,
              height: 4414,
              alt: "The same IBD content token sheet in dark mode, with each token's dark value.",
            },
          ],
        },
        {
          type: "paragraph",
          text: "By the end, IBD's foundations were mapped to existing Dow Jones tokens and logged as a theme variable that switches on in Dow Jones's base component library. IBD became a theme alongside WSJ, MarketWatch and Barron's. In the design library, a change to a base value now cascades everywhere it's used.",
        },
        {
          type: "paragraph",
          text: "I pushed for it because I knew what it would unlock. Future design work would move much faster, the design debt would stop piling up, and we'd finally have a reason to talk with engineering about implementing tokens. Proper token names would also give AI the context to read our designs correctly.",
        },
        {
          type: "paragraph",
          text: "That's how Dow Jones's system works: you pull the base form of a component or atom, and the brand theme applies on top. The universal ticker is a good example. One base ticker takes on WSJ, Barron's or MarketWatch styling automatically. With its foundations mapped, IBD could finally be part of that.",
        },
        {
          type: "image",
          src: "/work/ibd-foundations/cs2-prevention-universal-ticker-themes.png",
          width: 1596,
          height: 1160,
          alt: "Diagram of one base index ticker branching into WSJ, WSJ+, Barron's and MarketWatch versions, each styled by its brand theme, in dark and light.",
        },
        {
          type: "paragraph",
          text: "It also meant we could go back and reassign the right tokens to past redesigns, so future changes could finally cascade outward.",
        },

        { type: "subheading", text: "The payoff" },
        {
          type: "paragraph",
          text: "IBD's article pages show the difference. From June 2019 to September 2020, a designer tried to redesign them on the out-of-the-box kit. The ideas were great, but the file was full of hard-coded values, primitives used directly and text with no linked tokens. The project ran over a year, the designer left, and it died.",
        },
        {
          type: "paragraph",
          text: "Nobody picked it up again until a colleague took it over in 2026. This time, IBD's brand theme was set up in Figma. Her working prototype took about two months, much of it spent aligning the team on design direction.",
        },

        { type: "subheading", text: "The rest of the toolkit" },
        {
          type: "paragraph",
          text: "Around those three moves, I filled in what a new designer would need: a UX roadmap, design file templates, goal-setting and reflection, research plans, and a rough user research repository in Airtable.",
        },
      ],
    },
    {
      id: "reflection",
      eyebrow: "Reflection",
      heading: "I built what I wish I'd had on day one",
      blocks: [
        {
          type: "paragraph",
          text: "Honestly, most of this started as a way to make my own job easier and stay sane amid the chaos. I could only hope it would help the designers who came after me.",
        },
        { type: "subheading", text: "Where design ops began for me" },
        {
          type: "paragraph",
          text: "I learned agile here by doing it. That thread runs straight to my PMP and CSM.",
        },
        { type: "subheading", text: "What I learned" },
        {
          type: "paragraph",
          text: "Shape the process to the work. Fibonacci points didn't fit design's ambiguity; T-shirt sizes did. And fix the root cause, not the symptom: DAT kept catching value drift, and tokens went after the source. None of it needed a big-bang overhaul. Small steps, taken over several years, got us there.",
        },
        { type: "subheading", text: "Process earns trust" },
        {
          type: "paragraph",
          text: "A consistent DAT practice at IBD is why I was handed WSJ's release. By the end, the team felt like it had reached norming and performing.",
        },
        { type: "subheading", text: "What I'd do differently" },
        {
          type: "paragraph",
          text: "I'd work much more closely with engineering, trading what each side knows, written down or not. I never had a good grasp of how IBD's engineers worked or how their stack was set up. We were mid-migration, and I couldn't tell whether they were mapping our tokens to their system, or how. My favorite projects were the ones where I sat next to the developers. With much of the team offshore, we still had a long way to go.",
        },
        { type: "subheading", text: "Looking ahead" },
        {
          type: "paragraph",
          text: "If IBD ever rebrands, the groundwork is in place. A new identity could start from base values instead of redesigning every component.",
        },
        { type: "subheading", text: "What I see now" },
        {
          type: "paragraph",
          text: "The discipline that made design work visible to people is the same one that makes it readable to agents. Tokens let AI read design values; tickets on a central board let it read the work. Agents can only track, report on and flag what's documented, so a request made by telephone is invisible to automation too. It's why I'm building my own portfolio in Linear sprints with an insights log.",
        },
        {
          type: "paragraph",
          text: "It's also where the quote pages story starts: with IBD as a theme in the shared library, I could point Claude Code at it and switch the theme on.",
        },
      ],
    },
  ],
}
