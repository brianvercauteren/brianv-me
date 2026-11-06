const ACTIVATION_LINE = 0.4

export function getCurrentSectionId(ids: string[]): string | null {
  const line = window.innerHeight * ACTIVATION_LINE
  let current: string | null = null
  for (const id of ids) {
    const section = document.getElementById(id)
    if (section && section.getBoundingClientRect().top <= line) {
      current = id
    }
  }
  return current
}
