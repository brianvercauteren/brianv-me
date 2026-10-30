"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronLeft, ChevronRight, Menu, X } from "lucide-react"

import { ContactOptions } from "@/components/contact-options"
import { Seal } from "@/components/seal"
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet"

type MobileMenuView = "menu" | "contact"

type MobileMenuContextValue = {
  open: boolean
  view: MobileMenuView
  openMenu: (view?: MobileMenuView) => void
  closeMenu: () => void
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
  "inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50"

const rowClassName =
  "flex w-full items-center justify-between gap-3 rounded-md px-3 py-3 text-left text-base text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"

type ViewTransition = "none" | "forward" | "back"

const viewTransitionClassName: Record<ViewTransition, string> = {
  none: "",
  forward: "bv-view-forward",
  back: "bv-view-back",
}

export function MobileMenuProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [view, setView] = React.useState<MobileMenuView>("menu")
  const [transition, setTransition] = React.useState<ViewTransition>("none")
  const menuPillRef = React.useRef<HTMLButtonElement>(null)
  const menuHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const contactHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const focusHeadingOnViewChange = React.useRef(false)

  const openMenu = React.useCallback((nextView: MobileMenuView = "menu") => {
    setView(nextView)
    setTransition("none")
    setOpen(true)
  }, [])

  const closeMenu = React.useCallback(() => setOpen(false), [])

  function goToView(nextView: MobileMenuView) {
    focusHeadingOnViewChange.current = true
    setTransition(nextView === "contact" ? "forward" : "back")
    setView(nextView)
  }

  React.useEffect(() => {
    if (!focusHeadingOnViewChange.current) return
    focusHeadingOnViewChange.current = false
    const heading = view === "contact" ? contactHeadingRef.current : menuHeadingRef.current
    heading?.focus()
  }, [view])

  const value = React.useMemo(
    () => ({ open, view, openMenu, closeMenu }),
    [open, view, openMenu, closeMenu]
  )

  return (
    <MobileMenuContext.Provider value={value}>
      {children}
      <button
        ref={menuPillRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => openMenu()}
        className={`${pillClassName} fixed right-(--gutter) bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 border border-border bg-background/70 shadow-rest backdrop-blur-md hover:bg-muted min-[1100px]:hidden [@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none`}
      >
        <Menu className="size-4" aria-hidden="true" />
        Menu
      </button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          initialFocus={view === "contact" ? contactHeadingRef : undefined}
          finalFocus={menuPillRef}
          className="gap-0 rounded-xl border border-border shadow-raised data-[side=bottom]:inset-x-(--gutter) data-[side=bottom]:bottom-[calc(1rem+env(safe-area-inset-bottom))] data-[side=bottom]:border data-[side=bottom]:transition-[translate,opacity] duration-(--duration-240) ease-(--easing-spring) min-[1100px]:hidden motion-reduce:data-[side=bottom]:data-starting-style:translate-y-0 motion-reduce:data-[side=bottom]:data-ending-style:translate-y-0 motion-reduce:duration-(--duration-180)! motion-reduce:ease-(--easing-standard)"
        >
          <SheetTitle ref={menuHeadingRef} tabIndex={-1} className="sr-only">
            Menu
          </SheetTitle>
          <div className="overflow-hidden">
            <div key={view} className={viewTransitionClassName[transition]}>
              {view === "menu" ? (
                <nav aria-label="Mobile" className="flex flex-col gap-1 p-3">
                  <Link
                    href="/"
                    onClick={closeMenu}
                    className="flex items-center gap-3 self-start rounded-full pr-3 text-sm text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <Seal size={36} decorative />
                    Home
                  </Link>
                  <div className="mt-2 flex flex-col gap-1">
                    <Link href="/about" onClick={closeMenu} className={rowClassName}>
                      About
                    </Link>
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className={rowClassName}
                    >
                      <span>
                        Resume
                        <span className="sr-only"> (opens in new tab)</span>
                      </span>
                      <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
                    </a>
                    <button type="button" onClick={() => goToView("contact")} className={rowClassName}>
                      Contact
                      <ChevronRight className="size-4 text-muted-foreground" aria-hidden="true" />
                    </button>
                  </div>
                </nav>
              ) : (
                <section aria-labelledby="mobile-contact-heading" className="flex flex-col gap-1 p-3">
                  <button
                    type="button"
                    onClick={() => goToView("menu")}
                    className="flex items-center gap-1 self-start rounded-full py-1 pr-3 pl-1 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                    Menu
                  </button>
                  <h2
                    id="mobile-contact-heading"
                    ref={contactHeadingRef}
                    tabIndex={-1}
                    className="px-3 pt-1 pb-2 text-2xl outline-none"
                  >
                    Get in touch
                  </h2>
                  <div className="flex flex-col gap-1">
                    <ContactOptions emailAppFirst />
                  </div>
                </section>
              )}
            </div>
          </div>
          <div className="flex justify-end p-2">
            <SheetClose className={`${pillClassName} bg-muted`}>
              <X className="size-4" aria-hidden="true" />
              Close
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </MobileMenuContext.Provider>
  )
}
