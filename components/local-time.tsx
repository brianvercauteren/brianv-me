"use client"

import { useSyncExternalStore } from "react"

const MINUTE_MS = 60_000

/** Re-renders on each minute boundary, and when the tab becomes visible again. */
function subscribeToMinute(onChange: () => void) {
  let interval: ReturnType<typeof setInterval> | undefined
  const timeout = setTimeout(() => {
    onChange()
    interval = setInterval(onChange, MINUTE_MS)
  }, MINUTE_MS - (Date.now() % MINUTE_MS))
  document.addEventListener("visibilitychange", onChange)
  return () => {
    clearTimeout(timeout)
    clearInterval(interval)
    document.removeEventListener("visibilitychange", onChange)
  }
}

/** The current minute as a number, so the snapshot is stable within a minute. */
function getMinute() {
  return Math.floor(Date.now() / MINUTE_MS)
}

/** Never read the clock on the server: the page is prerendered and cached. */
function getServerMinute() {
  return null
}

/**
 * The current time in a fixed time zone, rendered only in the browser.
 * Invisible sizers reserve the widest value, so nothing shifts when the time
 * appears after hydration or when it changes.
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const minute = useSyncExternalStore(subscribeToMinute, getMinute, getServerMinute)

  let time: { label: string; dateTime: string } | null = null
  if (minute !== null) {
    const date = new Date(minute * MINUTE_MS)
    time = {
      label: new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(date),
      dateTime: new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(date),
    }
  }

  return (
    <span className="inline-grid whitespace-nowrap tabular-nums *:col-start-1 *:row-start-1">
      <span aria-hidden="true" className="invisible">00:00 AM</span>
      <span aria-hidden="true" className="invisible">00:00 PM</span>
      {time && <time dateTime={time.dateTime}>{time.label}</time>}
    </span>
  )
}
