import { Fragment, type CSSProperties } from "react"
import { ScrollReveal } from "@/components/scroll-reveal"
import type { CaseStudy } from "@/lib/case-studies/types"

/**
 * Bolds **marked** phrases. No accent color: the accent is only for numbers.
 * The bold is visual (a span, not <strong>), and punctuation right after a phrase stays inside it,
 * so VoiceOver doesn't read a lone "period" after each bold run (BRI-26).
 */
function Rich({ text }: { text: string }) {
  const parts = text.split("**")
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      const trailing = parts[index + 1]?.match(/^[.,;:!?)]+/)?.[0] ?? ""
      return (
        <span key={index} className="font-semibold text-foreground">
          {part + trailing}
        </span>
      )
    }
    const leading = index > 0 ? (part.match(/^[.,;:!?)]+/)?.[0] ?? "") : ""
    return <Fragment key={index}>{part.slice(leading.length)}</Fragment>
  })
}

type Summary = NonNullable<CaseStudy["summary"]>

export function CaseStudySummary({ summary }: { summary: Summary }) {
  const cards = [
    { label: "Context", body: summary.context },
    { label: "Problem", body: summary.problem },
    { label: "What I did", body: summary.whatIDid },
    { label: "Impact", body: summary.impact },
  ]

  return (
    <ScrollReveal as="div" className="bv-reveal bv-focus-in bv-focus-sequence bv-focus-plain mt-8">
      <section
        className="flex flex-col gap-6 rounded-xl bg-well p-5 min-[640px]:p-10"
      >
        <h2 id="short-version" className="font-heading text-heading text-balance">
          The short version
        </h2>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 min-[640px]:grid-cols-[repeat(2,minmax(0,1fr))] min-[1100px]:grid-cols-[repeat(4,minmax(0,1fr))]">
          {cards.map((card, index) => {
            const isImpact = card.label === "Impact"
            return (
              <article
                key={card.label}
                {...(isImpact ? { "data-theme": "inverse" } : {})}
                className={`bv-focus-in bv-reveal-item flex flex-col gap-3 rounded-lg p-6 ${
                  isImpact ? "bg-background text-foreground" : "border border-border bg-card shadow-rest"
                }`}
                style={{ "--bv-index": index + 1 } as CSSProperties}
              >
                <p className="bv-eyebrow text-muted-foreground">{card.label}</p>
                <p className="text-small text-foreground-soft text-pretty">
                  <Rich text={card.body} />
                </p>
              </article>
            )
          })}
        </div>
      </section>
    </ScrollReveal>
  )
}
