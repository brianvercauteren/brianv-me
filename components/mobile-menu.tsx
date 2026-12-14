"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, X } from "lucide-react"

import { ContactOptions } from "@/components/contact-options"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { caseStudies, isLive } from "@/lib/case-studies"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

type MobileMenuView = "menu" | "contact"

type MobileMenuContextValue = {
  open: boolean
  view: MobileMenuView
  openMenu: (view?: MobileMenuView) => void
  closeMenu: () => void
  /** The header's Menu button: where focus goes when the sheet closes and its opener is gone. */
  menuButtonRef: React.RefObject<HTMLButtonElement | null>
}

const MobileMenuContext = React.createContext<MobileMenuContextValue | null>(null)

export function useMobileMenu() {
  const context = React.useContext(MobileMenuContext)
  if (!context) {
    throw new Error("useMobileMenu must be used within MobileMenuProvider")
  }
  return context
}

const pillClassName =
  "inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground transition-colors"

// min-h-11 keeps every row a 44px target, including the tighter two-column landscape rows.
const rowLayoutClassName =
  "flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 py-3 text-left text-base"

const rowClassName = `${rowLayoutClassName} text-foreground bv-item`

function useScrollFade(element: HTMLElement | null) {
  const [fade, setFade] = React.useState({ top: false, bottom: false })

  React.useEffect(() => {
    if (!element) return
    const target = element

    function updateFade() {
      const top = target.scrollTop > 0
      const bottom = target.scrollTop + target.clientHeight < target.scrollHeight - 1
      setFade((previous) => (previous.top === top && previous.bottom === bottom ? previous : { top, bottom }))
    }

    updateFade()
    target.addEventListener("scroll", updateFade, { passive: true })
    window.addEventListener("resize", updateFade)
    const resizeObserver = new ResizeObserver(updateFade)
    resizeObserver.observe(target)
    return () => {
      target.removeEventListener("scroll", updateFade)
      window.removeEventListener("resize", updateFade)
      resizeObserver.disconnect()
    }
  }, [element])

  return fade
}

const fadeTopClassName = "mask-t-from-[calc(100%_-_1.5rem)]"
const fadeBottomClassName = "mask-b-from-[calc(100%_-_1.5rem)]"

export function MobileMenuProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [view, setView] = React.useState<MobileMenuView>("menu")
  const pathname = usePathname()
  const menuButtonRef = React.useRef<HTMLButtonElement>(null)
  // The button that opened the sheet (Menu, Contact or "Get in touch"), so closing returns focus to it.
  const openerRef = React.useRef<HTMLElement | null>(null)
  const menuHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const contactHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const workLabelId = React.useId()
  const [siteNav, setSiteNav] = React.useState<HTMLElement | null>(null)
  const siteNavFade = useScrollFade(siteNav)

  const openMenu = React.useCallback(
    (nextView: MobileMenuView = "menu") => {
      const active = document.activeElement
      openerRef.current = active instanceof HTMLElement && active !== document.body ? active : null
      setView(nextView)
      setOpen(true)
    },
    []
  )

  const closeMenu = React.useCallback(() => setOpen(false), [])

  // Back to the opener if it's still on the page and visible (a menu link may have navigated away),
  // otherwise to the header's Menu button.
  function returnFocus() {
    const opener = openerRef.current
    openerRef.current = null
    return opener?.isConnected && opener.checkVisibility() ? opener : menuButtonRef.current
  }

  const value = React.useMemo(
    () => ({ open, view, openMenu, closeMenu, menuButtonRef }),
    [open, view, openMenu, closeMenu]
  )

  return (
    <MobileMenuContext.Provider value={value}>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          initialFocus={view === "contact" ? contactHeadingRef : undefined}
          finalFocus={returnFocus}
          className="gap-0 rounded-xl border border-border shadow-raised data-[side=bottom]:inset-x-(--gutter) data-[side=bottom]:bottom-[calc(1rem+env(safe-area-inset-bottom))] data-[side=bottom]:max-h-[calc(100dvh_-_1rem_-_env(safe-area-inset-bottom)_-_var(--gutter))] data-[side=bottom]:border data-[side=bottom]:transition-[translate,opacity] duration-(--duration-240) ease-(--easing-spring) min-[1100px]:hidden motion-reduce:data-[side=bottom]:data-starting-style:translate-y-0 motion-reduce:data-[side=bottom]:data-ending-style:translate-y-0 motion-reduce:duration-(--duration-180)! motion-reduce:ease-(--easing-standard)"
        >
          <SheetTitle ref={menuHeadingRef} tabIndex={-1} className="sr-only">
            Menu
          </SheetTitle>
          <div className="flex min-h-0 flex-col overflow-hidden">
            <div key={view} className="flex min-h-0 flex-col">
              {view === "menu" ? (
                <nav
                  ref={setSiteNav}
                  aria-label="Mobile"
                  className={cn(
                    // It scrolls when the Work list outgrows a short screen.
                    "flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain p-3 *:shrink-0",
                    siteNavFade.top && fadeTopClassName,
                    siteNavFade.bottom && fadeBottomClassName
                  )}
                >
                  <p
                    id={workLabelId}
                    className={cn(rowLayoutClassName, "text-foreground")}
                  >
                    Work
                  </p>
                  {/* pl-6 indents the case studies under Work; each link still fills its row. */}
                  <ul aria-labelledby={workLabelId} className="flex flex-col gap-1">
                    {caseStudies.map((study) => {
                      const href = `/work/${study.slug}`
                      return (
                        <li key={study.slug}>
                          {isLive(study) ? (
                            <Link
                              href={href}
                              aria-current={pathname === href ? "page" : undefined}
                              onClick={closeMenu}
                              className={cn(rowClassName, "pl-6")}
                            >
                              {study.navLabel}
                            </Link>
                          ) : (
                            <span
                              className={cn(
                                rowLayoutClassName,
                                // The title stays on one line; the badge wraps below it when the row is narrow.
                                "flex-wrap gap-y-1 pl-6 text-muted-foreground"
                              )}
                            >
                              <span className="whitespace-nowrap">{study.navLabel}</span>
                              <Badge variant="muted">Coming soon</Badge>
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                  <Link
                    href="/about"
                    aria-current={pathname === "/about" ? "page" : undefined}
                    onClick={closeMenu}
                    className={rowClassName}
                  >
                    About
                  </Link>
                  {site.resume && (
                    <a
                      href={site.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className={rowClassName}
                    >
                      <span>
                        Resume
                        <span className="sr-only"> (opens in new tab)</span>
                      </span>
                      <ArrowUpRight className="bv-nudge bv-nudge-up-right size-4 text-muted-foreground" aria-hidden="true" />
                    </a>
                  )}
                </nav>
              ) : (
                <section aria-labelledby="mobile-contact-heading" className="flex flex-col gap-1 p-3 landscape:min-h-0 landscape:overflow-y-auto landscape:overscroll-contain">
                  <h2
                    id="mobile-contact-heading"
                    ref={contactHeadingRef}
                    tabIndex={-1}
                    className="px-3 pt-1 pb-2 text-2xl outline-none"
                  >
                    Get in touch
                  </h2>
                  <div className="flex flex-col gap-1">
                    <ContactOptions emailAppFirst fitEmail />
                  </div>
                </section>
              )}
            </div>
          </div>
          <div className="flex shrink-0 justify-end p-2">
            <SheetClose className={`${pillClassName} bg-muted`}>
              <X className="size-4" aria-hidden="true" />
              Close
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
      {children}
    </MobileMenuContext.Provider>
  )
}
