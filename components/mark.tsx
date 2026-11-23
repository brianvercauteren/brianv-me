import { cn } from "@/lib/utils"

type MarkProps = {
  size?: number
  className?: string
  decorative?: boolean
}

const VIEWBOX_WIDTH = 276
const VIEWBOX_HEIGHT = 176

export function Mark({ size = 32, className, decorative = false }: MarkProps) {
  return (
    <svg
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      width={(size * VIEWBOX_WIDTH) / VIEWBOX_HEIGHT}
      height={size}
      style={{ isolation: "isolate" }}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "BV" })}
      className={cn("block", className)}
    >
      <rect x="0" y="0" width="50" height="176" style={{ fill: "var(--mark-stem)" }} />
      <circle cx="56" cy="56" r="56" className="mix-blend-multiply" style={{ fill: "var(--mark-top)" }} />
      <circle cx="56" cy="120" r="56" className="mix-blend-multiply" style={{ fill: "var(--mark-bottom)" }} />
      <g
        transform="translate(150 0) scale(25.142857)"
        shapeRendering="crispEdges"
        style={{ fill: "var(--mark-letter)" }}
      >
        <rect x="0" y="0" width="1" height="4" />
        <rect x="4" y="0" width="1" height="4" />
        <rect x="1" y="4" width="1" height="2" />
        <rect x="3" y="4" width="1" height="2" />
        <rect x="2" y="6" width="1" height="1" />
      </g>
    </svg>
  )
}
