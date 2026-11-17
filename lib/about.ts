export type BoardCluster = "opening" | "singing" | "bridge" | "tennis" | "travel" | "home"
export type BoardKind = "photo" | "video" | "audio" | "note"
export type BoardAspect = "3/4" | "3/2" | "1/1" | "4/3" | "9/16" | "2/1"
export type BoardColumn = 1 | 2 | 3 | 4 | 5 | 6

/**
 * One item pinned to the About board.
 *
 * From sm up the board is a six-column grid. colStart and colSpan place the
 * item in a row; rowSpan: 2 lets a tall item sit beside two stacked ones.
 * Below sm the board has two columns, and mobileSpan says how many the item
 * takes. Items appear in this order on every screen.
 */
export type BoardItem = {
  id: string
  cluster: BoardCluster
  kind: BoardKind
  // Lead items carry a cluster's full caption; the others get a short label.
  lead: boolean
  caption: string
  alt: string
  // Shape of the placeholder box for an item that has no file yet.
  aspect?: BoardAspect
  // Set all three once the file is in public/about/. Without them the item renders a placeholder.
  src?: string
  width?: number
  height?: number
  // Video items only: the still shown before the video plays.
  poster?: string
  // Video items only: a short name for the play button, e.g. "Play video: Brian singing at Martuni's".
  label?: string
  // Audio items only: the address of an embedded player.
  embedUrl?: string
  // Audio items only: the player's name for screen readers.
  embedTitle?: string
  // Photo items only: show the photo as an instant-camera print, with the caption on its bottom margin.
  polaroid?: boolean
  // From sm up, show the photo cropped to this shape instead of its own.
  crop?: BoardAspect
  colStart: BoardColumn
  colSpan: BoardColumn
  rowSpan?: 2
  mobileSpan: 1 | 2
}

