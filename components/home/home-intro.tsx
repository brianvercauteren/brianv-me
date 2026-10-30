import { ArrowUpRight } from "lucide-react"

import { ContactMenu } from "@/components/contact-menu"
import { Button } from "@/components/ui/button"

export function HomeIntro() {
  return (
    <section
      aria-labelledby="home-intro-heading"
      className="flex flex-col justify-center gap-6 py-(--section-gap) min-[1100px]:sticky min-[1100px]:top-0 min-[1100px]:h-svh min-[1100px]:py-0"
    >
      <p className="bv-eyebrow text-muted-foreground">Brian Vercauteren</p>
      <h1 id="home-intro-heading" className="text-hero text-balance">
        A strategic partner with a designer&apos;s eye for detail.
      </h1>
      <p className="text-foreground-soft text-pretty">
        Product designer, systems and strategy. [One line on the decade at Dow Jones.]
      </p>
      <div className="flex flex-wrap gap-4">
        <ContactMenu>
          <Button>Get in touch</Button>
        </ContactMenu>
        <Button
          variant="secondary"
          nativeButton={false}
          render={<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" />}
        >
          Resume
          <ArrowUpRight aria-hidden="true" />
          <span className="sr-only">(opens in new tab)</span>
        </Button>
      </div>
    </section>
  )
}
