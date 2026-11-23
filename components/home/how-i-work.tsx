import type { CSSProperties } from "react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { principles } from "@/lib/principles"

export function HowIWork() {
  return (
    <section aria-labelledby="how-i-work-heading" className="col-span-full flex flex-col gap-6 pb-(--section-gap)">
      <h2 id="how-i-work-heading" className="text-heading text-balance">
        How I work
      </h2>
      <p className="text-body text-foreground-soft text-pretty max-w-prose">
        Because my process changes with each project, I try to stay grounded in these core principles:
      </p>
      <ul className="grid auto-rows-auto grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((principle, index) => (
          <ScrollReveal
            key={principle.title}
            as="li"
            className="bv-focus-in bv-focus-sequence row-span-3 grid grid-rows-subgrid gap-y-1"
            style={{ "--bv-index": index + 1 } as CSSProperties}
          >
            <div aria-hidden="true" className="mb-3 size-32 justify-self-start rounded-sm bg-well" />
            <h3 className="text-title text-pretty">{principle.title}</h3>
            <p className="text-small text-foreground-soft text-pretty">{principle.body}</p>
          </ScrollReveal>
        ))}
      </ul>
    </section>
  )
}
