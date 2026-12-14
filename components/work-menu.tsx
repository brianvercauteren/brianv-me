"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { caseStudies, isLive } from "@/lib/case-studies"
import { cn } from "@/lib/utils"

export function WorkMenu({
  children,
  open,
  onOpenChange,
}: {
  children: React.ReactElement
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const pathname = usePathname()

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger render={children} />
      <PopoverContent
        aria-label="Work"
        side="bottom"
        align="start"
        sideOffset={8}
        positionMethod="fixed"
        className="w-auto max-w-[calc(100vw-2rem)] gap-1 rounded-lg border border-border bg-card p-2 text-card-foreground shadow-raised ring-0"
      >
        <ul className="flex flex-col gap-1">
          {caseStudies.map((study) => {
            const href = `/work/${study.slug}`
            const isCurrent = pathname === href

            return (
              <li key={study.slug}>
                {isLive(study) ? (
                  <Link
                    href={href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => onOpenChange(false)}
                    className={cn("bv-item flex rounded-md px-3 py-2 text-small", isCurrent && "bg-muted")}
                  >
                    {study.navLabel}
                  </Link>
                ) : (
                  <span className="flex items-center justify-between gap-3 rounded-md px-3 py-2 text-small text-muted-foreground">
                    {study.navLabel}
                    <Badge variant="muted">Coming soon</Badge>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
