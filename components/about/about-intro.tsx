import * as React from "react"

import { StickyColumn } from "@/components/about/sticky-column"
import { currently } from "@/lib/about"

export function AboutIntro() {
  return (
    <StickyColumn>
      <section
        aria-labelledby="about-intro-heading"
        className="flex flex-col gap-6 py-(--section-gap) min-[1100px]:pt-(--header-clearance)"
      >
        <p className="bv-eyebrow text-muted-foreground">About</p>
        <h1 id="about-intro-heading" className="text-hero text-balance">
          Good fun, good company, and good work.
        </h1>
        <p className="text-foreground-soft text-pretty">
          I&apos;m Brian Vercauteren, a product designer from Charlotte, North Carolina, and a San
          Franciscan since 2022. Away from the screen I&apos;m usually playing tennis, singing
          (whether it be at parties, piano bars, or karaoke lounges), or planning the next
          adventure around the globe with my partner.
        </p>
        <div className="mt-2 flex flex-col gap-4 border-t border-border pt-6">
          <p className="bv-eyebrow text-muted-foreground">Currently</p>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-3">
            {currently.map((row) => (
              <React.Fragment key={row.label}>
                <dt className="font-sans text-muted-foreground">{row.label}</dt>
                <dd className="font-sans text-pretty text-foreground">{row.value}</dd>
              </React.Fragment>
            ))}
          </dl>
          <p className="text-small text-muted-foreground">Updated Nov 2026</p>
        </div>
      </section>
    </StickyColumn>
  )
}
