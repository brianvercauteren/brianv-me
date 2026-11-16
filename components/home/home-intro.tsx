import type { CSSProperties } from "react"
import { ArrowUpRight } from "lucide-react"

import { FocusHeadline } from "@/components/focus-headline"
import { GetInTouchButton } from "@/components/home/get-in-touch-button"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

export function HomeIntro() {
  return (
    <section
      aria-labelledby="home-intro-heading"
      className="flex flex-col justify-center gap-6 py-(--section-gap) min-[1100px]:sticky min-[1100px]:top-0 min-[1100px]:h-svh min-[1100px]:py-0"
    >
      <p className="bv-eyebrow text-muted-foreground">Brian Vercauteren</p>
      <h1 id="home-intro-heading" className="text-hero text-balance">
        <FocusHeadline text="Clear design for products that can't be simple." />
      </h1>
      <p
        className="bv-fade-in text-foreground-soft text-pretty"
        style={{ "--bv-index": 3 } as CSSProperties}
      >
        Welcome, I&apos;m Brian. I&apos;m a product designer with eight years in financial media,
        most recently at Dow Jones, designing market data products for The Wall Street Journal,
        MarketWatch, Barron&apos;s and Investor&apos;s Business Daily.
      </p>
      <div
        className="bv-fade-in flex flex-wrap gap-4"
        style={{ "--bv-index": 3 } as CSSProperties}
      >
        <GetInTouchButton />
        {site.resume && (
          <Button
            variant="secondary"
            nativeButton={false}
            render={<a href={site.resume} target="_blank" rel="noopener noreferrer" />}
          >
            Resume
            <ArrowUpRight aria-hidden="true" />
            <span className="sr-only">(opens in new tab)</span>
          </Button>
        )}
      </div>
    </section>
  )
}
