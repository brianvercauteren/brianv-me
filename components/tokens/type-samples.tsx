function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-border pb-4">
      <span className="text-tag text-muted-foreground">{label}</span>
      {children}
    </div>
  )
}

export function TypeSamples() {
  return (
    <div className="flex flex-col gap-4">
      <Row label="h1 · text-display">
        <h1>Land of the Pines</h1>
      </Row>
      <Row label="title · text-title">
        <h3 className="text-title">Selected work and writing</h3>
      </Row>
      <Row label="body · text-body">
        <p className="text-body">
          The quick brown fox jumps over the lazy dog. Body copy sits on warm ivory in warm ink.
        </p>
      </Row>
      <Row label="small · text-small">
        <p className="text-small text-foreground-soft">
          Smaller supporting copy, captions and metadata.
        </p>
      </Row>
      <Row label=".bv-eyebrow">
        <span className="bv-eyebrow text-primary">Case study</span>
      </Row>
      <Row label="tag · text-tag">
        <span className="w-fit rounded-full bg-secondary px-2.5 py-0.5 text-tag font-medium text-secondary-foreground">
          Design systems
        </span>
      </Row>
    </div>
  )
}
