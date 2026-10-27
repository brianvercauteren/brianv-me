const swatches = [
  { name: "background", className: "bg-background" },
  { name: "foreground", className: "bg-foreground" },
  { name: "foreground-soft", className: "bg-foreground-soft" },
  { name: "card", className: "bg-card" },
  { name: "card-foreground", className: "bg-card-foreground" },
  { name: "popover", className: "bg-popover" },
  { name: "popover-foreground", className: "bg-popover-foreground" },
  { name: "primary", className: "bg-primary" },
  { name: "primary-hover", className: "bg-primary-hover" },
  { name: "primary-tint", className: "bg-primary-tint" },
  { name: "primary-foreground", className: "bg-primary-foreground" },
  { name: "secondary", className: "bg-secondary" },
  { name: "secondary-foreground", className: "bg-secondary-foreground" },
  { name: "muted", className: "bg-muted" },
  { name: "muted-foreground", className: "bg-muted-foreground" },
  { name: "accent", className: "bg-accent" },
  { name: "accent-foreground", className: "bg-accent-foreground" },
  { name: "destructive", className: "bg-destructive" },
  { name: "border", className: "bg-border" },
  { name: "input", className: "bg-input" },
  { name: "ring", className: "bg-ring" },
  { name: "highlight", className: "bg-highlight" },
  { name: "well", className: "bg-well" },
]

export function ColorSwatches() {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
      {swatches.map((swatch) => (
        <li key={swatch.name} className="flex flex-col gap-2">
          <div className={`h-16 rounded-sm border border-border ${swatch.className}`} />
          <span className="text-tag text-foreground-soft">{swatch.name}</span>
        </li>
      ))}
    </ul>
  )
}
