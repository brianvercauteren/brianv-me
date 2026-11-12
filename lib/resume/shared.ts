import { site } from "@/lib/site"

import type { Resume, ResumeContact } from "./types"

const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

/**
 * Contact details every resume shares, read from lib/site.ts so the resume
 * and the site never disagree. The live PDF is public, so it carries no
 * phone number. A tailored resume sent directly to a recruiter can add one:
 *   contact: contactWith({ label: "555-010-0000", href: "tel:+15550100000" })
 */
export const contact: ResumeContact[] = [
  { label: "San Francisco, CA" },
  { label: site.email, href: `mailto:${site.email}` },
  { label: display(site.url), href: site.url },
  { label: display(site.linkedin), href: site.linkedin },
]

export const contactWith = (...extra: ResumeContact[]): ResumeContact[] => [
  contact[0],
  ...extra,
  ...contact.slice(1),
]

export const identity: Pick<Resume, "name" | "contact" | "education"> = {
  name: "Brian Vercauteren",
  contact,
  education: [
    "B.A., Communications & Media Studies, University of North Carolina at Chapel Hill",
  ],
}
