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
