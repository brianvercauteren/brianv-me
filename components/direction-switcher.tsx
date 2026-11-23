"use client"

import { useEffect } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const directions = [
  { value: "current", label: "Current" },
  { value: "restrained", label: "Restrained" },
  { value: "cut-paper", label: "Cut paper" },
  { value: "patchwork", label: "Patchwork" },
] as const

type Direction = (typeof directions)[number]["value"]

function parseDirection(param: string | null): Direction {
  return directions.some((d) => d.value === param) ? (param as Direction) : "current"
}

// Temporary: sets data-direction on <html> so the scopes in globals.css apply.
export function DirectionSwitcher() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const direction = parseDirection(searchParams.get("d"))

  useEffect(() => {
    const root = document.documentElement
    if (direction === "current") root.removeAttribute("data-direction")
    else root.setAttribute("data-direction", direction)
    return () => root.removeAttribute("data-direction")
  }, [direction])

  function select(next: Direction) {
    const params = new URLSearchParams(searchParams.toString())
    if (next === "current") params.delete("d")
    else params.set("d", next)
    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-2 z-50 flex justify-center px-(--gutter)">
      <ToggleGroup
        aria-label="Art direction"
        value={[direction]}
        onValueChange={(value) => {
          const next = value[0]
          if (next) select(parseDirection(next))
        }}
        spacing={0}
        size="sm"
        className="pointer-events-auto rounded-full border border-border bg-card p-1 shadow-raised"
      >
        {directions.map((d) => (
          <ToggleGroupItem
            key={d.value}
            value={d.value}
            className="rounded-full! px-3 text-muted-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground hover:text-foreground aria-pressed:hover:bg-primary-hover aria-pressed:hover:text-primary-foreground"
          >
            {d.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
