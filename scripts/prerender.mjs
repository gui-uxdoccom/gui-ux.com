/**
 * Post-build prerender: renders the built SPA in headless Chrome and bakes
 * the resulting markup into dist/index.html, and into dist/<slug>/index.html
 * for every standalone page listed in pages.json.
 *
 * Why: crawlers, LLM agents and link unfurlers don't run JavaScript. Without
 * this step the site serves them an empty <div id="root">. With it, they get
 * the full page content, and human visitors get a first paint before the
 * bundle boots.
 *
 * Run with: npm run build:seo   (or: npm run build && npm run prerender)
 */
import { createServer } from 'node:http'
import { readFile, writeFile } from 'node:fs/promises'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import puppeteer from 'puppeteer'

const DIST = resolve('dist')
const PORT = 4517

// '' is the homepage; the rest are the standalone pages
const SLUGS = ['', ...JSON.parse(readFileSync(resolve('pages.json'), 'utf8'))]

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
}

function serve() {
  const server = createServer(async (req, res) => {
    let path = join(DIST, decodeURIComponent(req.url.split('?')[0]))
    // folder URLs (/ and /<slug>/) serve their index.html, as the host does
    if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html')
    if (!existsSync(path)) {
      res.writeHead(404).end('not found')
      return
    }
    res.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' })
    res.end(await readFile(path))
  })
  return new Promise((r) => server.listen(PORT, () => r(server)))
}

const server = await serve()
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })

try {
  for (const slug of SLUGS) {
    const route = slug ? `/${slug}/` : '/'
    const indexPath = join(DIST, slug, 'index.html')
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 900 })
    // standalone pages bake their still version: final numbers, nothing held
    // or mid-animation. A page that checks __PRERENDER__ writes server HTML, which
    // React then keeps in the visitor's browser. The homepage keeps its own behaviour.
    if (slug) {
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
      await page.evaluateOnNewDocument(() => {
        window.__PRERENDER__ = true
      })
    }

    // external services (fonts, tag manager) are irrelevant to the content
    // snapshot and can hang headless runs; cut them off deterministically
    await page.setRequestInterception(true)
    page.on('request', (req) => {
      const url = req.url()
      if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com') || url.includes('googletagmanager.com')) {
        req.abort()
      } else {
        req.continue()
      }
    })

    await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await page.waitForSelector('#root section, #root main', { timeout: 30000 })

    // let the entrance animations settle, then walk the page so every
    // scroll-triggered reveal fires (they stay visible once shown)
    await new Promise((r) => setTimeout(r, slug ? 1000 : 3500))
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.6
      for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 250))
      }
      window.scrollTo(0, 0)
    })
    await new Promise((r) => setTimeout(r, 1200))

    const content = await page.evaluate(() => document.getElementById('root')?.innerHTML ?? '')
    // the homepage is long; a standalone page can be a short letter
    const minimum = slug ? 1500 : 5000
    if (content.length < minimum) {
      throw new Error(`prerender of ${route} captured suspiciously little content (${content.length} chars), aborting`)
    }

    const html = await readFile(indexPath, 'utf8')
    if (!html.includes('<div id="root"></div>')) {
      throw new Error(`${indexPath} has no empty #root to fill — was it already prerendered?`)
    }
    // function replacement: page markup may contain "$&" and friends
    await writeFile(indexPath, html.replace('<div id="root"></div>', () => `<div id="root">${content}</div>`))
    console.log(`✓ prerendered ${(content.length / 1024).toFixed(0)} KB of markup into ${indexPath}`)
    await page.close()
  }
} finally {
  await browser.close()
  server.close()
}
