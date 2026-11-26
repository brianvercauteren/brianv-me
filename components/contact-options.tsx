"use client"

import * as React from "react"
import { ArrowUpRight, Check, Mail, Send, User } from "lucide-react"

import { EmailLabel } from "@/components/email-label"
import { site } from "@/lib/site"
import { useCopyToClipboard } from "@/lib/use-copy-to-clipboard"
import { cn } from "@/lib/utils"

const rowClassName =
  "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left bv-item"

export function ContactOptions({
  emailAppFirst = false,
  fitEmail = false,
}: {
  emailAppFirst?: boolean
  /** Swap the address for "Copy email address" when it would wrap (full-width lists only). */
  fitEmail?: boolean
}) {
  const { copied, copy } = useCopyToClipboard()

  const copyRow = (
    <React.Fragment key="copy">
      <button
        type="button"
        onClick={() => copy(site.email)}
        aria-label={`Copy email address ${site.email}`}
        data-selected={copied || undefined}
        className={rowClassName}
      >
        <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
        <EmailLabel fit={fitEmail} className="font-medium" />
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex h-7 shrink-0 items-center gap-1 rounded-full border px-3 text-sm font-medium transition-colors",
            copied
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background text-foreground"
          )}
        >
          {copied && <Check className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </span>
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </React.Fragment>
  )

  const emailAppRow = (
    <a key="email-app" href={`mailto:${site.email}`} className={rowClassName}>
      <Send aria-hidden="true" className="size-4 shrink-0 text-primary" />
      <span className="flex-1">Open in email app</span>
    </a>
  )

  const linkedInRow = (
    <a
      key="linkedin"
      href={site.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className={rowClassName}
    >
      <User aria-hidden="true" className="size-4 shrink-0 text-primary" />
      <span className="flex-1">
        LinkedIn
        <span className="sr-only"> (opens in new tab)</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="bv-nudge bv-nudge-up-right size-4 text-muted-foreground" />
    </a>
  )

  return <>{emailAppFirst ? [emailAppRow, copyRow, linkedInRow] : [copyRow, emailAppRow, linkedInRow]}</>
}
