import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import type { CaseStudy } from "@/lib/case-studies"
import { cn } from "@/lib/utils"

export function NextCaseStudy({ study }: { study: CaseStudy }) {
  return (
    <nav aria-label="Next case study">
      <Link
        href={`/work/${study.slug}`}
        className="bv-card group flex items-center gap-6 p-6 md:p-8"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="bv-eyebrow text-muted-foreground">Next case study</p>
          <p className="text-title text-pretty">{study.title}</p>
        </div>
        <span
          aria-hidden="true"
          className={cn(
            buttonVariants({ variant: "secondary", size: "icon-lg" }),
            "group-hover:bg-primary-tint",
          )}
        >
          <ArrowRight />
        </span>
      </Link>
    </nav>
  )
}
