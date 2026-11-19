import type { CSSProperties } from "react"

import { currently } from "@/lib/currently"

export function Currently() {
  const updated = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${currently.updated}-01T00:00:00Z`))

  return (
    <section
      className="bv-fade-in flex flex-col gap-4 rounded-lg bg-well p-6 shadow-well"
      style={{ "--bv-index": 4 } as CSSProperties}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="bv-eyebrow flex items-center gap-2 font-sans text-muted-foreground">
          <span aria-hidden="true" className="relative flex size-2 shrink-0">
            <span
              className="absolute inset-0 rounded-full bg-status-live opacity-40 motion-safe:animate-ping"
              style={{ backgroundColor: "var(--status-live)" }}
            />
            <span className="relative size-2 rounded-full bg-status-live" style={{ backgroundColor: "var(--status-live)" }} />
          </span>
          Currently
        </h2>
        <time dateTime={currently.updated} className="text-small text-muted-foreground">
          Updated {updated}
        </time>
      </div>
      <dl className="flex flex-col gap-3">
        {currently.items.filter(({ text }) => text.trim()).map(({ label, text }) => (
          <div key={label} className="flex items-baseline gap-3">
            <dt className="w-20 shrink-0 wrap-anywhere text-small text-muted-foreground">{label}</dt>
            <dd className="min-w-0 wrap-anywhere text-foreground-soft">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
