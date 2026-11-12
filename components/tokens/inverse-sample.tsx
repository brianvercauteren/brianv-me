import { Button } from "@/components/ui/button"

export function InverseSample() {
  return (
    <div
      data-theme="inverse"
      className="flex flex-col gap-4 rounded-lg p-(--gutter)"
    >
      <p className="font-heading text-title">Foreground on pine</p>
      <p className="text-foreground-soft">Foreground soft: supporting paragraphs.</p>
      <p className="text-small text-muted-foreground">Muted foreground: captions and meta.</p>
      <hr className="border-border" />
      <div className="flex flex-wrap gap-3">
        <Button>Inverse button</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="link">Link</Button>
      </div>
    </div>
  )
}
