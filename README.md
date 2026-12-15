# brianv.me

[![brianv.me — I make complex products feel intuitive.](public/og-image.png)](https://brianv.me)

The portfolio of **Brian Vercauteren**, a product designer with eight years designing financial tools, data-rich pages and the design systems behind them, most recently at Dow Jones for The Wall Street Journal and Investor's Business Daily, with shared components for MarketWatch and Barron's.

**Live site → [brianv.me](https://brianv.me)**

I designed and built this site myself, with AI agents as collaborators. This repo is the source, and it's public so you can see how the work is put together, not just how it looks.

## Case studies

- [Redesigning stock quote pages at The Wall Street Journal](https://brianv.me/work/wsj-quote-pages)
- [Building a design foundation at Investor's Business Daily](https://brianv.me/work/ibd-foundations)
- [Redesigning the SwingTrader app into a shippable MVP](https://brianv.me/work/swingtrader-app)
- Rebuilding IBD's subscription journey, from cart to cancellation *(coming soon)*

## How it's built

I ran the build like a product team of one: scoped an MVP, kept a backlog, and shipped in sprints.

| Step | Tool | What it's for |
| --- | --- | --- |
| Plan | **Linear** | Every task, spec and prompt starts as an issue |
| Design in code | **v0** | Visual changes I need to see to judge: layout, color, spacing, motion |
| Build | **Claude Code** | Structure and infrastructure: markup, accessibility, data, refactors |
| Review | **GitHub** | Changes land as pull requests linked to their Linear issue |
| Ship | **Vercel** | Preview deploy on every PR, production on merge |

Because Linear, GitHub, v0, Claude and Vercel all share the same issue context, each tool knows what the others are working on.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui on Base UI · Vercel Analytics · Playwright (for the resume PDF and social image)

## Design system

The site runs on a two-layer token system, the same way I'd set one up on a product team.

- **Primitives** ([`design-tokens/primitives.json`](design-tokens/primitives.json)) are the raw values: a nature-named palette (sage, pine, sky, leaf, sun, rose, plum, clay, brick), type, spacing, radius and motion.
- **Semantic tokens** ([`design-tokens/semantic.json`](design-tokens/semantic.json)) name each value by its role (`background`, `primary`, `muted-foreground`…) and point back to a primitive. Role names match shadcn/ui, so components pick them up without overrides.
- [`app/globals.css`](app/globals.css) is where the tokens live in code. Any change there is mirrored to the JSON in the same commit, so the two never drift.

Components use semantic tokens and Tailwind classes only, with no hard-coded values. Change a primitive and it carries through the whole site, including the diagrams in the case studies, which are coded on the page instead of exported as images.

Headlines are set in Gabarito and body text in Instrument Sans.

## Project structure

```
app/                 Routes: home, /about, /work/[slug], /resume/[variant]
components/          UI, grouped by page (home, about, case-study, resume)
components/ui/       shadcn/ui primitives
lib/case-studies/    Each case study as a typed data file
lib/resume/          Resume content
design-tokens/       Primitive and semantic tokens (JSON)
scripts/             Resume PDF and Open Graph image generators
```

Case studies are written as data ([`lib/case-studies/`](lib/case-studies/)), not as one-off pages. One template renders all of them, so every study gets the same summary, outcomes, table of contents and media lightbox.

## Running locally

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

## Resume

The resume is a page on this site (`/resume/design`), styled by the same tokens, then printed to [`public/Brian-Vercauteren-Resume.pdf`](public/Brian-Vercauteren-Resume.pdf).

- Content: `lib/resume/design.ts`
- Template: `components/resume/resume-sheet.tsx`
- Rebuild the PDF after a content or token change: run `npm run dev`, then `npm run resume:pdf` in a second terminal, and commit the PDF.
- Tailor one for an application: copy `design.ts` to `lib/resume/<company>.ts`, set `published: false` and an `output` under `resumes/` (ignored by git), add it to `lib/resume/index.ts`, then run `npm run resume:pdf -- <company>`.

The social share image works the same way: `npm run og:image` renders `public/og-image.png` from the tokens.

## Get in touch

- Site: [brianv.me](https://brianv.me)
- LinkedIn: [linkedin.com/in/brianvercauteren](https://www.linkedin.com/in/brianvercauteren/)
- Email: [brian.g.vercauteren@gmail.com](mailto:brian.g.vercauteren@gmail.com)

## Rights

All case studies, images, and design work are © Brian Vercauteren. All rights reserved. Work from Dow Jones brands is shown for portfolio purposes only.
