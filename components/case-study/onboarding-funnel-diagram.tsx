import type { CSSProperties } from "react"

/**
 * CS4 Approach step 2: how many subscribers reached each onboarding step.
 * Bars are scaled to the first step. Static. The label carries every number,
 * so screen readers get the chart as one image with a text alternative.
 */

const STEPS = [
  { name: "App download", count: 1403 },
  { name: "Webinar", count: 1093 },
  { name: "Watchlist", count: 983 },
  { name: "Newsletters", count: 901 },
  { name: "Podcasts", count: 892 },
  { name: "Popular features", count: 883 },
  { name: "Investor profile", count: 669, note: "48% finished" },
]

export function OnboardingFunnelDiagram({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6 shadow-rest"
    >
      {STEPS.map((step, index) => (
        <div
          key={step.name}
          className="grid grid-cols-[minmax(0,1fr)] gap-1 min-[640px]:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] min-[640px]:items-center min-[640px]:gap-4"
        >
          <span className="text-small text-foreground">
            {index + 1}. {step.name}
          </span>
          <div className="flex items-center gap-2">
            <span
              className="h-5 w-[calc((100%-(--spacing(14)))*var(--bar))] shrink-0 rounded-r-sm bg-primary"
              style={{ "--bar": step.count / STEPS[0].count } as CSSProperties}
            />
            <span className="text-small font-semibold text-foreground">{step.count.toLocaleString("en-US")}</span>
            {step.note ? <span className="text-small text-muted-foreground">{step.note}</span> : null}
          </div>
        </div>
      ))}
    </div>
  )
}
