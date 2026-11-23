#!/usr/bin/env node
// Renders the social share (Open Graph) image for brianv.me.
//
//   npm run og:image   -> public/og-image.png (1200 x 630)
//
// lib/metadata.ts adds it to every page's <head>. Colors and
// font weights come from design-tokens/*.json, so the card follows the tokens.
// Run this again after a rebrand or a headline change, commit the PNG, and
// bump the ?v= in lib/metadata.ts so link previews fetch the new image.
//
// Options:
//   --css <file>   Extra stylesheet with local @font-face rules, for a
//                  machine that can't reach Google Fonts
//   --force        Write the PNG even if a brand font didn't load

import { readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { chromium } from "playwright-core"

const args = process.argv.slice(2)
const option = (name) => {
  const index = args.indexOf(name)
  return index === -1 ? undefined : args.splice(index, 2)[1]
}
const force = args.includes("--force")
const extraCss = option("--css")

const root = resolve(import.meta.dirname, "..")
const output = resolve(root, "public/og-image.png")

const fail = (message) => {
  console.error(`\n${message}\n`)
  process.exit(1)
}

// Resolve semantic tokens like {color.sage.50} against the primitives.
const primitives = JSON.parse(await readFile(resolve(root, "design-tokens/primitives.json"), "utf8"))
const semantic = JSON.parse(await readFile(resolve(root, "design-tokens/semantic.json"), "utf8"))
const lookup = (path) => path.split(".").reduce((node, key) => node?.[key], primitives)?.$value
const token = (value) => value.replace(/^\{(.+)\}$/, (_, path) => lookup(path))
const color = (name) => token(semantic.color[name].$value)
const weight = (name) => primitives.fontWeight[name].$value

const headline = "Clear design for products that aren’t always simple."

const html = `<!doctype html>
<html><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito:wght@400..900&family=Instrument+Sans:wght@400..700&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 80px 96px;
    background: ${color("background")};
    color: ${color("foreground")};
    font-family: "Instrument Sans", "Instrument Sans Variable", sans-serif;
  }
  .eyebrow {
    font-size: 30px; font-weight: ${weight("semibold")};
    letter-spacing: 0.14em; text-transform: uppercase;
    color: ${color("muted-foreground")};
  }
  h1 {
    font-family: "Gabarito", "Gabarito Variable", sans-serif;
    font-weight: ${weight("bold")};
    font-size: 88px; line-height: 1.04; letter-spacing: -0.01em;
    max-width: 960px; text-wrap: balance;
  }
  .url { font-size: 32px; font-weight: ${weight("semibold")}; color: ${color("primary")}; }
</style></head>
<body>
  <div class="eyebrow">Brian Vercauteren</div>
  <h1>${headline}</h1>
  <div class="url">brianv.me</div>
</body></html>`

const browser = await chromium
  .launch({ channel: "chrome" })
  .catch(() => chromium.launch())
  .catch(() => fail("No Chrome found. Install Google Chrome, or run: npx playwright install chromium"))

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.setContent(html, { waitUntil: "networkidle" }).catch(() => null)
  if (extraCss) await page.addStyleTag({ path: resolve(extraCss) })
  await page.evaluate(async () => {
    await Promise.all([...document.fonts].map((face) => face.load().catch(() => null)))
    await document.fonts.ready
  })

  // A card set in a fallback font looks almost right, which is the problem.
  const missing = await page.evaluate(() =>
    [
      ["Gabarito", "Gabarito Variable"],
      ["Instrument Sans", "Instrument Sans Variable"],
    ]
      .filter((names) => !names.some((name) => document.fonts.check(`16px "${name}"`) &&
        [...document.fonts].some((face) => face.status === "loaded" && face.family.replace(/["']/g, "") === name)))
      .map((names) => names[0]),
  )
  if (missing.length > 0) {
    const message = `These fonts didn't load, so the image would use a fallback: ${missing.join(", ")}`
    if (!force) fail(`${message}\nCheck your connection, or pass --force to write it anyway.`)
    console.warn(message)
  }

  await writeFile(output, await page.screenshot({ type: "png" }))
  console.log(output)
} finally {
  await browser.close()
}
