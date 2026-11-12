"use client"

import { useCallback, useEffect, useRef, useState } from "react"

const COPIED_DURATION_MS = 2000

/**
 * Copies text and flags `copied` for a moment. If the clipboard write fails
 * (no permission, insecure context), nothing changes.
 */
export function useCopyToClipboard(resetAfterMs = COPIED_DURATION_MS) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        return
      }
      setCopied(true)
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), resetAfterMs)
    },
    [resetAfterMs]
  )

  return { copied, copy }
}
