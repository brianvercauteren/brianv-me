"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/lib/use-reduced-motion"
import {
  STAGE_HEIGHT,
  STAGE_WIDTH,
  STILL_AT,
  buildNavStructureTimeline,
} from "@/components/case-study/nav-structure-timeline"

/**
 * CS1 Change 1: the quote page nav before and after, as a coded animation
 * (BRI-49). Replaces cs1-nav-structure-diagram.mp4; the MP4 and stills stay
 * in public/ for slide decks.
 *
 * Nodes sit on a fixed 760 x 475 stage, scaled to the column. The timeline in
 * nav-structure-timeline.ts positions and styles every node. The loop plays
 * while in view and pauses off screen. With reduced motion it holds on the
 * "After" state.
 */

// Shared node styles. Position, size and colors come from the timeline.
const NODE =
  "absolute box-border flex items-center overflow-hidden whitespace-nowrap rounded-(--radius-12) border border-border bg-card px-3 text-(length:--font-size-sm) font-medium"
const TAB = cn(NODE, "z-2 shadow-rest")
const PAGE = cn(NODE, "font-normal text-foreground-soft")
const TOP = "flex-col items-start pt-2.25"
const LANDING = cn(NODE, "flex-col items-start justify-start bg-well pt-2")
const CHIP = cn(NODE, "rounded-full border-transparent bg-secondary px-2.5 text-(length:--font-size-xs)")
const SEG = cn(PAGE, "justify-center px-1.5")
const SEG_LABEL = "absolute inset-x-0 text-center"
const COLUMN = "bv-eyebrow absolute top-[62px] text-(length:--font-size-xs) text-muted-foreground"
const TITLE = "font-heading absolute top-[18px] left-[40px] text-(length:--font-size-xl) text-foreground"
const STRIKE = "absolute top-4 left-3 h-0.5 w-0 rounded-full bg-destructive"
const BAR_TAB =
  "absolute top-[9px] box-border flex h-[34px] items-center pl-[13px] text-(length:--font-size-sm) font-medium text-foreground-soft"

const BAR_TABS = ["Overview", "Historical prices", "Financials", "Profile", "Advanced chart", "Options"]

