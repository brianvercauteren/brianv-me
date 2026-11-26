# brianvercauteren-com
Personal portfolio site for Brian Vercauteren.

**Live site:** coming soon

## Stack
- Built with v0 (Next.js)
- Deployed on Vercel
- Work tracked in Linear

## Running locally
npm install
npm run dev

## Resume
The resume is a page in this site (`/resume/design`), styled by the paper theme in `app/globals.css`, and printed to `public/Brian-Vercauteren-Resume.pdf`.

- Content: `lib/resume/design.ts`
- Template: `components/resume/resume-sheet.tsx`
- Rebuild the PDF after a content or token change: run `npm run dev`, then `npm run resume:pdf` in a second terminal, and commit `public/Brian-Vercauteren-Resume.pdf`
- Tailor one for an application: copy `design.ts` to `lib/resume/<company>.ts`, set `published: false` and an `output` under `resumes/` (ignored by git), add it to `lib/resume/index.ts`, then run `npm run resume:pdf -- <company>`

## Content
All case studies, images, and design work are © Brian Vercauteren. All rights reserved.
