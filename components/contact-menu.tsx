"use client"

import * as React from "react"

import { ContactOptions } from "@/components/contact-options"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function ContactMenu({
  children,
  align = "start",
}: {
  children: React.ReactElement
  align?: "start" | "center" | "end"
}) {
  return (
    <Popover>
      <PopoverTrigger render={children} />
      <PopoverContent
        aria-label="Contact"
        side="bottom"
        align={align}
        sideOffset={8}
        className="w-auto max-w-[calc(100vw-2rem)] gap-1 rounded-lg border border-border bg-card p-2 text-card-foreground shadow-raised ring-0"
      >
        <ContactOptions />
      </PopoverContent>
    </Popover>
  )
}
