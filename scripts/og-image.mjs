#!/usr/bin/env node
// Renders the social share (Open Graph) image for brianv.me.
//
//   npm run og:image   -> public/og-image.png (1200 x 630)
//
// lib/metadata.ts adds it to every page's <head>. Colors and
// font weights come from design-tokens/*.json, so the card follows the tokens.
// Run this again after a rebrand or a headline change, then commit the PNG.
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
// Real work, not mockups: the WSJ quote page on mobile and desktop. The case
// study card image is cropped to bleed off the right and bottom edges.
const screens = resolve(root, "public/work/wsj-quote-pages/cs1-card-thumb.png")

const fail = (message) => {
  console.error(`\n${message}\n`)
  process.exit(1)
}

// Resolve semantic tokens like {color.warm.50} against the primitives.
const primitives = JSON.parse(await readFile(resolve(root, "design-tokens/primitives.json"), "utf8"))
const semantic = JSON.parse(await readFile(resolve(root, "design-tokens/semantic.json"), "utf8"))
const lookup = (path) => path.split(".").reduce((node, key) => node?.[key], primitives)?.$value
const token = (value) => value.replace(/^\{(.+)\}$/, (_, path) => lookup(path))
const color = (name) => token(semantic.color[name].$value)
const weight = (name) => primitives.fontWeight[name].$value

const headline = "Clear design for products that can’t be simple."
const subline = "Product designer for The Wall Street Journal, MarketWatch, Barron’s and Investor’s Business Daily"

const html = `<!doctype html>
<html><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,100..900,0..100,0..1&family=Instrument+Sans:wght@400..700&display=block">
<style>
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative;
    background: ${color("background")};
    color: ${color("foreground")};
    font-family: "Instrument Sans", "Instrument Sans Variable", sans-serif;
  }
  .text {
    position: absolute; left: 64px; top: 0; bottom: 0; width: 430px;
    display: flex; flex-direction: column; justify-content: center; gap: 28px;
  }
  .eyebrow {
    font-size: 20px; font-weight: ${weight("semibold")};
    letter-spacing: 0.14em; text-transform: uppercase;
    color: ${color("muted-foreground")};
  }
  h1 {
    font-family: "Fraunces", "Fraunces Variable", serif;
    font-variation-settings: "SOFT" 100, "WONK" 1;
    font-weight: ${weight("medium")};
    font-size: 56px; line-height: 1.05; letter-spacing: -0.01em;
    text-wrap: balance;
  }
  p { font-size: 21px; line-height: 1.4; color: ${color("foreground-soft")}; text-wrap: pretty; }
  .url { font-size: 20px; font-weight: ${weight("semibold")}; color: ${color("primary")}; }
  img { position: absolute; right: 0; bottom: 0; height: 540px; width: auto; }
</style></head>
<body>
  <div class="text">
    <div class="eyebrow">Brian Vercauteren</div>
    <h1>${headline}</h1>
    <p>${subline}</p>
    <div class="url">brianv.me</div>
  </div>
  <img src="data:image/png;base64,${(await readFile(screens)).toString("base64")}" alt="">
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
      ["Fraunces", "Fraunces Variable"],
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
