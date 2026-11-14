import { StickyColumn } from "@/components/about/sticky-column"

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
      </section>
    </StickyColumn>
  )
}
