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
      <circle cx="60" cy="60" r="56" style={{ fill: "var(--primary)" }} />
      <circle
        cx="60"
        cy="60"
        r="49"
        strokeWidth="2"
        style={{ fill: "none", stroke: "var(--primary-foreground)" }}
      />
      {sealLetters.map((letter) => (
        <path
          key={letter.transform}
          transform={letter.transform}
          d={letter.d}
          style={{ fill: "var(--primary-foreground)" }}
        />
      ))}
    </svg>
  )
}
