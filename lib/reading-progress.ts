// 0 while the first section's top is at or below startLine, 1 once the last section's bottom reaches
// endLine, clamped to 0–1 in between.
export function getReadingProgress(ids: string[], startLine: number, endLine: number): number {
  const firstId = ids[0]
  const lastId = ids[ids.length - 1]
  const first = firstId ? document.getElementById(firstId) : null
  const last = lastId ? document.getElementById(lastId) : null
  if (!first || !last) return 0

  const scrolled = startLine - first.getBoundingClientRect().top
  const total = scrolled + last.getBoundingClientRect().bottom - endLine
  return total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : scrolled > 0 ? 1 : 0
}

const JUMP_THRESHOLD = 0.05
const lastProgress = new WeakMap<HTMLElement, number>()

// Writes progress to a bar's transform. A change of more than JUMP_THRESHOLD in one update (a section
// link, Back to top, Home/End) sets data-jump so the bar animates; ordinary scrolling clears it so the
// bar follows directly. The first write per bar snaps, since there's no previous value to jump from.
export function writeReadingProgress(bar: HTMLElement, progress: number) {
  const previous = lastProgress.get(bar)
  if (previous !== undefined && Math.abs(progress - previous) > JUMP_THRESHOLD) {
    bar.setAttribute("data-jump", "")
  } else {
    bar.removeAttribute("data-jump")
  }
  lastProgress.set(bar, progress)
  bar.style.transform = `scaleX(${progress})`
}
