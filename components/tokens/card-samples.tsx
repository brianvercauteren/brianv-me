const cards = [
  { eyebrow: "Case study", title: "Trail map redesign", body: "A card at rest. Hover to lift, press to sink." },
  { eyebrow: "Writing", title: "Notes on warm neutrals", body: "Image slot uses .bv-well with the inner radius." },
]

export function CardSamples() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {cards.map((card) => (
        <article key={card.title} className="bv-card flex flex-col gap-4 p-4">
          <div className="bv-well flex aspect-video items-center justify-center">
            <span className="text-tag text-muted-foreground">Image slot</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="bv-eyebrow text-primary">{card.eyebrow}</span>
            <h3 className="text-title">{card.title}</h3>
            <p className="text-small text-foreground-soft">{card.body}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
