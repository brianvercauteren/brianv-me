import { Button } from "@/components/ui/button"

const forcedFocus =
  "border-ring ring-3 ring-ring/50 outline-3 outline-offset-3 outline-solid outline-ring"

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-tag text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  )
}

export function ButtonSamples() {
  return (
    <div className="flex flex-col gap-6">
      <Row label="Live (hover, or Tab to focus)">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
      </Row>
      <Row label="Forced hover">
        <Button className="bg-primary-hover">Primary</Button>
        <Button variant="secondary" className="bg-primary-tint">
          Secondary
        </Button>
      </Row>
      <Row label="Forced active">
        <Button variant="secondary" className="shadow-pressed">
          Secondary
        </Button>
      </Row>
      <Row label="Forced focus">
        <Button className={forcedFocus}>Primary</Button>
        <Button variant="secondary" className={forcedFocus}>
          Secondary
        </Button>
      </Row>
    </div>
  )
}
