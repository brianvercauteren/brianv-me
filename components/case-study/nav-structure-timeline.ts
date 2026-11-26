/**
 * Timeline for the CS1 nav structure diagram (BRI-49), ported from the
 * original HTML version in the WSJ Quotes Redesign working files.
 *
 * The stage is a fixed 760 x 475 coordinate system that the component scales
 * to fit. Each node is positioned and styled entirely by the Web Animations
 * API, from keyframe steps on a 13.4 s loop. Colors and shadows are read from
 * the semantic tokens at build time, so the diagram follows the site's theme.
 */

export const STAGE_WIDTH = 760
export const STAGE_HEIGHT = 475

/** Loop length in seconds. */
const T = 13.4
/** A moment where the "After" state is fully in place. Used for reduced motion. */
export const STILL_AT = 7

type Props = Record<string, string | number>
type Step = [time: number, props: Props, easing?: string]

const E = 0.001
const R0 = 13.0 // reset: fade out until R0…
const R1 = 13.4 // …and fade back in until R1
/** Everything except the tabs leaves before the bar forms. */
const OUT: Step[] = [
  [8.0, {}],
  [8.4, { opacity: 0 }],
]
const back = (b: Props, style: Props): Step[] => [
  [R0 - E, {}],
  [R0, { ...b, opacity: 0, ...style }],
  [R1, { opacity: 1 }],
]
const box = (x: number, y: number, w: number, h: number): Props => ({
  left: `${x}px`,
  top: `${y}px`,
  width: `${w}px`,
  height: `${h}px`,
})

