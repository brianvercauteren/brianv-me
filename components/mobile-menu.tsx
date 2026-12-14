"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUp, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"

import { ContactOptions } from "@/components/contact-options"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { caseStudies, isLive } from "@/lib/case-studies"
import { getCurrentSectionId } from "@/lib/current-section"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

type MobileMenuView = "menu" | "contact"

type PageSection = { id: string; label: string }

type MobileMenuContextValue = {
  open: boolean
  view: MobileMenuView
  openMenu: (view?: MobileMenuView) => void
  closeMenu: () => void
  pageSections: PageSection[]
  setPageSections: (sections: PageSection[]) => void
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

export function MobileMenuPageSections({ items }: { items: PageSection[] }) {
  const { setPageSections } = useMobileMenu()

  React.useEffect(() => {
    setPageSections(items)
    return () => setPageSections([])
  }, [items, setPageSections])

  return null
}

const pillClassName =
  "inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground transition-colors"

// min-h-11 keeps every row a 44px target, including the tighter two-column landscape rows.
const rowLayoutClassName =
  "flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 py-3 text-left text-base"

const rowClassName = `${rowLayoutClassName} text-foreground bv-item`

const EDGE_FADE_REM = 1.5

// Scroll only the list (not the page) so the current section's link is visible, like block: "nearest",
// keeping it clear of the edge fade.
function scrollCurrentLinkIntoView(list: HTMLElement) {
  const links = list.querySelectorAll<HTMLElement>("a[href]")
  const currentLink = list.querySelector<HTMLElement>('[aria-current="location"]')
  if (!currentLink) return
  if (currentLink === links[links.length - 1]) {
    list.scrollTo({ top: list.scrollHeight, behavior: "auto" })
  } else if (currentLink === links[0]) {
    list.scrollTo({ top: 0, behavior: "auto" })
  } else {
    const fade = EDGE_FADE_REM * parseFloat(getComputedStyle(document.documentElement).fontSize)
    const listRect = list.getBoundingClientRect()
    const linkRect = currentLink.getBoundingClientRect()
    let delta = 0
    if (linkRect.top < listRect.top + fade) delta = linkRect.top - (listRect.top + fade)
    else if (linkRect.bottom > listRect.bottom - fade) delta = linkRect.bottom - (listRect.bottom - fade)
    if (delta !== 0) list.scrollTo({ top: list.scrollTop + delta, behavior: "auto" })
  }
}

function useScrollFade(element: HTMLElement | null, onResize?: (element: HTMLElement) => void) {
  const [fade, setFade] = React.useState({ top: false, bottom: false })
  const onResizeRef = React.useRef(onResize)

  React.useEffect(() => {
    onResizeRef.current = onResize
  })

  React.useEffect(() => {
    if (!element) return
    const target = element

    function updateFade() {
      const top = target.scrollTop > 0
      const bottom = target.scrollTop + target.clientHeight < target.scrollHeight - 1
      setFade((previous) => (previous.top === top && previous.bottom === bottom ? previous : { top, bottom }))
    }

    function handleResize() {
      onResizeRef.current?.(target)
      updateFade()
    }

    handleResize()
    target.addEventListener("scroll", updateFade, { passive: true })
    window.addEventListener("resize", updateFade)
    const resizeObserver = new ResizeObserver(handleResize)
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
  const [isWorkOpen, setIsWorkOpen] = React.useState(true)
  const pathname = usePathname()
  const menuPillRef = React.useRef<HTMLButtonElement>(null)
  const menuButtonRef = React.useRef<HTMLButtonElement>(null)
  // The button that opened the sheet (Menu, Contact or "Get in touch"), so closing returns focus to it.
  const openerRef = React.useRef<HTMLElement | null>(null)
  const menuHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const contactHeadingRef = React.useRef<HTMLHeadingElement>(null)
  const workListId = React.useId()
  const [pageSections, setPageSections] = React.useState<PageSection[]>([])
  const pendingScrollTargetRef = React.useRef<string | null>(null)
  const [currentSectionId, setCurrentSectionId] = React.useState<string | null>(null)
  const [sectionList, setSectionList] = React.useState<HTMLDivElement | null>(null)
  const [siteNav, setSiteNav] = React.useState<HTMLElement | null>(null)
  const readerScrolledSectionListRef = React.useRef(false)

  // The list mounts before the sheet's max height applies, so keep re-centering the current link on
  // each size change until the reader scrolls the list themselves.
  React.useEffect(() => {
    if (!sectionList) return
    const list = sectionList
    readerScrolledSectionListRef.current = false
    const markReaderScrolled = () => {
      readerScrolledSectionListRef.current = true
    }
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const
    for (const event of events) list.addEventListener(event, markReaderScrolled, { passive: true })
    return () => {
      for (const event of events) list.removeEventListener(event, markReaderScrolled)
    }
  }, [sectionList])

  const sectionListFade = useScrollFade(sectionList, (list) => {
    if (!readerScrolledSectionListRef.current) scrollCurrentLinkIntoView(list)
  })
  const siteNavFade = useScrollFade(siteNav)

  const openMenu = React.useCallback(
    (nextView: MobileMenuView = "menu") => {
      const active = document.activeElement
      openerRef.current = active instanceof HTMLElement && active !== document.body ? active : null
      setView(nextView)
      setIsWorkOpen(true)
      setCurrentSectionId(
        pageSections.length > 0 ? getCurrentSectionId(pageSections.map((section) => section.id)) : null
      )
      setOpen(true)
    },
    [pageSections]
  )

  const closeMenu = React.useCallback(() => setOpen(false), [])

  function handleSectionLinkClick(event: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
    event.preventDefault()
    pendingScrollTargetRef.current = targetId
    closeMenu()
  }

  function handleOpenChangeComplete(nextOpen: boolean) {
    if (nextOpen) return
    const targetId = pendingScrollTargetRef.current
    pendingScrollTargetRef.current = null
    if (!targetId) return
    document.getElementById(targetId)?.scrollIntoView()
    window.history.replaceState(window.history.state, "", `#${targetId}`)
  }

  // Back to the opener if it's still on the page and visible (a menu link may have navigated away),
  // otherwise to the header's Menu button.
  function returnFocus() {
    const opener = openerRef.current
    openerRef.current = null
    return opener?.isConnected && opener.checkVisibility() ? opener : menuButtonRef.current
  }

  const twoColumnLandscape = view === "menu" && pageSections.length > 0
  const menuRowClassName = cn(rowClassName, twoColumnLandscape && "landscape:py-2")

  const value = React.useMemo(
    () => ({ open, view, openMenu, closeMenu, pageSections, setPageSections, menuButtonRef }),
    [open, view, openMenu, closeMenu, pageSections]
  )

  return (
    <MobileMenuContext.Provider value={value}>
      {/* Before the page content, so the pill (the only site nav below 1100px) comes early in the tab order. */}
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
      <Sheet open={open} onOpenChange={setOpen} onOpenChangeComplete={handleOpenChangeComplete}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          initialFocus={view === "contact" ? contactHeadingRef : undefined}
          finalFocus={returnFocus}
          className={cn(
            "gap-0 rounded-xl border border-border shadow-raised data-[side=bottom]:inset-x-(--gutter) data-[side=bottom]:bottom-[calc(1rem+env(safe-area-inset-bottom))] data-[side=bottom]:max-h-[calc(100dvh_-_1rem_-_env(safe-area-inset-bottom)_-_var(--gutter))] data-[side=bottom]:border data-[side=bottom]:transition-[translate,opacity] duration-(--duration-240) ease-(--easing-spring) min-[1100px]:hidden motion-reduce:data-[side=bottom]:data-starting-style:translate-y-0 motion-reduce:data-[side=bottom]:data-ending-style:translate-y-0 motion-reduce:duration-(--duration-180)! motion-reduce:ease-(--easing-standard)",
            twoColumnLandscape && "landscape:grid landscape:grid-cols-2 landscape:grid-rows-[minmax(0,1fr)_auto]"
          )}
        >
          <SheetTitle ref={menuHeadingRef} tabIndex={-1} className="sr-only">
            Menu
          </SheetTitle>
          <div
            className={cn(
              "flex min-h-0 flex-col overflow-hidden",
              twoColumnLandscape &&
                "landscape:col-span-2 landscape:col-start-1 landscape:row-span-2 landscape:row-start-1 landscape:grid landscape:grid-cols-subgrid landscape:grid-rows-subgrid"
            )}
          >
            <div
              key={view}
              className={cn(
                "flex min-h-0 flex-col",
                twoColumnLandscape &&
                  "landscape:col-span-2 landscape:row-span-2 landscape:grid landscape:grid-cols-subgrid landscape:grid-rows-subgrid"
              )}
            >
              {view === "menu" ? (
                <>
                {pageSections.length > 0 ? (
                  <nav
                    aria-label="On this page"
                    className="flex min-h-0 flex-col gap-1 border-b border-border p-3 landscape:col-start-1 landscape:row-span-2 landscape:row-start-1 landscape:border-r landscape:border-b-0"
                  >
                    <p className="bv-eyebrow shrink-0 px-3 pt-1 pb-2 text-muted-foreground">On this page</p>
                    <div
                      ref={setSectionList}
                      className={cn(
                        "-m-1 flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain p-1",
                        sectionListFade.top && fadeTopClassName,
                        sectionListFade.bottom && fadeBottomClassName
                      )}
                    >
                    {pageSections.map((section) => {
                      const isCurrent = section.id === currentSectionId
                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          aria-current={isCurrent ? "location" : undefined}
                          onClick={(event) => handleSectionLinkClick(event, section.id)}
                          className={menuRowClassName}
                        >
                          {section.label}
                        </a>
                      )
                    })}
                    </div>
                    <a
                      href="#top"
                      onClick={(event) => handleSectionLinkClick(event, "top")}
                      className={cn(menuRowClassName, "shrink-0")}
                    >
                      <span className="flex items-center gap-3">
                        <ArrowUp className="bv-nudge bv-nudge-up size-4 text-muted-foreground" aria-hidden="true" />
                        Back to top
                      </span>
                    </a>
                  </nav>
                ) : null}
                <nav
                  ref={setSiteNav}
                  aria-label="Mobile"
                  className={cn(
                    "flex flex-col gap-1 p-3 landscape:col-start-2 landscape:row-start-1",
                    // Alone in the sheet it scrolls when the open Work list outgrows a short screen.
                    pageSections.length > 0 ? "shrink-0" : "min-h-0 overflow-y-auto overscroll-contain *:shrink-0",
                    twoColumnLandscape && "landscape:min-h-0 landscape:overflow-y-auto landscape:overscroll-contain",
                    siteNavFade.top && fadeTopClassName,
                    siteNavFade.bottom && fadeBottomClassName
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isWorkOpen}
                    aria-controls={workListId}
                    onClick={() => setIsWorkOpen((wasOpen) => !wasOpen)}
                    className={menuRowClassName}
                  >
                    Work
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-4 text-muted-foreground transition-transform duration-(--duration-180) ease-(--easing-standard) motion-reduce:transition-none",
                        isWorkOpen && "rotate-180"
                      )}
                    />
                  </button>
                  {/* pl-6 indents the case studies under Work; each link still fills its row. */}
                  <ul id={workListId} hidden={!isWorkOpen} className="flex flex-col gap-1">
                    {caseStudies.map((study) => {
                      const href = `/work/${study.slug}`
                      return (
                        <li key={study.slug}>
                          {isLive(study) ? (
                            <Link
                              href={href}
                              aria-current={pathname === href ? "page" : undefined}
                              onClick={closeMenu}
                              className={cn(menuRowClassName, "pl-6")}
                            >
                              {study.navLabel}
                            </Link>
                          ) : (
                            <span
                              className={cn(
                                rowLayoutClassName,
                                "pl-6 text-muted-foreground",
                                twoColumnLandscape && "landscape:py-2"
                              )}
                            >
                              {study.navLabel}
                              <Badge variant="muted">Coming soon</Badge>
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                  <Link href="/about" onClick={closeMenu} className={menuRowClassName}>
                    About
                  </Link>
                  {site.resume && (
                    <a
                      href={site.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className={menuRowClassName}
                    >
                      <span>
                        Resume
                        <span className="sr-only"> (opens in new tab)</span>
                      </span>
                      <ArrowUpRight className="bv-nudge bv-nudge-up-right size-4 text-muted-foreground" aria-hidden="true" />
                    </a>
                  )}
                </nav>
                </>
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
          <div
            className={cn(
              "flex shrink-0 justify-end p-2",
              twoColumnLandscape && "landscape:col-start-2 landscape:row-start-2 landscape:items-end"
            )}
          >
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
