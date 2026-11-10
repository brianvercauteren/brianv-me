import { CaseStudyBlockContent } from "@/components/case-study/case-study-section"
import type { CaseStudyBlock } from "@/lib/case-studies/types"

const sample: CaseStudyBlock = {
  type: "steps",
  steps: [
    {
      eyebrow: "Start",
      title: "Shared language",
      body: "Agree on what good looks like before changing any process.",
      tag: "Design principles",
    },
    {
      eyebrow: "Step 1",
      title: "Visibility",
      body: "Every design request becomes a ticket in a groomed backlog.",
      tag: "Jira and sprints",
    },
    {
      eyebrow: "Step 2",
      title: "Inspection",
      body: "Design checks the build on stage before each release.",
      tag: "Acceptance testing",
    },
    {
      eyebrow: "Step 3",
      title: "Prevention",
      body: "Fix the recurring drift at the source, not on stage.",
      tag: "Design tokens",
    },
  ],
  transitions: [
    "\u201CCollaborate early and often\u201D moved intake into Jira",
    "Visibility showed where quality slipped after handoff",
    "The checks kept catching the same value drift",
  ],
  goal: "Every step had one goal: the next designer starts ahead, not from scratch.",
}

export function StepsSample() {
  return <CaseStudyBlockContent block={sample} />
}