export function buildNavStructureTimeline(stage: HTMLElement): Animation[] {
  const animations: Animation[] = []
  const node = (name: string) => {
    const el = stage.querySelector<HTMLElement>(`[data-n="${name}"]`)
    if (!el) throw new Error(`Nav structure diagram: missing node "${name}"`)
    return el
  }

  // Tokens. A probe inside the stage resolves them in whatever theme scope
  // the diagram sits in.
  const probe = document.createElement("i")
  probe.style.position = "absolute"
  probe.style.visibility = "hidden"
  // The global reduced-motion reset gives every element a 0.01ms transition,
  // which would make each read return the previous value. Reads must be instant.
  probe.style.setProperty("transition", "none", "important")
  stage.appendChild(probe)
  const color = (value: string) => {
    probe.style.color = value
    return getComputedStyle(probe).color
  }
  const shadow = (value: string) => {
    probe.style.boxShadow = value
    return getComputedStyle(probe).boxShadow
  }
  // The same shadow list with every color cleared, so shadows fade instead of jumping.
  const clearShadow = (value: string) => value.replace(/(?:rgba?|color)\([^)]*\)/g, "rgba(0, 0, 0, 0)")
  const token = (name: string) => getComputedStyle(stage).getPropertyValue(name).trim()

  const STD = token("--easing-standard") || "ease"
  const SPRING = token("--easing-spring") || "ease"
  const C = {
    card: color("var(--card)"),
    border: color("var(--border)"),
    ink: color("var(--foreground)"),
    soft: color("var(--foreground-soft)"),
    well: color("var(--well)"),
    pine: color("var(--primary)"),
    tint: color("var(--primary-tint)"),
    brick: color("var(--destructive)"),
    brickTint: color("color-mix(in srgb, var(--destructive) 8%, transparent)"),
    chip: color("var(--secondary)"),
    clear: "rgba(0, 0, 0, 0)",
  }
  const SH = shadow("var(--elevation-rest)")
  const SH_NONE = clearShadow(SH)
  const SEG_SH = shadow("0 1px 2px color-mix(in srgb, var(--shadow-tint) 14%, transparent)")
  const SEG_NONE = clearShadow(SEG_SH)

  // Text widths, in stage units. The stage may be scaled, so divide it back out.
  const measurer = node("measure")
  const scale = stage.getBoundingClientRect().width / STAGE_WIDTH || 1
  const measure = (text: string) => {
    measurer.textContent = text
    return Math.ceil(measurer.getBoundingClientRect().width / scale)
  }

  function tl(el: Element, steps: Step[]) {
    let current: Props = {}
    const frames: Keyframe[] = []
    const keys = new Set<string>()
    steps.forEach(([, props]) => Object.keys(props).forEach((key) => keys.add(key)))
    steps.forEach(([time, props, easing]) => {
      current = { ...current, ...props }
      const frame: Keyframe = { offset: Math.min(time / T, 1), easing: easing ?? STD }
      keys.forEach((key) => {
        if (current[key] !== undefined) frame[key] = current[key]
      })
      frames.push(frame)
    })
    keys.forEach((key) => {
      const first = frames.find((frame) => frame[key] !== undefined)?.[key]
      frames.forEach((frame) => {
        if (frame[key] === undefined) frame[key] = first
      })
    })
    if ((frames[0].offset ?? 0) > 0) frames.unshift({ ...frames[0], offset: 0 })
    const last = frames[frames.length - 1]
    if ((last.offset ?? 1) < 1) frames.push({ ...last, offset: 1 })
    animations.push(el.animate(frames, { duration: T * 1000, iterations: Infinity, fill: "both" }))
  }

  // Bar layout: tabs sized to their labels, separated by an equal gap
  const GAP = 6
  const PAD = 13
  const START = 10
  const L: number[] = []
  const W: number[] = []
  let x = START
  stage.querySelectorAll<HTMLElement>("[data-btab]").forEach((el) => {
    const w = measure(el.textContent ?? "") + PAD * 2
    el.style.left = `${x}px`
    el.style.width = `${w}px`
    L.push(x)
    W.push(w)
    x += w + GAP
  })
  const SWIPE = Math.max(0, x - GAP + START - 418)
  const slot = (i: number) => box(171 + L[i], 210, W[i], 34)

  // Landing page labels get the same strikethrough as the removed tab, timed with their brick tint
  ;(
    [
      ["sLf", "Financials landing"],
      ["sLr", "Research & Ratings landing"],
    ] as const
  ).forEach(([name, label]) => {
    const w = measure(label)
    tl(node(name), [[0, { width: "0px" }], [2.2, {}], [2.7, { width: `${w}px` }], [R0 - E, {}], [R0, { width: "0px" }]])
  })
  const RRW = measure("Research & Ratings")

  // Titles, column headers, legend
  tl(node("tBefore"), [[0, { opacity: 1 }], [3.4, {}], [3.7, { opacity: 0 }], [R0, {}], [R1, { opacity: 1 }]])
  tl(node("tAfter"), [[0, { opacity: 0 }], [3.7, {}], [4.0, { opacity: 1 }], [12.6, {}], [R0, { opacity: 0 }]])
  tl(node("h1"), [[0, { opacity: 1 }], ...OUT, [R0, {}], [R1, { opacity: 1 }]])
  tl(node("h2"), [[0, { opacity: 1 }], ...OUT, [R0, {}], [R1, { opacity: 1 }]])
  tl(node("h3"), [[0, { opacity: 1 }], [5.6, {}], [6.0, { opacity: 0 }], [R0, {}], [R1, { opacity: 1 }]])

  // Connectors
  ;["k1", "k3", "k4"].forEach((name) =>
    tl(node(name), [[0, { opacity: 1 }], [2.9, {}], [3.4, { opacity: 0 }], [R0, {}], [R1, { opacity: 1 }]]),
  )
  tl(node("k5"), [[0, { opacity: 0 }], [5.8, {}], [6.2, { opacity: 1 }], ...OUT])

  // Level 1 landing pages: tint brick, then fade out
  const landingStyle = { borderColor: C.border, backgroundColor: C.well, color: C.ink }
  const landing = (name: string, b: Props) =>
    tl(node(name), [
      [0, { ...b, opacity: 1, transform: "scale(1)", ...landingStyle }],
      [2.2, {}],
      [2.7, { borderColor: C.brick, backgroundColor: C.brickTint, color: C.brick }],
      [2.9, {}],
      [3.4, { opacity: 0, transform: "scale(0.96)" }],
      ...back(b, { transform: "scale(1)", ...landingStyle }),
    ])
  landing("lf", box(262, 180, 190, 34))
  landing("lr", box(262, 252, 190, 92))

  // Level 1 pages that stay: Overview grows to absorb ratings content; Profile and Advanced shift rows
  const pageStyle = { borderColor: C.border, backgroundColor: C.card, color: C.soft }
  tl(node("ovP"), [
    [0, { ...box(262, 84, 190, 34), opacity: 1, ...pageStyle }],
    [4.6, {}],
    [5.2, { ...box(262, 84, 300, 64), borderColor: C.pine }],
    ...OUT,
    ...back(box(262, 84, 190, 34), pageStyle),
  ])
  tl(node("prP"), [
    [0, { ...box(262, 128, 190, 34), opacity: 1, ...pageStyle }],
    [4.6, {}],
    [5.2, { top: "160px" }],
    ...OUT,
    ...back(box(262, 128, 190, 34), pageStyle),
  ])
  tl(node("adP"), [
    [0, { ...box(262, 360, 190, 34), opacity: 1, ...pageStyle }],
    [4.8, {}],
    [5.5, { top: "368px" }],
    ...OUT,
    ...back(box(262, 360, 190, 34), pageStyle),
  ])

  // Tabs move into their bar slots, then hand over to the bar's own labels
  const tabStyle = { borderColor: C.border, backgroundColor: C.card, color: C.ink, boxShadow: SH }
  const toBar = (i: number): Step[] => [
    [8.0, {}],
    [
      8.8,
      {
        ...slot(i),
        borderColor: C.clear,
        backgroundColor: C.clear,
        color: i === 0 ? C.pine : C.soft,
        boxShadow: SH_NONE,
        opacity: L[i] + W[i] > 418 ? 0 : 1,
      },
    ],
    [8.85, { opacity: 0 }],
  ]
  const tab = (name: string, b: Props, mid: Step[], i: number) =>
    tl(node(name), [[0, { ...b, opacity: 1, ...tabStyle }], ...mid, ...toBar(i), ...back(b, tabStyle)])
  tab("ov", box(40, 84, 168, 34), [], 0)
  tab("pr", box(40, 128, 168, 34), [[4.6, {}], [5.2, { top: "160px" }]], 3)
  tab("fi", box(40, 180, 168, 34), [[4.6, {}], [5.2, { top: "204px" }]], 2)
  tab("ad", box(40, 360, 168, 34), [[4.8, {}], [5.5, { top: "368px" }]], 4)

  // Research & Ratings tab: struck through, then removed
  tl(node("rr"), [
    [0, { ...box(40, 281, 168, 34), opacity: 1, transform: "scale(1)", ...tabStyle }],
    [2.2, {}],
    [2.7, { color: C.brick, borderColor: C.brick, backgroundColor: C.brickTint }],
    [2.9, {}],
    [3.4, { opacity: 0, transform: "scale(0.96)" }],
    ...back(box(40, 281, 168, 34), { ...tabStyle, transform: "scale(1)" }),
  ])
  tl(node("strike"), [
    [0, { width: "0px", top: "297px", opacity: 1 }],
    [2.2, {}],
    [2.7, { width: `${RRW}px` }],
    [2.9, {}],
    [3.4, { opacity: 0 }],
    [R0 - E, {}],
    [R0, { width: "0px", opacity: 0 }],
    [R1, { opacity: 1 }],
  ])

  // Historical prices and Options: level 2 pages become level 1 pages, and get their own tabs
  const promoted = (name: string, b: Props, y: number) =>
    tl(node(name), [
      [0, { ...b, opacity: 1, ...pageStyle }],
      [5.0, {}, SPRING],
      [5.8, { ...box(262, y, 190, 34), borderColor: C.pine, backgroundColor: C.tint, color: C.pine }],
      ...OUT,
      ...back(b, pageStyle),
    ])
  promoted("hp", box(500, 268, 150, 30), 280)
  promoted("op", box(500, 302, 150, 30), 324)
  const newTabStyle = { opacity: 0, borderColor: C.pine, backgroundColor: C.tint, color: C.pine, boxShadow: SH_NONE }
  const newTab = (name: string, y: number, i: number) =>
    tl(node(name), [
      [0, { ...box(20, y, 168, 34), ...newTabStyle }],
      [5.4, {}],
      [6.0, { left: "40px", opacity: 1 }],
      ...toBar(i),
      [R0, {}],
      [R1, { ...box(20, y, 168, 34), ...newTabStyle }],
    ])
  newTab("hpT", 280, 1)
  newTab("opT", 324, 5)

  // Financials level 2 pages merge into one level 1 page with a toggle
  const segStyle = { ...pageStyle, borderRadius: "12px", fontSize: "13px", boxShadow: SEG_NONE }
  const seg = (name: string, b: Props, segX: number, selected: boolean) => {
    const el = node(name)
    tl(el, [
      [0, { ...b, opacity: 1, ...segStyle }],
      [3.8, {}],
      [
        4.6,
        {
          ...box(segX, 236, 90, 22),
          borderColor: C.clear,
          borderRadius: "7px",
          fontSize: "12px",
          backgroundColor: selected ? C.card : C.clear,
          color: selected ? C.ink : C.soft,
          boxShadow: selected ? SEG_SH : SEG_NONE,
        },
      ],
      ...OUT,
      ...back(b, segStyle),
    ])
    const full = el.querySelector("[data-full]")
    const short = el.querySelector("[data-short]")
    if (full) tl(full, [[0, { opacity: 1 }], [3.8, {}], [4.2, { opacity: 0 }], [R0, {}], [R0 + E, { opacity: 1 }]])
    if (short) tl(short, [[0, { opacity: 0 }], [4.0, {}], [4.5, { opacity: 1 }], [R0, {}], [R0 + E, { opacity: 0 }]])
  }
  seg("ci", box(500, 148, 150, 30), 276, true)
  seg("cb", box(500, 182, 150, 30), 368, false)
  seg("cc", box(500, 216, 150, 30), 460, false)
  tl(node("mt"), [
    [0, { ...box(262, 204, 300, 64), opacity: 0, borderColor: C.pine, backgroundColor: C.card, color: C.soft }],
    [4.5, {}],
    [4.9, { opacity: 1 }],
    ...OUT,
  ])
  tl(node("track"), [[0, { ...box(274, 234, 276, 26), opacity: 0 }], [4.5, {}], [4.9, { opacity: 1 }], ...OUT])

  // Ratings content moves from the R&R landing page into the Overview page
  const chipStyle = { borderColor: C.clear, backgroundColor: C.chip, color: C.ink }
  const chip = (name: string, b: Props, chipX: number) =>
    tl(node(name), [
      [0, { ...b, opacity: 1, ...chipStyle }],
      [4.8, {}],
      [5.6, { ...box(chipX, 116, 128, 24), borderColor: C.pine, backgroundColor: C.tint, color: C.pine }],
      ...OUT,
      ...back(b, chipStyle),
    ])
  chip("c1", box(274, 282, 144, 24), 274)
  chip("c2", box(274, 312, 144, 24), 410)

  // Tabs become a horizontally scrolling bar, which swipes once
  tl(node("bar"), [[0, { opacity: 0 }], [8.2, {}], [8.8, { opacity: 1 }], [12.6, {}], [R0, { opacity: 0 }]])
  tl(node("barInner"), [
    [0, { transform: "translateX(0px)", opacity: 0 }],
    [8.75, {}],
    [8.8, { opacity: 1 }],
    [9.6, {}],
    [10.4, { transform: `translateX(${-SWIPE}px)` }],
    [10.9, {}],
    [11.7, { transform: "translateX(0px)" }],
  ])

  probe.remove()
  return animations
}
