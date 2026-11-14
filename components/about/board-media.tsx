"use client"

import * as React from "react"

/** Calls onLeave each time the element scrolls fully out of view. */
function useLeftView(ref: React.RefObject<Element | null>, onLeave: () => void) {
  const onLeaveRef = React.useRef(onLeave)
  React.useEffect(() => {
    onLeaveRef.current = onLeave
  })

  React.useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) onLeaveRef.current()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
}

type BoardVideoProps = {
  src: string
  poster: string
  width: number
  height: number
  label: string
}

/**
 * A video that plays in place with the browser's own controls. Nothing plays
 * until the visitor presses play, and it pauses when it scrolls out of view.
 */
export function BoardVideo({ src, poster, width, height, label }: BoardVideoProps) {
  const ref = React.useRef<HTMLVideoElement>(null)
  useLeftView(ref, () => ref.current?.pause())

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      controls
      playsInline
      preload="none"
      aria-label={label}
      className="block h-auto w-full"
    />
  )
}

// The parts of Spotify's iFrame API this page uses.
// https://developer.spotify.com/documentation/embeds/references/iframe-api
type SpotifyController = { pause: () => void; destroy: () => void }
type SpotifyIframeApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width: string | number; height: string | number },
    callback: (controller: SpotifyController) => void,
  ) => void
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void
  }
}

const SPOTIFY_API_SRC = "https://open.spotify.com/embed/iframe-api/v1"
const SPOTIFY_API_TIMEOUT_MS = 8000
const PLAYER_HEIGHT = 152

let spotifyApi: Promise<SpotifyIframeApi> | null = null

// Loads Spotify's script once for the page. Rejects if it fails or takes too long.
function loadSpotifyApi() {
  if (spotifyApi) return spotifyApi
  spotifyApi = new Promise<SpotifyIframeApi>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("Spotify took too long")), SPOTIFY_API_TIMEOUT_MS)
    window.onSpotifyIframeApiReady = (api) => {
      window.clearTimeout(timer)
      resolve(api)
    }
    const script = document.createElement("script")
    script.src = SPOTIFY_API_SRC
    script.async = true
    script.onerror = () => {
      window.clearTimeout(timer)
      reject(new Error("Spotify's script did not load"))
    }
    document.body.appendChild(script)
  })
  // A failed load can be tried again by the next player.
  spotifyApi.catch(() => {
    spotifyApi = null
  })
  return spotifyApi
}

// "https://open.spotify.com/embed/track/abc" -> "spotify:track:abc"
function spotifyUri(embedUrl: string) {
  const match = embedUrl.match(/\/embed\/(track|album|playlist|episode|show)\/([A-Za-z0-9]+)/)
  return match ? `spotify:${match[1]}:${match[2]}` : null
}

type SpotifyPlayerProps = {
  embedUrl: string
  title: string
}

/**
 * A Spotify player that pauses when it scrolls out of view.
 *
 * It uses Spotify's iFrame API, which is the only way to pause the player from
 * the page. The script loads when the player nears the screen. If the script
 * cannot load, the plain embed is shown instead: it still plays, but it cannot
 * be paused from here.
 */
export function SpotifyPlayer({ embedUrl, title }: SpotifyPlayerProps) {
  const frameRef = React.useRef<HTMLDivElement>(null)
  const controllerRef = React.useRef<SpotifyController | null>(null)
  const uri = spotifyUri(embedUrl)
  // An address the iFrame API cannot use goes straight to the plain embed.
  const [mode, setMode] = React.useState<"waiting" | "api" | "plain">(uri ? "waiting" : "plain")

  useLeftView(frameRef, () => controllerRef.current?.pause())

  React.useEffect(() => {
    const frame = frameRef.current
    if (!frame || !uri) return

    let cancelled = false
    let started = false

    const start = () => {
      if (started) return
      started = true
      loadSpotifyApi()
        .then((api) => {
          if (cancelled) return
          // Spotify replaces this element with its iframe.
          const mount = document.createElement("div")
          frame.replaceChildren(mount)
          api.createController(mount, { uri, width: "100%", height: PLAYER_HEIGHT }, (controller) => {
            if (cancelled) {
              controller.destroy()
              return
            }
            controllerRef.current = controller
            frame.querySelector("iframe")?.setAttribute("title", title)
            setMode("api")
          })
        })
        .catch(() => {
          if (!cancelled) setMode("plain")
        })
    }

    // Start loading shortly before the player scrolls into view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          start()
        }
      },
      { rootMargin: "400px" },
    )
    observer.observe(frame)

    return () => {
      cancelled = true
      observer.disconnect()
      controllerRef.current?.destroy()
      controllerRef.current = null
    }
  }, [uri, title])

  return (
    <div ref={frameRef} className="h-38 overflow-hidden rounded-(--radius-inner)">
      {mode === "plain" ? (
        <iframe
          src={embedUrl}
          title={title}
          height={PLAYER_HEIGHT}
          loading="lazy"
          allow="encrypted-media; clipboard-write; fullscreen; picture-in-picture"
          className="w-full border-0"
        />
      ) : null}
    </div>
  )
}
