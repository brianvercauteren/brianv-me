import type { Metadata } from "next"
import { TypeSamples } from "@/components/tokens/type-samples"
import { ColorSwatches } from "@/components/tokens/color-swatches"
import { ButtonSamples } from "@/components/tokens/button-samples"
import { CardSamples } from "@/components/tokens/card-samples"
import { Seal } from "@/components/seal"
import { StepsSample } from "@/components/tokens/steps-sample"
import { InverseSample } from "@/components/tokens/inverse-sample"

export const metadata: Metadata = {
  title: "Tokens · Brian Vercauteren",
  description: "Render check for the design token system.",
  robots: { index: false },
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="bv-eyebrow font-sans text-muted-foreground">{title}</h2>
      {children}
    </section>
  )
}

export default function TokensPage() {
  return (
    <main className="flex flex-col gap-(--section-gap) p-(--gutter)">
      <Section title="Type">
        <TypeSamples />
      </Section>
      <Section title="Colors">
        <ColorSwatches />
      </Section>
      <Section title="Inverse theme">
        <InverseSample />
      </Section>
      <Section title="Buttons">
        <ButtonSamples />
      </Section>
      <Section title="Cards">
        <CardSamples />
      </Section>
      <Section title="Seal">
        <Seal size={104} />
      </Section>
      <Section title="Steps">
        <StepsSample />
      </Section>
    </main>
  )
}
