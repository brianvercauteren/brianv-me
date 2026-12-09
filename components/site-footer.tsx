import { ArrowUp, ArrowUpRight } from "lucide-react"

import { FooterContactList } from "@/components/footer-contact-list"
import { LocalTime } from "@/components/local-time"
import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer data-theme="inverse" aria-labelledby="site-footer-heading" className="mt-auto">
      {/* Below 1100px the fixed Menu pill (mobile-menu.tsx: h-11, 1rem above the
          safe area) covers the bottom of the screen. Bottom padding clears its
          offset + height + a section gap + the safe-area inset. */}
      <div className="mx-auto w-full max-w-[80rem] px-(--gutter) pt-(--section-gap) pb-[calc(var(--spacing)*4+var(--spacing)*11+var(--section-gap)+env(safe-area-inset-bottom))] min-[1100px]:pb-[calc(var(--section-gap)/2)]">
        <div className="grid grid-cols-1 gap-y-12 min-[1100px]:grid-cols-[minmax(320px,1fr)_minmax(0,760px)] min-[1100px]:gap-x-(--column-gap)">
          <div className="flex flex-col gap-6">
            <h2 id="site-footer-heading" className="text-heading text-balance">
              Let&apos;s make what you&apos;ve built work even better.
            </h2>
            <p className="max-w-[44ch] text-foreground-soft text-pretty">
              I&apos;m looking for product design roles on established teams, where I can solve
              real product problems and help shape the system behind them.
            </p>
          </div>

          <FooterContactList />
        </div>

        {/* No divider above the bar: the last contact row's bottom border and the
            spacing separate it. */}
        <div className="mt-8 flex flex-col gap-6 text-small min-[1100px]:mt-(--section-gap) min-[1100px]:pt-6 text-muted-foreground min-[1100px]:flex-row min-[1100px]:items-start min-[1100px]:justify-between min-[1100px]:gap-(--column-gap)">
          <div className="flex flex-col gap-2">
            <p>© 2026 Brian Vercauteren</p>
            <p className="max-w-[68ch] text-pretty">
              Built with Claude Code, versioned on GitHub, and deployed on Vercel. Tracked in
              Linear. Image assets made in Figma. Set in Gabarito and Instrument Sans.{" "}
              <a
                href={site.buildStory}
                target="_blank"
                rel="noopener noreferrer"
                className="bv-inline-link whitespace-nowrap"
              >
                Read how I built it
                <span className="sr-only"> (opens in new tab)</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="bv-nudge bv-nudge-up-right ml-0.5 inline size-3.5 align-[-0.125em]"
                />
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 min-[1100px]:shrink-0">
            <p>
              San Francisco <LocalTime timeZone="America/Los_Angeles" />
            </p>
            <a
              href="#top"
              className="inline-flex min-h-6 items-center gap-1.5 rounded-sm text-foreground"
            >
              <ArrowUp aria-hidden="true" className="bv-nudge bv-nudge-up size-4" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
