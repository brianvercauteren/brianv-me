import { CaseStudyCard } from "@/components/case-study-card"

export function CardSamples() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <CaseStudyCard
        tags={["[Tag]", "[Tag]", "[Tag]"]}
        title="[Case study title]"
        description="[One or two sentences describing the problem, the work, and the outcome.]"
        metrics={[
          { value: "[METRIC]", label: "[Label]" },
          { value: "[METRIC]", label: "[Label two]" },
          { value: "[METRIC]", label: "[Label three]" },
        ]}
        href="#"
      />
      <CaseStudyCard
        tags={["[Tag]"]}
        title="[Case study title]"
        description="[One or two sentences describing the problem, the work, and the outcome.]"
        href="#"
      />
    </div>
  )
}
