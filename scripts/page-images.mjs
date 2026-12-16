// Makes the WebP pictures a page serves from its prepared originals, in two widths:
//   src/pages/<slug>/images/originals/*.{jpg,png} -> src/pages/<slug>/images/<name>-{800,full}.webp
// Run in Docker: docker compose run --rm app node scripts/page-images.mjs <slug>
import puppeteer from 'puppeteer'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { extname, join, parse } from 'node:path'

const slug = process.argv[2]
if (!slug) throw new Error('usage: node scripts/page-images.mjs <slug>')
const out = join('src/pages', slug, 'images')
const from = join(out, 'originals')

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
const page = await browser.newPage()
const widthOf = (src) =>
  page.evaluate(async (src) => {
    const img = new Image()
    img.src = src
    await img.decode()
    return img.naturalWidth
  }, src)
for (const file of (await readdir(from)).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const png = extname(file).toLowerCase() === '.png'
  const data = `data:image/${png ? 'png' : 'jpeg'};base64,${(await readFile(join(from, file))).toString('base64')}`
  // narrow originals need no second file
  for (const [name, max] of [['800', 800], ['full', Infinity]]) {
    if (max !== Infinity && (await widthOf(data)) <= max) continue
    // screenshots hold small text, so they are compressed less than photos
    const made = await page.evaluate(
      async (src, max, quality) => {
        const img = new Image()
        img.src = src
        await img.decode()
        const width = Math.min(img.naturalWidth, max)
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = Math.round((img.naturalHeight * width) / img.naturalWidth)
        const ctx = canvas.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        return canvas.toDataURL('image/webp', quality).split(',')[1]
      },
      data,
      max,
      png ? 0.9 : 0.8,
    )
    const bytes = Buffer.from(made, 'base64')
    await writeFile(join(out, `${parse(file).name}-${name}.webp`), bytes)
    console.log(`${parse(file).name}-${name}.webp ${Math.round(bytes.length / 1024)} KB`)
  }
}
await browser.close()
