import { ScrollReveal } from "@/components/scroll-reveal"
import { cn } from "@/lib/utils"
import { testimonials, type NoteColor, type NoteSize } from "@/lib/testimonials"

const noteColorClass: Record<NoteColor, string> = {
  sun: "bg-note-sun",
  leaf: "bg-note-leaf",
  sky: "bg-note-sky",
  rose: "bg-note-rose",
  plum: "bg-note-plum",
  clay: "bg-note-clay",
}

const noteSizeClass: Record<NoteSize, string> = {
  lg: "min-[1100px]:size-(--note-lg)",
  md: "min-[1100px]:size-(--note-md)",
  sm: "min-[1100px]:size-(--note-sm)",
}

// Desktop board placement, in data order. Row 1 reads Kira, Jia, Seth; row 2 reads Elena, John, Dewey.
// Each note sits in a 3-column grid cell, shifted along and down it so the rows stay loose.
const boardPlacementClass = [
  "min-[1100px]:order-1 min-[1100px]:justify-self-start min-[1100px]:mt-2",
  "min-[1100px]:order-3 min-[1100px]:justify-self-end min-[1100px]:mt-6",
  "min-[1100px]:order-2 min-[1100px]:justify-self-center min-[1100px]:mt-14",
  "min-[1100px]:order-6 min-[1100px]:justify-self-center min-[1100px]:mt-2",
  "min-[1100px]:order-4 min-[1100px]:justify-self-end min-[1100px]:mt-0",
  "min-[1100px]:order-5 min-[1100px]:justify-self-center min-[1100px]:mt-12",
]

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate col-span-full flex flex-col gap-6 pb-(--section-gap) min-[1100px]:pt-(--section-gap)"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="testimonials-heading" className="text-heading text-balance">
          What it&apos;s like working with me
        </h2>
      </div>
      <ScrollReveal as="div" className="bv-reveal bv-focus-in bv-focus-plain">
        <p className="text-body text-foreground-soft text-pretty max-w-prose">
          A few kind notes from leaders, managers, and fellow designers I&apos;ve worked alongside.
        </p>
      </ScrollReveal>
      <div className="relative isolate py-[calc(var(--section-gap)/2)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[calc(50%-50vw)] -z-10 w-screen bg-[radial-gradient(circle,var(--board-dot)_calc(var(--spacing)*0.375),transparent_0)] bg-size-[calc(var(--spacing)*5)_calc(var(--spacing)*5)] [mask-image:radial-gradient(ellipse_closest-side_at_center,black_var(--board-fade-start),transparent_100%)]"
        />
        <ul className="grid grid-cols-1 gap-6 py-12 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-3 min-[1100px]:items-start min-[1100px]:gap-x-8 min-[1100px]:gap-y-10 min-[1100px]:px-10 min-[1100px]:pt-16 min-[1100px]:pb-20">
          {testimonials.map((testimonial, index) => (
            <li key={testimonial.quote} className={cn("flex", boardPlacementClass[index])}>
              <figure
                className={cn(
                  "flex w-full flex-col justify-between gap-6 rounded-(--radius-note) p-6 text-note-foreground shadow-rest min-[1100px]:w-auto",
                  noteColorClass[testimonial.color],
                  noteSizeClass[testimonial.size],
                )}
              >
                <blockquote>
                  <p className={cn("text-pretty", testimonial.size === "lg" ? "text-body" : "text-small")}>
                    {testimonial.quote}
                  </p>
                </blockquote>
                <figcaption className="flex flex-col text-small">
                  <span className="font-semibold">{testimonial.name}</span>
                  <span className="text-pretty">
                    {testimonial.title}, {testimonial.company}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
