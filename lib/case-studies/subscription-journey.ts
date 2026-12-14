import type { CaseStudy } from "./types"

export const subscriptionJourney: CaseStudy = {
  slug: "subscription-journey",
  navLabel: "IBD subscription journey",
  backdrop: { palette: "sweep", color: "clay" },
  status: "coming-soon",
  title: "Rebuilding IBD's subscription journey, from cart to cancellation",
  tags: ["Checkout", "Onboarding", "Retention"],
  subhead: "",
  cardDescription:
    "I fixed a buggy checkout, added onboarding after purchase, and let subscribers see renewals and cancel on their own.",
  stats: [
    { value: "$650K", label: "Revenue recovered" },
    { value: "+14 pts", label: "Onboarding retention" },
    { value: "−12%", label: "Cart abandonment" },
  ],
  facts: [],
  cardImage: {
    src: "/work/subscription-journey/cs4-card-thumb.png",
    alt: "IBD's subscription journey: checkout with PayPal, Apple Pay and Amazon Pay on desktop, a watchlist onboarding step and a cancellation save offer on mobile.",
  },
  sections: [],
}
