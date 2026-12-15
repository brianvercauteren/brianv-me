export const site = {
  url: "https://brianv.me",
  email: "brian.g.vercauteren@gmail.com",
  linkedin: "https://www.linkedin.com/in/brianvercauteren/",
  // Built by `npm run resume:pdf` from lib/resume/design.ts. Set to null to hide every Resume link.
  resume: "/Brian-Vercauteren-Resume.pdf" as string | null,
  // The build story on Medium, linked from "Principles I work by" and the footer colophon.
  buildStory:
    "https://medium.com/@brian.g.vercauteren/curiosity-over-fear-reviving-my-portfolio-by-building-it-myself-c647fb6c99d5",
} as const

// Homepage meta description, also the fallback for pages without their own.
export const homeDescription =
  "Brian Vercauteren is a product designer with eight years designing financial tools, data-rich pages and design systems, most recently at Dow Jones."
