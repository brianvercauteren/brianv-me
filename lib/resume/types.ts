/**
 * Text fields accept **double asterisks** around a figure to mark it as a
 * key number. The template renders those in the accent color.
 */
export type ResumeRole = {
  title: string
  /** Team or product area, shown after the title. */
  team?: string
  dates: string
  bullets: string[]
}

export type ResumeEmployer = {
  name: string
  /** Short context after the name, e.g. the brands covered. */
  note?: string
  roles: ResumeRole[]
}

export type ResumeContact = {
  label: string
  href?: string
}

export type Resume = {
  /** URL segment: /resume/<slug>. */
  slug: string
  /**
   * Published resumes are built into the live site. Unpublished ones
   * (tailored to one application) only render in local development.
   */
  published: boolean
  /** Where `npm run resume:pdf` writes the PDF, relative to the repo root. */
  output: string
  name: string
  headline: string
  contact: ResumeContact[]
  summary: string
  experience: ResumeEmployer[]
  skills: { label: string; items: string[] }[]
  education: string[]
  /** Optional. Shown on one line under education. */
  certifications?: string[]
}
