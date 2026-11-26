#!/usr/bin/env node
// Prints a resume page to its PDF.
//
//   npm run dev                    (in another terminal)
//   npm run resume:pdf             -> public/Brian-Vercauteren-Resume.pdf (the design resume)
//   npm run resume:pdf -- verkada  -> the `output` set in lib/resume/verkada.ts
//
// The page is /resume/<slug>, styled by the paper theme in app/globals.css,
// so the PDF follows the tokens. Run this again after a rebrand or a content
// change, then commit the PDF.
//
// Options:
//   --url <base>   Site to print from. Default http://localhost:3000
//   --css <file>   Extra stylesheet to inject first (e.g. local @font-face
//                  rules on a machine that can't reach Google Fonts)
//   --force        Write the PDF even if a brand font didn't load

import { mkdir, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { chromium } from "playwright-core"

const args = process.argv.slice(2)
const option = (name, fallback) => {
  const index = args.indexOf(name)
  return index === -1 ? fallback : args.splice(index, 2)[1]
}
const flag = (name) => {
  const index = args.indexOf(name)
  if (index !== -1) args.splice(index, 1)
  return index !== -1
}

const base = option("--url", "http://localhost:3000").replace(/\/$/, "")
const extraCss = option("--css")
const force = flag("--force")
const slug = args[0] ?? "design"
const url = `${base}/resume/${slug}`

const fail = (message) => {
  console.error(`\n${message}\n`)
  process.exit(1)
}

// Use the Chrome already on this machine. Fall back to Playwright's own
// Chromium if it has been installed (npx playwright install chromium).
const browser = await chromium
  .launch({ channel: "chrome" })
  .catch(() => chromium.launch())
  .catch(() => fail("No Chrome found. Install Google Chrome, or run: npx playwright install chromium"))

try {
  const page = await browser.newPage()
  await page.emulateMedia({ media: "print" })

  const response = await page.goto(url, { waitUntil: "networkidle" }).catch(() => null)
  if (!response) fail(`Can't reach ${base}. Start the site first: npm run dev`)

  const sheet = page.locator("[data-resume]")
  await sheet.waitFor({ timeout: 10_000 }).catch(() => fail(`No resume at ${url}. Is "${slug}" listed in lib/resume/index.ts?`))

  if (extraCss) await page.addStyleTag({ path: resolve(extraCss) })
  await page.evaluate(() => document.fonts.ready)

  // A PDF set in a fallback font looks almost right, which is the problem.
  // Check that the heading and body fonts are real loaded web fonts.
  const fallbacks = await page.evaluate(async () => {
    const loaded = (element) => {
      const style = getComputedStyle(element)
      const family = style.fontFamily.split(",")[0].trim()
      return document.fonts.check(`${style.fontWeight} 16px ${family}`) &&
        [...document.fonts].some((face) => face.status === "loaded" && face.family.replace(/["']/g, "") === family.replace(/["']/g, ""))
        ? null
        : family
    }
    await Promise.all([...document.fonts].map((face) => face.load().catch(() => null)))
    const sheet = document.querySelector("[data-resume]")
    return [loaded(sheet.querySelector("h1")), loaded(sheet)].filter(Boolean)
  })
  if (fallbacks.length > 0) {
    const message = `These fonts didn't load, so the PDF would use a fallback: ${fallbacks.join(", ")}`
    if (!force) fail(`${message}\nCheck your connection, or pass --force to write it anyway.`)
    console.warn(message)
  }

  const output = resolve(await sheet.getAttribute("data-resume-output"))
  const pdf = await page.pdf({
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  })
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, pdf)

  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) ?? []).length
  console.log(`${output}\n${pages} page${pages === 1 ? "" : "s"}, ${Math.round(pdf.length / 1024)} KB`)
} finally {
  await browser.close()
}
