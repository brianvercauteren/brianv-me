import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

// The address wraps only after the "@", never truncated.
const [emailUser, emailDomain] = site.email.split("@")

/**
 * The email row's visible label. With `fit`, it shows the full address when the
 * row has room for it on one line, and "Copy email address" when it would wrap
 * (BRI-105). The switch is a container query in em: the address measures about
 * 14.7em in Instrument Sans Medium, so it holds at any font size.
 *
 * Use `fit` only where the row's width is set by its surroundings (footer,
 * mobile menu). A container has no content width of its own, so in a
 * shrink-to-fit box like the nav popover it would collapse to the label.
 */
export function EmailLabel({ className, fit = false }: { className?: string; fit?: boolean }) {
  if (!fit) {
    return (
      <span className={cn("min-w-0 flex-1", className)}>
        {emailUser}@<wbr />
        {emailDomain}
      </span>
    )
  }

  return (
    <span className={cn("@container/email min-w-0 flex-1", className)}>
      <span className="hidden @min-[15em]/email:inline">
        {emailUser}@<wbr />
        {emailDomain}
      </span>
      <span className="@min-[15em]/email:hidden">Copy email address</span>
    </span>
  )
}
