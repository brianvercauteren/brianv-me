import type { CaseStudy } from "./types"

export const swingtraderApp: CaseStudy = {
  slug: "swingtrader-app",
  navLabel: "SwingTrader app redesign",
  backdrop: { palette: "sweep", color: "leaf" },
  title: "Redesigning the SwingTrader app into a shippable MVP",
  tags: ["Mobile app", "Component library", "MVP scoping"],
  subhead:
    "Two designers left two hard-coded files. I turned them into one MVP the team agreed to build, on one library.",
  cardDescription:
    "Two designers left two hard-coded files. I redesigned the app, cut it to an MVP, and rebuilt it on one library.",
  stats: [
    { value: "3 mos", label: "From two inherited files to a scoped MVP prototype the team signed off on." },
    {
      value: "2 → 1",
      label: "Inherited design files rebuilt as one component and style library, with a light and a dark value for every color.",
    },
    { value: "5", label: "Features moved to the backlog, with their designs archived, so three engineers could build v1." },
    { value: "~10K", label: "Subscribers the redesign would reach, on an app with 50,000+ Google Play downloads." },
  ],
  cardStats: [
    { value: "3 mos", label: "MVP prototype" },
    { value: "2 → 1", label: "Files unified" },
    { value: "5", label: "Features cut" },
  ],
  summary: {
    context:
      "SwingTrader is IBD's app for swing traders: **trade alerts, charts and video updates** from IBD's experts, for **about 10,000 subscribers**. Like IBD's other apps, it **wasn't on the Dow Jones design system** and had its own styles.",
    problem:
      "The app was **slow, buggy and hard to read**. **Two redesigns had stalled** before development. They left **two hard-coded files**, raw user tests no one had synthesized, and a feature list **too big for a first release**.",
    whatIDid:
      "I **synthesized the user tests** and audited both files, then **scoped the MVP with the PM and engineers**, cutting five features. I **built one token-based library** for light and dark mode, then designed the screens on it.",
    impact:
      "The **first redesign the whole team said yes to**: signed off, greenlit and **placed on the IBD roadmap**. It **didn't ship** when priorities shifted, but the plan and the file are **ready to pick up**.",
  },
  featured: {
    type: "imagePair",
    items: [
      {
        label: "Legacy app",
        src: "/work/swingtrader-app/cs3-featured-legacy-current-trades.png",
        width: 780,
        height: 1603,
        alt: "The legacy app's Current Trades screen: a dense table of positions with IBD Buy Zone tags, above a purple nav bar with a neon green active tab.",
      },
      {
        label: "Final design",
        src: "/work/swingtrader-app/cs3-featured-final-current-trades.png",
        width: 780,
        height: 1603,
        alt: "The redesigned Current Trades screen: one card per trade, each with its date, price, change, position size and gain or loss.",
      },
    ],
  },
  facts: [
    { label: "Role", value: "Lead Product Designer, IBD (Dow Jones)" },
    { label: "Team", value: "Me, a PM and 3 mobile engineers" },
    { label: "Timeline", value: "March to June 2024 (3 months)" },
    { label: "Scope", value: "MVP redesign, component library, light and dark tokens" },
  ],
  heroImage: {
    src: "/work/swingtrader-app/cs3-hero.png",
    alt: "The redesigned SwingTrader app on four iPhones: the sign-in screen, Current Trades, the Market screen in dark mode, and a trade's setup, goal and stop loss.",
  },
  cardImage: {
    src: "/work/swingtrader-app/cs3-card-thumb.png",
    alt: "SwingTrader app on two iPhones: the Current Trades list in light mode and the Market screen in dark mode.",
  },
  sections: [
    {
      id: "outcomes",
      eyebrow: "Outcomes",
      heading: "The first redesign the team agreed to build",
      blocks: [
        {
          type: "paragraph",
          text: "Two redesigns had stalled before mine. This one got the whole team to yes.",
        },
        {
          type: "outcomes",
          items: [
            {
              title: "Signed off and roadmapped",
              text: "Stakeholders signed off, the PM and engineers greenlit it, and it went on the IBD roadmap.",
            },
            {
              title: "A scope three engineers could build",
              text: "Five features moved to the backlog, with their designs archived for when the team had room.",
            },
            {
              title: "One library, light and dark",
              text: "Every color and type value is a semantic token, so dark mode is a second set of values, not a second set of screens.",
            },
            {
              title: "Ready to pick up",
              text: "One file, a light-to-dark token map the engineers thanked me for, and the archived designs.",
            },
          ],
        },
        {
          type: "paragraph",
          text: "It hasn't shipped. Amid the Dow Jones acquisition and organizational shifts, more critical projects moved ahead of it.",
        },
      ],
    },
    {
      id: "problem",
      eyebrow: "The problem",
      heading: "Two stalled redesigns, and an app falling behind",
      blocks: [
        { type: "subheading", text: "An app on its last legs" },
        {
          type: "paragraph",
          text: "SwingTrader is IBD's app for swing traders. IBD's experts post trade ideas and alert subscribers when they add, remove or change a position. Traders pay for those ideas to arrive on time.",
        },
        {
          type: "paragraph",
          text: "The app was falling behind the rest of IBD: slow, buggy and hard to read. At its worst, it showed a raw server error instead of a screen. The nav bar put a neon green active tab on a vibrant purple fill. It passed contrast, but it was loud and unbalanced, and it looked like something out of the dot-com era.",
        },
        {
          type: "paragraph",
          text: "Like IBD's other apps, it wasn't on the Dow Jones design system. Each app had its own styles and colors.",
        },
        {
          type: "imagePair",
          caption: "The legacy app.",
          items: [
            {
              src: "/work/swingtrader-app/cs3-problem-legacy-past-trades.png",
              width: 780,
              height: 1591,
              alt: "The legacy app's Past Trades screen: a table of past trades under a purple header, with a neon green active tab in the purple nav bar.",
            },
            {
              src: "/work/swingtrader-app/cs3-problem-legacy-server-error.png",
              width: 780,
              height: 1591,
              alt: "A raw server error page, \"Server Error in '/mobile' Application,\" shown in place of the legacy app's screen.",
            },
          ],
        },
        { type: "subheading", text: "Two attempts, no plan" },
        {
          type: "paragraph",
          text: "Two designers had already tried to fix it. Each brought their own process, components and research. Both left before development started. Then company priorities pulled the team elsewhere.",
        },
        { type: "paragraph", text: "Here's what I inherited:" },
        {
          type: "list",
          items: [
            { text: "Two disconnected design files, one from each designer" },
            { text: "No component library and no tokens: every color and text style was hard-coded" },
            { text: "Raw notes from user tests of the earlier designer's prototype, with no synthesis" },
            { text: "A proposed feature set the PM and engineers couldn't build for a first release" },
          ],
        },
        {
          type: "paragraph",
          text: "The challenge wasn't redesigning an app. It was turning two half-finished visions into one plan the team could ship, and making sure it wouldn't stall a third time.",
        },
      ],
    },
    {
      id: "constraints",
      eyebrow: "Constraints",
      heading: "A small team and a short runway",
      blocks: [
        {
          type: "paragraph",
          text: "I had about three months, one PM and three mobile engineers. Whatever we planned had to fit that.",
        },
        {
          type: "list",
          items: [
            { lead: "Small team.", text: "With three engineers, anything complex in v1 had to stay small." },
            { lead: "Three months.", text: "From late March to June 2024." },
            { lead: "Inherited work.", text: "Two files from designers who had left, and no library to build on." },
            {
              lead: "A chart I couldn't redesign.",
              text: "The Trade Setup price chart is drawn by an internal backend, so it stayed as it was.",
            },
            {
              lead: "Company context.",
              text: "The Dow Jones acquisition and organizational shifts, which later moved more critical projects ahead of this one.",
            },
          ],
        },
      ],
    },
    {
      id: "approach",
      eyebrow: "Approach",
      heading: "Agree on what to build, then build the system, then the screens",
      blocks: [
        {
          type: "paragraph",
          text: "Each step set up the next. The tests showed what traders needed, scoping turned that into a plan engineering could build, the system made the plan cheap to change, and the screens came last.",
        },
        {
          type: "steps",
          steps: [
            {
              eyebrow: "Step 1",
              title: "Synthesize",
              body: "Find what traders needed in the user tests and reviews.",
              tag: "Thematic analysis",
            },
            {
              eyebrow: "Step 2",
              title: "Scope",
              body: "Turn the findings into a plan three engineers could build.",
              tag: "MVP scoping",
            },
            {
              eyebrow: "Step 3",
              title: "System",
              body: "One token-based library, so the plan is cheap to change.",
              tag: "Design tokens",
            },
            {
              eyebrow: "Step 4",
              title: "Screens",
              body: "Design the MVP on the system, in light and dark.",
              tag: "MVP screens",
            },
          ],
          transitions: [
            "The findings showed what v1 had to hold",
            "With scope set, the foundation came first",
            "Tokens made every screen cheap to change",
          ],
        },
        { type: "subheading", text: "1. Starting with what the tests already said" },
        {
          type: "paragraph",
          text: "I didn't start from a blank canvas. I audited both files to see what each designer had decided, and where they disagreed.",
        },
        {
          type: "paragraph",
          text: "The earlier designer had tested a prototype with 13 participants, but the notes were raw. No one had synthesized them, so I ran a thematic analysis: about 175 notes, grouped by screen.",
        },
        {
          type: "paragraph",
          text: "The clearest finding: 7 participants weren't sure whether Current Trades were their own trades or SwingTrader's picks. Others asked for entry and exit prices, didn't recognize the filter icon, or found an FAQ that wasn't a list of questions.",
        },
        {
          type: "paragraph",
          text: "App Store and Google Play reviews filled the rest. Three complaints kept coming up: the app crashed, chart screenshots couldn't be pinch-zoomed, and videos from the SwingTrader team never showed up in the app. Performance was engineering's to fix. The other two went straight into the MVP.",
        },
        {
          type: "quote",
          text: "I love IBD, their content is second to none. This app barely works. … As much as swingtrader service costs, please make a worthwhile app!",
          attribution: "Google Play review, 2 stars, February 2025",
        },
        {
          type: "quote",
          text: "If you use your fingers to try and zoom out nothing happens.",
          attribution: "App Store review, 2 stars, August 2020",
        },
        {
          type: "quote",
          text: "…when there is an alert, you have to play a game of where's Waldo to actually see what the alert symbol is.",
          attribution: "App Store review, 1 star, February 2023",
        },
        {
          type: "image",
          src: "/work/swingtrader-app/cs3-approach1-thematic-analysis.png",
          width: 3406,
          height: 1110,
          alt: "Part of the thematic analysis board for the Trades screen: notes grouped into first impressions, confused by the Trades section, and sure about it. Most confused notes ask whether the trades are the user's own or SwingTrader's picks.",
        },
        { type: "subheading", text: "2. Scoping with the people building it" },
        {
          type: "paragraph",
          text: "The earlier design asked for more than a first release could hold. With my findings, the PM, the engineers and I weighed each feature against technical cost, the timeline and what the tests showed. A lot of it wasn't a must-have for a release.",
        },
        { type: "paragraph", text: "We cut five features from v1:" },
        {
          type: "list",
          items: [
            {
              lead: "Performance tab.",
              text: "SwingTrader's results and your own, as two screens under a segmented control. Participants liked it, but 6 couldn't tell the two apart, and it was too complex for v1.",
            },
            { lead: "Watchlist tab.", text: "Too complex for three engineers. v1 improvements had to stay small." },
            {
              lead: "Position size calculator.",
              text: "Helpful, but not critical to acting on an alert. Participants were split, and several already used their own spreadsheet or calculator.",
            },
            {
              lead: "FAQ section.",
              text: "Participants expected a list of questions and found videos, Scorecard and Webinars. A customer support link covered v1.",
            },
            {
              lead: "Logos and filters.",
              text: "Company logo thumbnails had no reliable image source, and broken logos outweighed the delight. Filters on Past Trades were scaled back too, with fuller filtering saved for later.",
            },
          ],
        },
        {
          type: "paragraph",
          text: "Cutting personal performance and watchlists did more than save engineering time. It made the app clearly about IBD experts' picks. My read is that traders already have one main place where they track their own positions, and keeping track in yet another app is a hassle. One participant said they'd skip personal performance because they track trades in their own spreadsheet.",
        },
        {
          type: "paragraph",
          text: "Nothing was thrown away. I archived the designs, and each feature moved to the backlog, ready to come back when the team had room. For the first time, design and engineering were looking at the same plan.",
        },
        {
          type: "scope",
          columns: [
            { title: "In v1", items: ["Trades: Current and Past", "Market", "Alerts", "Videos", "More"], note: "iOS and Android, in light and dark mode." },
            { title: "Backlog", items: ["Position size calculator", "Performance tab", "Watchlists", "FAQs", "Filter improvements"], note: "Designs archived, ready for a later release." },
          ],
        },
        { type: "subheading", text: "3. Building the system before the screens" },
        {
          type: "paragraph",
          text: "With scope set, I built the foundation first: a component library and a variable system in Figma. Every color and text value points to a semantic token, a role like \"primary text\" or \"surface,\" not a hex code.",
        },
        {
          type: "paragraph",
          text: "That one choice did three jobs. It replaced the hard-coded values I'd inherited. It let me switch the whole app between light and dark mode. And it gave me one place to change a color or value, instead of hunting it down screen by screen.",
        },
        {
          type: "paragraph",
          text: "I also wrote a doc mapping every light mode token to its dark mode value. The engineers thanked me for it.",
        },
        {
          type: "tokenRoles",
          fromLabel: "Light mode",
          toLabel: "Dark mode",
          source: { name: "Brand purple", hex: "#563D93", detail: "15 tokens" },
          roles: [
            { hex: "#A994FF", role: "Active and selected", detail: "7 tokens", tokens: ["navbar-item-text-active", "navbar-item-bg-active", "link-primary-text", "checkbox-bg-checked", "slider-bg-selected", "slider-endpoint-default", "button-tertiary-stroke-selected"] },
            { hex: "#563D93", role: "Filled surfaces", detail: "4 tokens, unchanged", tokens: ["button-primary-fill", "header-bg-gradient-left", "segmented-bg-selected", "video-button-fill"] },
            { hex: "#FFFFFF", role: "Brand ink", detail: "4 tokens", tokens: ["ink-brand", "button-secondary-stroke", "button-secondary-text", "icon-interactive-primary"] },
          ],
          example: {
            label: "Applied to the nav bar's active tab",
            modes: [
              { name: "Light", surface: "#FFFFFF", pill: "#563D93", icon: "#FFFFFF", text: "#563D93" },
              { name: "Dark", surface: "#121726", pill: "#A994FF", icon: "#121726", text: "#A994FF" },
            ],
            note: "Active tab label contrast: 8.45:1 in light mode and 7.11:1 in dark (AAA). The legacy app's neon green also passed, at 6.18:1 (AA).",
          },
          caption: "One brand color, three dark-mode roles.",
        },
        { type: "subheading", text: "4. Designing the MVP" },
        {
          type: "paragraph",
          text: "The MVP kept what traders open the app for, alerts, charts and video updates, and fixed what the tests and reviews pointed at.",
        },
        { type: "subheading", text: "Trade cards that say whose trade it is" },
        {
          type: "paragraph",
          text: "The top finding was confusion about whose trades these were. I rebuilt the card's hierarchy around the experts' call: the team's rationale, target, stop loss and position size, plus entry and exit prices with the change between them emphasized. The \"New\" badge stayed, so traders can spot a trade just added to SwingTrader's curated list. The IBD Buy Zone badge came off the Current Trades tab. It showed that a stock was in the buy range the experts set in the trade setup, but it cluttered the cards, and some participants weren't sure at first what it meant.",
        },
        {
          type: "image",
          caption: "Legacy app",
          src: "/work/swingtrader-app/cs3-approach4-card-legacy.png",
          width: 1170,
          height: 171,
          alt: "A legacy trade row for ARKK: position size, price and change, an In IBD Buy Zone tag and the percent change, in one dense line.",
        },
        {
          type: "image",
          caption: "Inherited design",
          src: "/work/swingtrader-app/cs3-approach4-card-inherited.png",
          width: 1170,
          height: 236,
          alt: "An inherited-design trade card for AAPL with New and IBD Buy Zone badges, gain or loss, date added, volume change and price.",
        },
        {
          type: "image",
          caption: "Final design",
          src: "/work/swingtrader-app/cs3-approach4-card-final.png",
          width: 1170,
          height: 336,
          alt: "The final trade card for RSP: entry date, a New badge, price and change, position size and gain or loss.",
        },
        { type: "subheading", text: "Color that only means \"tap me\"" },
        {
          type: "paragraph",
          text: "The old app used brand colors on static headers and text, so they looked tappable. I took brand color off anything that wasn't interactive. The neon-green-on-purple nav was rebuilt at the token level. It already passed contrast, but the new colors are calmer and more balanced, and every screen using them changed at once.",
        },
        {
          type: "image",
          caption: "Legacy app",
          src: "/work/swingtrader-app/cs3-approach4-nav-legacy.png",
          width: 1170,
          height: 243,
          alt: "The legacy nav bar: a neon green Current Trades tab on a purple fill, next to Past Trades, Market Action, Recent Alerts and More.",
        },
        {
          type: "image",
          caption: "Inherited design",
          src: "/work/swingtrader-app/cs3-approach4-nav-inherited.png",
          width: 1170,
          height: 289,
          alt: "The inherited design's nav bar: Trades active in a purple square, then Market, Alerts, Performance and More.",
        },
        {
          type: "image",
          caption: "Final design",
          src: "/work/swingtrader-app/cs3-approach4-nav-final.png",
          width: 1170,
          height: 297,
          alt: "The final nav bar: Trades active in a purple square, then Market, Alerts, Videos and More, with Dow Jones icons.",
        },
        {
          type: "image",
          caption: "Legacy app",
          src: "/work/swingtrader-app/cs3-approach4-header-legacy.png",
          width: 1170,
          height: 182,
          alt: "The legacy app's header: \"Current Trades\" in capitals on a purple bar.",
        },
        {
          type: "image",
          caption: "Inherited design",
          src: "/work/swingtrader-app/cs3-approach4-header-inherited.png",
          width: 1170,
          height: 403,
          alt: "The inherited design's header: a SwingTrader wordmark, a large \"Trades\" title and Current, Past and Watchlist tabs on a purple gradient.",
        },
        {
          type: "image",
          caption: "Final design",
          src: "/work/swingtrader-app/cs3-approach4-header-final.png",
          width: 1170,
          height: 373,
          alt: "The final header: a centered \"Trades\" title in the standard iOS style, with Current and Past tabs on a purple gradient.",
        },
        { type: "subheading", text: "Icons from the Dow Jones family" },
        {
          type: "paragraph",
          text: "I updated the whole icon library to match the Dow Jones ecosystem, so SwingTrader's icons look like the rest of the company's products. The filter icon now reads as a filter.",
        },
        {
          type: "imagePair",
          items: [
            {
              label: "Inherited design",
              src: "/work/swingtrader-app/cs3-approach4-empty-inherited.png",
              width: 780,
              height: 1689,
              alt: "The empty Trades screen in the inherited design: a purple \"No current trades\" title, Current, Past and Watchlist tabs, and Performance in the nav.",
            },
            {
              label: "Final design",
              src: "/work/swingtrader-app/cs3-approach4-empty-final.png",
              width: 780,
              height: 1688,
              alt: "The empty Trades screen in the final design: a dark \"No current trades\" title, Current and Past tabs, the standard iOS header, and Videos in the nav.",
            },
          ],
        },
        {
          type: "paragraph",
          text: "Also in the MVP: the standard iOS header in place of a custom one that looked more like an Android app (and was harder to build), a Videos tab in the main nav, tooltips on unfamiliar terms, alerts you can sort by entry date or symbol, pinch-to-zoom charts, and dark mode signed off for v1.",
        },
      ],
    },
    {
      id: "reflection",
      eyebrow: "Reflection",
      heading: "Inheriting work is its own design problem",
      blocks: [
        {
          type: "paragraph",
          text: "The designers before me produced great work. That wasn't the issue. What was missing was a scope the whole team could agree to build. Now my thinking on inherited projects is: what was done, what was decided earlier (and why), and what can this team actually build?",
        },
        { type: "subheading", text: "What the research taught me" },
        {
          type: "paragraph",
          text: "A feature people like isn't automatically a \"must have\" feature for v1. Participants liked personal performance, but many traders likely track their positions somewhere else already. Leaving it out made the app clearer about what it is: IBD's experts' picks on shorter term trades.",
        },
        { type: "subheading", text: "What I'd do differently" },
        {
          type: "paragraph",
          text: "I'd go past pinch-to-zoom. We were showing desktop screenshots of past trades on a phone, and zoom only makes a bad format bearable. A better answer is a responsive mobile view of the trade, clearly marked as no longer live with some sort of visual indicator.",
        },
        {
          type: "paragraph",
          text: "I'd bring the Buy Zone badge back in a better form. Participants valued it; the problem was the treatment, not the information. A quieter visual, or a filter for stocks currently in the buy zone, could keep it without the clutter.",
        },
        {
          type: "paragraph",
          text: "I'd also set success metrics with the PM at kickoff, so they'd be part of the plan the team signed off on.",
        },
        {
          type: "paragraph",
          text: "Looking back, I'd also build a working prototype early, with AI tools. Engineers could react to something real, and the feasibility conversations that shaped our cuts could start sooner.",
        },
        { type: "subheading", text: "How I'd measure it" },
        {
          type: "paragraph",
          text: "With no launch, there are no post-launch numbers. I'd track subscriber retention, the store rating, crash-free sessions and whether the three review complaints fade, each against the current app.",
        },
      ],
    },
  ],
}