export const boardItems: BoardItem[] = [
  {
    id: "headshot",
    cluster: "opening",
    kind: "photo",
    lead: true,
    caption: "Ho Chi Minh City, 2026.",
    alt: "Brian smiling in a blue patterned shirt, with trees and a city skyline behind him.",
    src: "/about/about-headshot.jpg",
    width: 1200,
    height: 1600,
    colStart: 1,
    colSpan: 3,
    rowSpan: 2,
    mobileSpan: 2,
  },
  {
    id: "white-house",
    cluster: "singing",
    kind: "photo",
    lead: true,
    caption:
      "Singing in a group has taken me to some amazing places. This one's the White House, December 2015.",
    alt: "An a cappella group in navy blazers and khakis posing in two rows for a formal photo, with decorated Christmas trees behind them.",
    src: "/about/about-white-house.jpg",
    width: 1600,
    height: 1067,
    colStart: 4,
    colSpan: 3,
    mobileSpan: 2,
  },
  {
    id: "concert-vests",
    cluster: "singing",
    kind: "photo",
    lead: false,
    caption: "Spring Concert, 2016.",
    alt: "Brian singing lead into a microphone, surrounded by group members in vests covered with buttons.",
    src: "/about/about-concert-vests.jpg",
    width: 1600,
    height: 1059,
    colStart: 4,
    colSpan: 3,
    mobileSpan: 2,
  },
  {
    id: "martunis",
    cluster: "singing",
    kind: "video",
    lead: false,
    caption:
      "Martuni's, San Francisco, 2023. Singing “Waving Through a Window” from Dear Evan Hansen.",
    alt: "Brian singing into a microphone at a piano bar, eyes closed, holding his phone in one hand.",
    aspect: "9/16",
    src: "/about/about-martunis.mp4",
    poster: "/about/about-martunis-poster.jpg",
    label: "Brian singing at Martuni's",
    width: 720,
    height: 1280,
    colStart: 1,
    colSpan: 3,
    rowSpan: 2,
    mobileSpan: 1,
  },
  {
    id: "fixate-track",
    cluster: "singing",
    kind: "audio",
    lead: false,
    caption: "“Cold Water,” with the Clef Hangers, from Fixate, 2017.",
    alt: "",
    embedUrl: "https://open.spotify.com/embed/track/5yFIXCpesEa6ZNDnzsNX8b",
    embedTitle: "Spotify player: Cold Water by The Clef Hangers",
    colStart: 4,
    colSpan: 3,
    mobileSpan: 2,
  },
  {
    id: "fixate-stage",
    cluster: "singing",
    kind: "photo",
    lead: false,
    caption: "On stage with the Clef Hangers at UNC's Memorial Hall, 2017.",
    alt: "Brian on stage raising a microphone in the air, in front of a blue screen that reads Fixate, The Clef Hangers.",
    src: "/about/about-fixate-stage.jpg",
    width: 640,
    height: 827,
    colStart: 4,
    colSpan: 3,
    mobileSpan: 1,
  },
  {
    id: "camaraderie",
    cluster: "bridge",
    kind: "note",
    lead: false,
    caption:
      "A cappella and tennis taught me the same thing: a group gets good when people trust each other enough to try even if they might miss. I bring that to design teams. People share rough ideas sooner when nobody's worried about looking dumb, and the work is better for it.",
    alt: "",
    colStart: 2,
    colSpan: 4,
    mobileSpan: 2,
  },
  {
    id: "tennis-team",
    cluster: "tennis",
    kind: "photo",
    lead: true,
    caption:
      "With my team in Cal Cup, the gay tennis league I play in. The trophy is for beating our rivals, Los Angeles.",
    alt: "A large tennis team in black shirts gathered on a court around a trophy.",
    src: "/about/about-tennis-team.jpg",
    width: 1600,
    height: 1050,
    colStart: 1,
    colSpan: 6,
    mobileSpan: 2,
  },
  {
    id: "tennis-kid",
    cluster: "tennis",
    kind: "photo",
    lead: false,
    caption: "Working on the forehand since 1999. I was four.",
    alt: "A small child in a yellow shirt swinging a racket on a clay tennis court.",
    src: "/about/about-tennis-kid.jpg",
    width: 1600,
    height: 1600,
    polaroid: true,
    colStart: 1,
    colSpan: 3,
    mobileSpan: 1,
  },
  {
    id: "tennis-action",
    cluster: "tennis",
    kind: "photo",
    lead: false,
    caption: "Goldman Tennis Center, San Francisco, 2023.",
    alt: "Brian mid-swing on a tennis court, seen from behind with both feet off the ground.",
    src: "/about/about-tennis-action.jpg",
    width: 1600,
    height: 1600,
    colStart: 4,
    colSpan: 3,
    mobileSpan: 1,
  },
  {
    id: "vietnam",
    cluster: "travel",
    kind: "photo",
    lead: true,
    caption:
      "Huế, Vietnam, 2026. My great aunt keeps a shrine to our ancestors at her home, and she invited my brother and me to pay our respects.",
    alt: "Brian, his brother and their great aunt praying with hands pressed together in a tiled room at her home in Huế.",
    src: "/about/about-vietnam-ancestors.jpg",
    width: 1200,
    height: 1600,
    colStart: 1,
    colSpan: 4,
    rowSpan: 2,
    mobileSpan: 2,
  },
  {
    id: "great-wall",
    cluster: "travel",
    kind: "photo",
    lead: false,
    caption: "The Great Wall, September 2026.",
    alt: "Brian on the Great Wall of China with both arms flung wide, the wall climbing a green ridge behind him.",
    src: "/about/about-great-wall.jpg",
    width: 1200,
    height: 1600,
    colStart: 5,
    colSpan: 2,
    mobileSpan: 1,
  },
  {
    id: "japan-shrine",
    cluster: "travel",
    kind: "photo",
    lead: false,
    caption: "Fushimi Inari Shrine, Japan, 2023.",
    alt: "Brian smiling among the rows of orange torii gates at Fushimi Inari Shrine.",
    src: "/about/about-japan-shrine.jpg",
    width: 1200,
    height: 1600,
    colStart: 5,
    colSpan: 2,
    mobileSpan: 1,
  },
  {
    id: "sf-partner",
    cluster: "home",
    kind: "photo",
    lead: true,
    caption: "At home in San Francisco with my partner, 2025.",
    alt: "Brian and his partner in sunglasses taking a selfie on a rocky beach, with the Golden Gate Bridge behind them.",
    src: "/about/about-sf-partner.jpg",
    width: 1600,
    height: 1200,
    colStart: 1,
    colSpan: 4,
    mobileSpan: 2,
  },
  {
    id: "tree-planting",
    cluster: "home",
    kind: "photo",
    lead: false,
    caption: "Planting trees around San Francisco with Friends of the Urban Forest.",
    alt: "A newly planted young tree staked on a San Francisco sidewalk, with a volunteer and a ladder beside it.",
    src: "/about/about-tree-planting.jpg",
    width: 1200,
    height: 1600,
    colStart: 5,
    colSpan: 2,
    mobileSpan: 1,
  },
  {
    id: "charlotte",
    cluster: "home",
    kind: "photo",
    lead: false,
    caption: "Charlotte, where I'm from. Land of the pines.",
    alt: "The Charlotte skyline in the distance, rising above a wide expanse of green treetops.",
    src: "/about/about-charlotte.jpg",
    width: 1200,
    height: 1600,
    crop: "2/1",
    colStart: 1,
    colSpan: 6,
    mobileSpan: 1,
  },
]
