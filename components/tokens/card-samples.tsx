import { CaseStudyCard, type CaseStudyCardProps } from "@/components/case-study-card"

const sample: CaseStudyCardProps = {
  tags: ["[Tag]", "[Tag]", "[Tag]"],
  title: "The Wall Street Journal • Stock quote page redesign",
  description: "A redesign of WSJ's stock quote pages, built from components every Dow Jones brand can share.",
  metrics: [
    { value: "10,000+", label: "US stock pages live" },
    { value: "6 wks", label: "to MVP" },
    { value: "4", label: "Dow Jones brands" },
  ],
  href: "#",
}

const widths = ["w-190", "w-130", "w-80"]

export function CardSamples() {
  return (
    <div className="flex flex-col gap-6">
      {widths.map((width) => (
        <div key={width} className={`${width} max-w-full`}>
          <CaseStudyCard {...sample} />
        </div>
      ))}
    </div>
  )
}
