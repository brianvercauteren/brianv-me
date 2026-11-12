import { design } from "./design"
import type { Resume } from "./types"

/**
 * Every resume the template can render. To tailor one for an application,
 * copy design.ts to <company>.ts, set `published: false` and an `output`
 * under resumes/ (ignored by git), add it here, then run:
 *   npm run resume:pdf -- <slug>
 */
export const resumes: Resume[] = [design]

export const publishedResumes = resumes.filter((resume) => resume.published)

export function getResume(slug: string): Resume | undefined {
  return resumes.find((resume) => resume.slug === slug)
}

export type { Resume } from "./types"
