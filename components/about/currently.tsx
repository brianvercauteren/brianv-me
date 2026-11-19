import { currently } from "@/lib/currently"

export function Currently() {
  const updated = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${currently.updated}-01T00:00:00Z`))

  return (
    <section className="flex flex-col gap-4 rounded-lg bg-well p-6 shadow-well">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="bv-eyebrow font-sans text-muted-foreground">Currently</h2>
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
