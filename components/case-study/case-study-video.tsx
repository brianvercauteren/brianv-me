"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { MediaFrame } from "@/components/case-study/case-study-media"
import { Lightbox, LightboxContent, LightboxTrigger, LightboxVideo } from "@/components/lightbox"
import type { CaseStudyMedia } from "@/lib/case-studies/types"
import { useReducedMotion } from "@/lib/use-reduced-motion"

type CaseStudyVideoProps = {
  label: string
  src?: string
  poster?: string
  width?: number
  height?: number
  stills?: CaseStudyMedia[]
  sizes?: string
}

const SIZES = "(min-width: 1100px) 70vw, 100vw"

export function CaseStudyVideo({ label, src, poster, width, height, stills, sizes = SIZES }: CaseStudyVideoProps) {
  const reducedMotion = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const pausedByReaderRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [startAt, setStartAt] = useState(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!pausedByReaderRef.current) video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { rootMargin: "200px 0px" },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reducedMotion, src])

  if (!src) {
    return <div className="bv-well aspect-16/10" aria-hidden="true" />
  }

  if (reducedMotion) {
    if (stills && stills.length > 0) {
      return (
        <div className="flex flex-col gap-4">
          {stills.map((still, index) => (
            <MediaFrame key={index} media={still} sizes={sizes} />
          ))}
        </div>
      )
    }

    return <MediaFrame media={{ src: poster, alt: label, width, height }} sizes={sizes} />
  }

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      pausedByReaderRef.current = false
      video.play().catch(() => {})
    } else {
      pausedByReaderRef.current = true
      video.pause()
    }
  }

  // Opening the lightbox pauses the loop on the page and carries on from the
  // same frame in the lightbox. Closing it resumes the loop, unless the reader
  // had paused it.
  function handleOpenChange(open: boolean) {
    const video = videoRef.current
    if (!video) return
    if (open) {
      setStartAt(video.currentTime)
      video.pause()
    } else if (!pausedByReaderRef.current) {
      video.play().catch(() => {})
    }
  }

  return (
    <Lightbox onOpenChange={handleOpenChange}>
      <div className="bv-well relative overflow-hidden transition-[translate,box-shadow] duration-(--duration-180) ease-(--easing-standard) has-[[data-lightbox-trigger]:focus-visible]:outline-3 has-[[data-lightbox-trigger]:focus-visible]:outline-offset-3 has-[[data-lightbox-trigger]:focus-visible]:outline-solid has-[[data-lightbox-trigger]:focus-visible]:outline-ring [@media(hover:hover)]:hover:translate-y-(--lift-distance) [@media(hover:hover)]:hover:shadow-raised">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          width={width}
          height={height}
          aria-label={label}
          className="h-auto w-full"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={src} type="video/mp4" />
        </video>
        {width && height ? (
          <LightboxTrigger
            data-lightbox-trigger
            aria-label={`View larger video: ${label}`}
            className="absolute inset-0 cursor-zoom-in outline-none"
          />
        ) : null}
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause video" : "Play video"}
          className="absolute right-3 bottom-3 inline-flex size-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground shadow-rest backdrop-blur-md transition-colors hover:bg-muted"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
      </div>
      {width && height ? (
        <LightboxContent title={label}>
          <LightboxVideo src={src} poster={poster} width={width} height={height} label={label} muted loop startAt={startAt} />
        </LightboxContent>
      ) : null}
    </Lightbox>
  )
}
