import { cn } from "@/lib/utils"
import { testimonials, type NoteColor } from "@/lib/testimonials"

const noteColorClass: Record<NoteColor, string> = {
  sun: "bg-note-sun",
  leaf: "bg-note-leaf",
  sky: "bg-note-sky",
  rose: "bg-note-rose",
}

// Desktop scatter, in data order left to right: each note drops to its own height on the board.
const boardOffsetClass = [
  "min-[1100px]:mt-0",
  "min-[1100px]:mt-28",
  "min-[1100px]:mt-6",
  "min-[1100px]:mt-20",
]

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="col-span-full flex flex-col gap-6 pb-(--section-gap) min-[1100px]:pt-(--section-gap)"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="testimonials-heading" className="text-heading text-balance">
          [Section heading]
        </h2>
      </div>
      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle,var(--board-dot)_calc(var(--spacing)*0.375),transparent_0)] bg-size-[calc(var(--spacing)*5)_calc(var(--spacing)*5)] mask-t-from-75%"
        />
        <ul className="flex flex-col items-center gap-8 py-12 min-[1100px]:flex-row min-[1100px]:items-start min-[1100px]:justify-between min-[1100px]:px-6 min-[1100px]:pt-16 min-[1100px]:pb-20">
          {testimonials.map((testimonial, index) => (
            <li
              key={testimonial.quote}
              className={cn(
                "w-full",
                testimonial.featured ? "max-w-88 min-[1100px]:w-72" : "max-w-80 min-[1100px]:w-60",
                boardOffsetClass[index],
              )}
            >
              <figure
                className={cn(
                  "flex aspect-square flex-col justify-between gap-6 rounded-sm p-6 text-note-foreground shadow-rest",
                  noteColorClass[testimonial.color],
                )}
              >
                <blockquote>
                  <p className={cn("text-pretty", testimonial.featured ? "text-body" : "text-small")}>
                    {testimonial.quote}
                  </p>
                </blockquote>
                <figcaption className="flex flex-col text-small">
                  <span className="font-semibold">{testimonial.name}</span>
                  <span>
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
