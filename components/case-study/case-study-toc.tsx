"use client"

import { ArrowUp } from "lucide-react"

type CaseStudyTocProps = {
  items: { id: string; label: string }[]
}

export function CaseStudyToc({ items }: CaseStudyTocProps) {
  return (
    <nav aria-label="On this page" className="sticky top-(--header-clearance) flex flex-col gap-4">
      <p className="bv-eyebrow text-muted-foreground">On this page</p>
      <ol className="flex flex-col border-l border-border">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-small text-foreground-soft transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
      <a
        href="#top"
        className="inline-flex items-center gap-2 text-small text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowUp className="size-4" aria-hidden="true" />
        Back to top
      </a>
    </nav>
  )
}
