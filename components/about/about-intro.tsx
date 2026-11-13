import { currently } from "@/lib/about"

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="flex flex-col gap-6 py-(--section-gap) min-[1100px]:pt-(--header-clearance) min-[1100px]:[@media(min-height:760px)]:sticky min-[1100px]:[@media(min-height:760px)]:top-(--header-clearance) min-[1100px]:[@media(min-height:760px)]:self-start"
    >
      <p className="bv-eyebrow text-muted-foreground">About</p>
      <h1 id="about-intro-heading" className="text-hero text-balance">
        Good fun, good company, and good work.
      </h1>
      <p className="text-foreground-soft text-pretty">
        I&apos;m Brian Vercauteren, a product designer from Charlotte, North Carolina, and a San
        Franciscan since 2022. Away from the screen I&apos;m usually playing tennis, singing (whether
        it be at parties, piano bars, or karaoke lounges), or planning the next adventure around the
        globe with my partner.
      </p>
      <div className="flex flex-col gap-3">
        <p className="bv-eyebrow text-muted-foreground">Currently</p>
        <dl className="flex flex-col gap-2">
          {currently.map((row) => (
            <div key={row.label} className="flex flex-wrap gap-x-3">
              <dt className="font-sans text-muted-foreground">{row.label}</dt>
              <dd className="font-sans text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-small text-muted-foreground">Updated Nov 2026</p>
      </div>
    </section>
  )
}
