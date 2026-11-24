import { ScrollReveal } from "@/components/scroll-reveal"
import { TestimonialBoard } from "@/components/home/testimonial-board"

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate col-span-full flex flex-col gap-6 pb-(--section-gap) min-[1100px]:pt-(--section-gap)"
    >
      <ScrollReveal as="div" className="bv-reveal bv-focus-in bv-focus-plain flex items-center justify-between gap-4">
        <h2 id="testimonials-heading" className="text-heading text-balance">
          What it&apos;s like working with me
        </h2>
      </ScrollReveal>
      <ScrollReveal as="div" className="bv-reveal bv-focus-in bv-focus-plain">
        <p className="text-body text-foreground-soft text-pretty max-w-prose">
          A few kind notes from leaders, managers, and fellow designers I&apos;ve worked alongside.
        </p>
      </ScrollReveal>
      <TestimonialBoard />
    </section>
  )
}
