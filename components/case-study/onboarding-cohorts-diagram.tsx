import type { CSSProperties } from "react"

/**
 * CS4 Outcomes: conversion and retention with and without onboarding, as
 * grouped bars on a 0 to 100% scale. Static. The label carries every number,
 * so screen readers get the chart as one image with a text alternative.
 */

const WITH_BAR = "bg-primary"
/** Outlined, so the two groups never differ by color alone. */
const WITHOUT_BAR = "border border-muted-foreground bg-muted"

const METRICS = [
  { name: "Trial-to-paid", with: 51, without: 40 },
  { name: "30-day retention", with: 75, without: 61 },
  { name: "60-day retention", with: 62, without: 47 },
]

function Bar({ value, className }: { value: number; className: string }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`h-5 w-[calc((100%-(--spacing(12)))*var(--bar))] shrink-0 rounded-r-sm ${className}`}
        style={{ "--bar": value / 100 } as CSSProperties}
      />
      <span className="text-small font-semibold text-foreground">{value}%</span>
    </div>
  )
}

export function OnboardingCohortsDiagram({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 shadow-rest"
    >
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-small text-foreground-soft">
        <span className="flex items-center gap-2">
          <span className={`size-3 ${WITH_BAR}`} />
          With onboarding
        </span>
        <span className="flex items-center gap-2">
          <span className={`size-3 ${WITHOUT_BAR}`} />
          Without onboarding
        </span>
      </div>
      {METRICS.map((metric) => (
        <div
          key={metric.name}
          className="grid grid-cols-[minmax(0,1fr)] gap-2 min-[640px]:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] min-[640px]:items-center min-[640px]:gap-4"
        >
          <span className="text-small text-foreground">{metric.name}</span>
          <div className="flex flex-col gap-1 border-l border-border">
            <Bar value={metric.with} className={WITH_BAR} />
            <Bar value={metric.without} className={WITHOUT_BAR} />
          </div>
        </div>
      ))}
    </div>
  )
}
