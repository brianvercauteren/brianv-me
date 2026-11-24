import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

// The address wraps only after the "@", never truncated.
const [emailUser, emailDomain] = site.email.split("@")

/**
 * The email row's visible label. Shows the full address when the row has room
 * for it on one line, and "Copy email address" when it would wrap (BRI-105).
 * The switch is a container query in em: the address measures about 14.7em in
 * Instrument Sans Medium, so it holds at any font size.
 */
export function EmailLabel({ className }: { className?: string }) {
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
