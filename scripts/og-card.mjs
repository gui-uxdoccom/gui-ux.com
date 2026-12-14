// Renders a page's sharing card: src/pages/<slug>/og-card.html -> public/og-<slug>.png
// Run in Docker: docker compose run --rm app node scripts/og-card.mjs <slug>
import puppeteer from 'puppeteer'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const slug = process.argv[2]
if (!slug) throw new Error('usage: node scripts/og-card.mjs <slug>')
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] })
const page = await browser.newPage()
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
await page.goto(`file://${root}/src/pages/${slug}/og-card.html`, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: `${root}/public/og-${slug}.png` })
await browser.close()
console.log(`public/og-${slug}.png written`)
