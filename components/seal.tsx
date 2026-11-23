import { cn } from "@/lib/utils"
import { sealLetters } from "@/components/resume/seal-outline"

type SealProps = {
  size?: number
  className?: string
  decorative?: boolean
}

// The letters are outlines (Fraunces Bold Italic), shared with the resume
// seal and the favicon, so the site doesn't load Fraunces just for "bv".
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
      {/* Two hairline rings, no fill, so the seal doesn't read as a
          pine button next to the hero CTA (BRI-107). */}
      {[56, 49].map((r) => (
        <circle
          key={r}
          cx="60"
          cy="60"
          r={r}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          style={{ fill: "none", stroke: "var(--foreground)" }}
        />
      ))}
      {sealLetters.map((letter) => (
        <path
          key={letter.transform}
          transform={letter.transform}
          d={letter.d}
          style={{ fill: "var(--foreground)" }}
        />
      ))}
    </svg>
  )
}
