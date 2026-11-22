import type { CSSProperties } from "react"
import { ArrowDown, ArrowLeftRight } from "lucide-react"
import { MediaCaption } from "@/components/case-study/case-study-media"
import type { CaseStudyBlock } from "@/lib/case-studies/types"

type TokenRolesBlock = Extract<CaseStudyBlock, { type: "tokenRoles" }>

const REVEAL_ITEM = "bv-focus-in bv-reveal-item"
const SWATCH = "shrink-0 border border-(--border-media)"

function itemIndex(index: number) {
  return { "--bv-index": index + 1 } as CSSProperties
}

export function TokenRoles({ fromLabel, toLabel, source, roles, example, caption }: Omit<TokenRolesBlock, "type">) {
  return (
    <figure className="flex flex-col gap-3 py-4">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 rounded-xl border border-border bg-card p-6 min-[640px]:grid-cols-[auto_2rem_minmax(0,1fr)] min-[640px]:grid-rows-[auto_1fr] min-[640px]:gap-x-0 min-[640px]:gap-y-4">
        <p className="bv-eyebrow text-muted-foreground min-[640px]:col-start-1 min-[640px]:row-start-1 min-[640px]:pr-6">
          {fromLabel}
        </p>
        {/* From 640px the name sits absolutely under the swatch, so the swatch alone is centered and meets the branch line. */}
        <div className="flex items-center gap-4 min-[640px]:relative min-[640px]:col-start-1 min-[640px]:row-start-2 min-[640px]:min-w-48 min-[640px]:self-center min-[640px]:pr-6">
          <span aria-hidden="true" className={`size-16 rounded-lg min-[640px]:size-24 ${SWATCH}`} style={{ backgroundColor: source.hex }} />
          <div className="flex flex-col gap-1 min-[640px]:absolute min-[640px]:top-full min-[640px]:right-6 min-[640px]:left-0 min-[640px]:mt-4">
            <p className="font-sans text-body font-semibold text-foreground">{source.name}</p>
            <p className="text-small text-foreground-soft">
              {source.hex} &middot; {source.detail}
            </p>
          </div>
        </div>
        <div aria-hidden="true" className="flex justify-center min-[640px]:col-start-2 min-[640px]:row-start-2 min-[640px]:self-center">
          <ArrowDown className="size-4 text-muted-foreground min-[640px]:hidden" />
          <span className="hidden h-px w-full bg-border min-[640px]:block" />
        </div>
        <p className="bv-eyebrow text-muted-foreground min-[640px]:col-start-3 min-[640px]:row-start-1 min-[640px]:pl-6">
          {toLabel}
        </p>
        <ul className="flex flex-col gap-4 min-[640px]:col-start-3 min-[640px]:row-start-2 min-[640px]:gap-0">
          {roles.map((role, index) => (
            <li
              key={index}
              className={`relative flex items-start gap-4 min-[640px]:items-center min-[640px]:py-3 min-[640px]:pl-6 min-[640px]:before:absolute min-[640px]:before:inset-y-0 min-[640px]:before:left-0 min-[640px]:before:w-px min-[640px]:before:bg-border min-[640px]:first:before:top-1/2 min-[640px]:last:before:bottom-1/2 min-[640px]:after:absolute min-[640px]:after:top-1/2 min-[640px]:after:left-0 min-[640px]:after:h-px min-[640px]:after:w-6 min-[640px]:after:bg-border ${REVEAL_ITEM}`}
              style={itemIndex(index)}
            >
              <span aria-hidden="true" className={`size-10 rounded-md ${SWATCH}`} style={{ backgroundColor: role.hex }} />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-sans text-body font-semibold text-foreground">{role.role}</p>
                <p className="text-small text-foreground-soft">
                  {role.hex} &middot; {role.detail}
                </p>
                <p className="text-tag text-muted-foreground text-pretty break-words">{role.tokens.join(", ")}</p>
              </div>
            </li>
          ))}
        </ul>
        {example ? (
          <div className="flex flex-col gap-4 border-t border-border pt-6 min-[640px]:col-span-3 min-[640px]:col-start-1 min-[640px]:row-start-3 min-[640px]:mt-2">
            <p className="bv-eyebrow text-muted-foreground">{example.label}</p>
            <div aria-hidden="true" className="flex flex-col gap-4 min-[640px]:flex-row">
              {example.modes.map((mode) => (
                <div key={mode.name} className="flex flex-1 flex-col gap-2">
                  <p className="text-small text-foreground-soft">{mode.name}</p>
                  <div className={`flex justify-center rounded-lg px-4 py-3 ${SWATCH}`} style={{ backgroundColor: mode.surface }}>
                    <div className="flex flex-col items-center gap-1">
                      <span className="flex size-10 items-center justify-center rounded-md" style={{ backgroundColor: mode.pill }}>
                        <ArrowLeftRight className="size-5" style={{ color: mode.icon }} />
                      </span>
                      <span className="text-tag font-semibold" style={{ color: mode.text }}>
                        Trades
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {example.note ? <p className="text-small text-muted-foreground text-pretty">{example.note}</p> : null}
          </div>
        ) : null}
      </div>
      <MediaCaption caption={caption} />
    </figure>
  )
}
