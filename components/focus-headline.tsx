import type { CSSProperties } from "react"

export function FocusHeadline({ text }: { text: string }) {
  const words = text.split(" ")
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <span
              className="bv-focus-in bv-focus-text inline-block"
              style={{ "--bv-index": index } as CSSProperties}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </>
  )
}
