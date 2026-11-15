import type { CaseStudy } from "./types"

export const swingtraderApp: CaseStudy = {
  slug: "swingtrader-app",
  backdrop: { palette: "sweep", color: "leaf" },
  status: "coming-soon",
  title: "Redesigning the SwingTrader app into a shippable MVP",
  tags: ["Mobile app", "Component library", "MVP scoping"],
  subhead: "",
  cardDescription:
    "Two designers left two hard-coded files. I redesigned the app, cut it to an MVP, and rebuilt it on one library.",
  intro: [],
  stats: [
    { value: "3 mos", label: "MVP prototype" },
    { value: "2 → 1", label: "Files unified" },
    { value: "5", label: "Features cut" },
  ],
  facts: [],
  cardImage: {
    src: "/work/swingtrader-app/cs3-card-thumb.png",
    alt: "SwingTrader app on two iPhones: the Current Trades list in light mode and the Market screen in dark mode.",
  },
  sections: [],
}
