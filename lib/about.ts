export type CurrentlyRow = {
  label: string
  value: string
}

export const currently: CurrentlyRow[] = [
  { label: "Learning", value: "[placeholder]" },
  { label: "Building", value: "[placeholder]" },
  { label: "Volunteering", value: "[placeholder]" },
  { label: "Reading", value: "[placeholder]" },
]

export type BoardCluster = "opening" | "singing" | "bridge" | "tennis" | "travel" | "home"
export type BoardKind = "photo" | "video" | "audio" | "note"
export type BoardTilt = "left" | "right" | "none"
export type BoardNudge = "up" | "down" | "none"
export type BoardAspect = "3/4" | "3/2" | "1/1" | "4/3"
export type BoardColumn = 1 | 2 | 3 | 4 | 5 | 6

export type BoardItem = {
  id: string
  cluster: BoardCluster
  kind: BoardKind
  lead: boolean
  caption: string
  alt: string
  aspect?: BoardAspect
  colStart: BoardColumn
  colSpan: BoardColumn
  tilt: BoardTilt
  nudge: BoardNudge
}

export const boardItems: BoardItem[] = [
  { id: "headshot", cluster: "opening", kind: "photo", lead: true, caption: "[Headshot caption]", alt: "[Headshot alt text]", aspect: "3/4", colStart: 1, colSpan: 3, tilt: "left", nudge: "none" },
  { id: "white-house", cluster: "singing", kind: "photo", lead: true, caption: "[White House caption]", alt: "[White House alt text]", aspect: "3/2", colStart: 4, colSpan: 3, tilt: "right", nudge: "down" },
  { id: "martunis", cluster: "singing", kind: "video", lead: false, caption: "[Martunis caption]", alt: "[Martunis alt text]", aspect: "3/4", colStart: 1, colSpan: 3, tilt: "right", nudge: "none" },
  { id: "fixate-stage", cluster: "singing", kind: "photo", lead: false, caption: "[Fixate on stage caption]", alt: "[Fixate on stage alt text]", aspect: "3/4", colStart: 5, colSpan: 2, tilt: "left", nudge: "down" },
  { id: "fixate-track", cluster: "singing", kind: "audio", lead: false, caption: "[Fixate track caption]", alt: "[Fixate track alt text]", colStart: 1, colSpan: 3, tilt: "none", nudge: "none" },
  { id: "concert-vests", cluster: "singing", kind: "photo", lead: false, caption: "[Concert vests caption]", alt: "[Concert vests alt text]", aspect: "3/2", colStart: 4, colSpan: 3, tilt: "right", nudge: "up" },
  { id: "camaraderie", cluster: "bridge", kind: "note", lead: false, caption: "[Camaraderie story]", alt: "", colStart: 2, colSpan: 4, tilt: "left", nudge: "none" },
  { id: "tennis-team", cluster: "tennis", kind: "photo", lead: true, caption: "[Tennis team caption]", alt: "[Tennis team alt text]", aspect: "3/2", colStart: 1, colSpan: 4, tilt: "left", nudge: "none" },
  { id: "tennis-kid", cluster: "tennis", kind: "photo", lead: false, caption: "[Tennis as a kid caption]", alt: "[Tennis as a kid alt text]", aspect: "1/1", colStart: 5, colSpan: 2, tilt: "right", nudge: "down" },
  { id: "tennis-action", cluster: "tennis", kind: "photo", lead: false, caption: "[Tennis action caption]", alt: "[Tennis action alt text]", aspect: "1/1", colStart: 3, colSpan: 3, tilt: "right", nudge: "none" },
  { id: "great-wall", cluster: "travel", kind: "photo", lead: true, caption: "[Great Wall caption]", alt: "[Great Wall alt text]", aspect: "3/4", colStart: 1, colSpan: 3, tilt: "right", nudge: "none" },
  { id: "japan-shrine", cluster: "travel", kind: "photo", lead: false, caption: "[Japan shrine caption]", alt: "[Japan shrine alt text]", aspect: "3/4", colStart: 4, colSpan: 2, tilt: "left", nudge: "down" },
  { id: "vietnam", cluster: "travel", kind: "photo", lead: false, caption: "[Vietnam caption]", alt: "[Vietnam alt text]", aspect: "3/4", colStart: 2, colSpan: 3, tilt: "left", nudge: "none" },
  { id: "sf-partner", cluster: "home", kind: "photo", lead: true, caption: "[San Francisco with partner caption]", alt: "[San Francisco with partner alt text]", aspect: "4/3", colStart: 1, colSpan: 4, tilt: "right", nudge: "none" },
  { id: "charlotte", cluster: "home", kind: "photo", lead: false, caption: "[Charlotte caption]", alt: "[Charlotte alt text]", aspect: "3/4", colStart: 5, colSpan: 2, tilt: "left", nudge: "down" },
]
