import { cn } from "@/lib/utils"

type SealProps = {
  size?: number
  className?: string
  decorative?: boolean
}

export function Seal({ size = 104, className, decorative = false }: SealProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "bv seal" })}
      className={cn("bv-seal block", className)}
    >
      <circle cx="60" cy="60" r="56" style={{ fill: "var(--primary)" }} />
      <circle
        cx="60"
        cy="60"
        r="49"
        strokeWidth="2"
        style={{ fill: "none", stroke: "var(--primary-foreground)" }}
      />
      <text
        x="60"
        y="77"
        textAnchor="middle"
        fontSize="56"
        style={{
          fill: "var(--primary-foreground)",
          fontFamily: "var(--font-heading)",
          fontStyle: "italic",
          fontWeight: "var(--font-mark-weight)",
          fontVariationSettings: "var(--font-heading-settings)",
        }}
      >
        bv
      </text>
    </svg>
  )
}
