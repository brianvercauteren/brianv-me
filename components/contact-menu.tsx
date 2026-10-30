"use client"

import * as React from "react"
import { ArrowUpRight, Check, Mail, Send, User } from "lucide-react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const COPIED_DURATION_MS = 2000

const rowClassName =
  "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"

export function ContactMenu({
  children,
  align = "start",
}: {
  children: React.ReactElement
  align?: "start" | "center" | "end"
}) {
  const [copied, setCopied] = React.useState(false)
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => () => clearTimeout(timeoutRef.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      return
    }
    setCopied(true)
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setCopied(false), COPIED_DURATION_MS)
  }

  return (
    <Popover>
      <PopoverTrigger render={children} />
      <PopoverContent
        side="bottom"
        align={align}
        sideOffset={8}
        className="w-auto max-w-[calc(100vw-2rem)] gap-1 rounded-lg border border-border bg-card p-2 text-card-foreground shadow-raised ring-0"
      >
        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          className={cn(rowClassName, copied && "bg-muted")}
        >
          <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium">{site.email}</span>
            <span className="text-xs text-muted-foreground">Email</span>
          </span>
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

        <a href={`mailto:${site.email}`} className={rowClassName}>
          <Send aria-hidden="true" className="size-4 shrink-0 text-primary" />
          <span className="flex-1">Open in email app</span>
        </a>

        <a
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
          <ArrowUpRight aria-hidden="true" className="size-4 text-muted-foreground" />
        </a>
      </PopoverContent>
    </Popover>
  )
}
