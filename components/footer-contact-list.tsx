"use client"

import { ArrowUpRight, Check, FileText, Mail, Send, User } from "lucide-react"

import { site } from "@/lib/site"
import { useCopyToClipboard } from "@/lib/use-copy-to-clipboard"
import { cn } from "@/lib/utils"

/**
 * Footer contact rows. Mirrors ContactOptions (same order, icons and wording)
 * at footer scale, one action per row, then adds a Resume row (the menu
 * doesn't need one: the nav has its own Resume link). The whole row is the control; its
 * ::after paints the hover fill and the focus ring a little past the column.
 */
const rowClassName =
  "relative isolate flex w-full items-center gap-4 py-5 text-left outline-none after:absolute after:inset-y-1 after:-inset-x-3 after:-z-10 after:rounded-md after:transition-colors hover:after:bg-muted focus-visible:after:outline-3 focus-visible:after:outline-offset-3 focus-visible:after:outline-solid focus-visible:after:outline-ring"

const iconClassName = "size-5 shrink-0 text-primary"
const labelClassName = "text-body font-medium"

// Shown in full, never truncated: it may wrap only after the "@".
const [emailUser, emailDomain] = site.email.split("@")

export function FooterContactList() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <ul aria-label="Contact" className="self-start">
      <li className="border-b border-border">
        <button
          type="button"
          onClick={() => copy(site.email)}
          aria-label="Copy email address"
          className={cn(rowClassName, copied && "after:bg-muted")}
        >
          <Mail aria-hidden="true" className={iconClassName} />
          <span className={cn(labelClassName, "min-w-0 flex-1")}>
            {emailUser}@<wbr />
            {emailDomain}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1 rounded-full border px-3.5 text-small font-medium transition-colors",
              copied
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground"
            )}
          >
            {copied && <Check className="size-4" />}
            {copied ? "Copied" : "Copy"}
          </span>
        </button>
        <span aria-live="polite" className="sr-only">
          {copied ? "Copied" : ""}
        </span>
      </li>
      <li className="border-b border-border">
        <a href={`mailto:${site.email}`} className={rowClassName}>
          <Send aria-hidden="true" className={iconClassName} />
          <span className={cn(labelClassName, "flex-1")}>Open in email app</span>
        </a>
      </li>
      <li className="border-b border-border">
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={rowClassName}>
          <User aria-hidden="true" className={iconClassName} />
          <span className={cn(labelClassName, "flex-1")}>
            LinkedIn
            <span className="sr-only"> (opens in new tab)</span>
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="bv-nudge bv-nudge-up-right size-5 shrink-0 text-muted-foreground"
          />
        </a>
      </li>
      {site.resume && (
        <li className="border-b border-border">
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className={rowClassName}>
            <FileText aria-hidden="true" className={iconClassName} />
            <span className={cn(labelClassName, "flex-1")}>
              Resume
              <span className="sr-only"> (opens in new tab)</span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="bv-nudge bv-nudge-up-right size-5 shrink-0 text-muted-foreground"
            />
          </a>
        </li>
      )}
    </ul>
  )
}