export function NavStructureDiagram({ label }: { label: string }) {
  const reducedMotion = useReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const animationsRef = useRef<Animation[]>([])
  const inViewRef = useRef(false)
  const pausedByReaderRef = useRef(false)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)

  // Scale the stage to the frame's width.
  useLayoutEffect(() => {
    const frame = frameRef.current
    const stage = stageRef.current
    if (!frame || !stage) return
    const update = () => {
      stage.style.transform = `scale(${frame.clientWidth / STAGE_WIDTH})`
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  // Build the timeline once fonts are in, so the bar tabs measure correctly.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let cancelled = false
    let animations: Animation[] = []

    document.fonts.ready.then(() => {
      if (cancelled) return
      animations = buildNavStructureTimeline(stage)
      animationsRef.current = animations
      const shouldPlay = !reducedMotion && inViewRef.current && !pausedByReaderRef.current
      animations.forEach((animation) => {
        if (reducedMotion) animation.currentTime = STILL_AT * 1000
        if (!shouldPlay) animation.pause()
      })
      setPlaying(shouldPlay)
      setReady(true)
    })

    return () => {
      cancelled = true
      animations.forEach((animation) => animation.cancel())
      animationsRef.current = []
    }
  }, [reducedMotion])

  // Play while in view, pause off screen, unless the reader paused it.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame || reducedMotion) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
        if (pausedByReaderRef.current) return
        const animations = animationsRef.current
        if (entry.isIntersecting) {
          animations.forEach((animation) => animation.play())
          setPlaying(animations.length > 0)
        } else {
          animations.forEach((animation) => animation.pause())
          setPlaying(false)
        }
      },
      { rootMargin: "200px 0px" },
    )
    observer.observe(frame)
    return () => observer.disconnect()
  }, [reducedMotion])

  function togglePlayback() {
    const animations = animationsRef.current
    if (playing) {
      pausedByReaderRef.current = true
      animations.forEach((animation) => animation.pause())
      setPlaying(false)
    } else {
      pausedByReaderRef.current = false
      animations.forEach((animation) => animation.play())
      setPlaying(true)
    }
  }

  return (
    <div ref={frameRef} className="bv-well relative overflow-hidden" style={{ aspectRatio: `${STAGE_WIDTH} / ${STAGE_HEIGHT}` }}>
      <div
        ref={stageRef}
        role="img"
        aria-label={label}
        style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT }}
        className={cn(
          "absolute top-0 left-0 origin-top-left overflow-hidden bg-background font-sans text-foreground transition-opacity duration-(--duration-240) ease-(--easing-standard)",
          ready ? "opacity-100" : "opacity-0",
        )}
      >
        <span data-n="measure" aria-hidden="true" className="invisible absolute top-0 left-0 whitespace-nowrap text-(length:--font-size-sm) font-medium" />

        <div data-n="tBefore" className={TITLE}>Before</div>
        <div data-n="tAfter" className={TITLE}>After</div>
        <div data-n="h1" className={cn(COLUMN, "left-[40px]")}>Tabs</div>
        <div data-n="h2" className={cn(COLUMN, "left-[262px]")}>Level 1 pages</div>
        <div data-n="h3" className={cn(COLUMN, "left-[500px]")}>Level 2 pages</div>

        <svg
          viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
          fill="none"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute inset-0 size-full stroke-muted-foreground"
          aria-hidden="true"
        >
          <path data-n="k1" strokeOpacity={0.45} d="M208 101 H262 M208 145 H262 M208 197 H262 M208 298 H262 M208 377 H262" />
          <path data-n="k3" strokeOpacity={0.45} d="M452 197 H476 M476 163 V231 M476 163 H500 M476 197 H500 M476 231 H500" />
          <path data-n="k4" strokeOpacity={0.45} d="M452 298 H476 M476 283 V317 M476 283 H500 M476 317 H500" />
          <path data-n="k5" strokeOpacity={0.45} d="M208 101 H262 M208 177 H262 M208 221 H262 M208 297 H262 M208 341 H262 M208 385 H262" />
        </svg>

        {/* After: the merged Financials page and its segmented control track */}
        <div data-n="mt" className={cn(PAGE, TOP)}><span>Financials</span></div>
        <div data-n="track" className="absolute rounded-[9px] bg-well shadow-well" />

        {/* Level 1 pages */}
        <div data-n="ovP" className={cn(PAGE, TOP)}><span>Overview</span></div>
        <div data-n="prP" className={PAGE}>Profile</div>
        <div data-n="adP" className={PAGE}>Advanced charting</div>
        <div data-n="lf" className={LANDING}>
          <span>Financials landing</span>
          <i data-n="sLf" className={STRIKE} />
        </div>
        <div data-n="lr" className={LANDING}>
          <span>Research &amp; Ratings landing</span>
          <i data-n="sLr" className={STRIKE} />
        </div>

        {/* Level 2 pages */}
        <div data-n="ci" className={SEG}>
          <span data-full className={SEG_LABEL}>Income statement</span>
          <span data-short className={SEG_LABEL}>Income</span>
        </div>
        <div data-n="cb" className={SEG}>
          <span data-full className={SEG_LABEL}>Balance sheet</span>
          <span data-short className={SEG_LABEL}>Balance</span>
        </div>
        <div data-n="cc" className={SEG}>
          <span data-full className={SEG_LABEL}>Cash flow</span>
          <span data-short className={SEG_LABEL}>Cash flow</span>
        </div>
        <div data-n="hp" className={cn(PAGE, "z-2")}>Historical prices</div>
        <div data-n="op" className={cn(PAGE, "z-2")}>Options</div>

        {/* Tabs */}
        <div data-n="ov" className={TAB}>Overview</div>
        <div data-n="pr" className={TAB}>Profile</div>
        <div data-n="fi" className={TAB}>Financials</div>
        <div data-n="rr" className={TAB}>Research &amp; Ratings</div>
        <div data-n="ad" className={TAB}>Advanced charting</div>
        <div data-n="hpT" className={TAB}>Historical prices</div>
        <div data-n="opT" className={TAB}>Options</div>
        <div data-n="strike" className="absolute top-[268px] left-[53px] h-0.5 w-0 bg-destructive" />

        {/* Ratings content on the Research & Ratings landing page */}
        <div data-n="c1" className={CHIP}>Analyst ratings</div>
        <div data-n="c2" className={CHIP}>Estimate trends</div>

        {/* Mobile: the tabs as a horizontally scrolling bar */}
        <div
          data-n="bar"
          className="absolute top-[200px] left-[170px] z-1 box-border h-[52px] w-[420px] overflow-hidden rounded-(--radius-12) border border-border bg-card shadow-rest"
        >
          <div data-n="barInner" className="absolute top-0 left-0 h-full w-[800px]">
            {BAR_TABS.map((tab, index) => (
              <div
                key={tab}
                data-btab
                className={cn(
                  BAR_TAB,
                  index === 0 &&
                    "text-primary after:absolute after:inset-x-[13px] after:-bottom-2 after:h-0.5 after:rounded-full after:bg-primary",
                )}
              >
                {tab}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute top-[438px] left-[40px] flex gap-5 text-(length:--font-size-xs) text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <i className="size-2.5 rounded-xs bg-destructive" />
            Removed
          </span>
          <span className="flex items-center gap-1.5">
            <i className="size-2.5 rounded-xs bg-primary" />
            Moved or promoted
          </span>
        </div>
      </div>

      {reducedMotion ? null : (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause animation" : "Play animation"}
          className="absolute right-3 bottom-3 inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground shadow-rest backdrop-blur-md transition-colors hover:bg-muted"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}
