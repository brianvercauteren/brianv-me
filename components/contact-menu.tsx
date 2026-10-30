"use client"

import * as React from "react"
import { ArrowUpRight, Check, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { site } from "@/lib/site"

const COPIED_DURATION_MS = 2000

export function ContactMenu({ children }: { children: React.ReactElement }) {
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
        align="start"
        sideOffset={8}
        className="w-auto max-w-[calc(100vw-2rem)] gap-1 rounded-lg border border-border bg-card p-2 text-card-foreground shadow-raised ring-0"
      >
        <div className="flex items-center gap-3 rounded-md px-3 py-2">
          <Mail aria-hidden="true" className="size-4 shrink-0 text-primary" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium">{site.email}</span>
            <span className="text-xs text-muted-foreground">Email</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={copyEmail}
            aria-label={copied ? "Email address copied" : "Copy email address"}
          >
            {copied ? (
              <>
                <Check aria-hidden="true" />
                Copied
              </>
            ) : (
              "Copy"
            )}
          </Button>
          <span aria-live="polite" className="sr-only">
            {copied ? "Email address copied to clipboard" : ""}
          </span>
        </div>

        <a
          href={`mailto:${site.email}`}
          className="flex items-center gap-3 rounded-md py-2 pr-3 pl-10 outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Open in email app
        </a>

        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-md py-2 pr-3 pl-10 outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span>
            LinkedIn
            <span className="sr-only"> (opens in new tab)</span>
          </span>
          <ArrowUpRight aria-hidden="true" className="size-4 text-muted-foreground" />
        </a>
      </PopoverContent>
    </Popover>
  )
}
