/**
 * Nuotraukų paruošimas: src/data/photos.json → public/images/<raktas>-<plotis>.{avif,webp}
 * Originalai parsiunčiami iš Unsplash į .qa/orig (į repozitoriją nekeliami).
 *   node scripts/images.mjs            tik trūkstami failai
 *   node scripts/images.mjs raktas …   perdaryti nurodytas nuotraukas
 * Savo nuotrauką įkelkite kaip .qa/orig/<raktas>.jpg ir paleiskite scenarijų su jos raktu.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const FILE = 'src/data/photos.json'
const photos = JSON.parse(readFileSync(FILE, 'utf8'))
const only = process.argv.slice(2)
mkdirSync('.qa/orig', { recursive: true })
mkdirSync('public/images', { recursive: true })

for (const [key, p] of Object.entries(photos)) {
  if (only.length ? !only.includes(key) : existsSync(`public/images/${key}-480.avif`)) continue
  const src = `.qa/orig/${key}.jpg`
  if (!existsSync(src)) {
    const r = await fetch(`https://images.unsplash.com/photo-${p.unsplash}?w=2400&q=88&fm=jpg`)
    if (!r.ok) throw new Error(`${key}: ${r.status}`)
    writeFileSync(src, Buffer.from(await r.arrayBuffer()))
  }
  let img = sharp(src).rotate()
  const m = await sharp(src).metadata()
  if (p.crop) {
    // crop: [kairė, viršus, plotis, aukštis] dalimis nuo 0 iki 1
    const [l, t, w, h] = p.crop
    img = img.extract({ left: Math.round(l * m.width), top: Math.round(t * m.height), width: Math.round(w * m.width), height: Math.round(h * m.height) })
  }
  if (p.tone) img = img.modulate(p.tone) // pvz., { "saturation": 0.88 }
  const base = await img.jpeg({ quality: 95 }).toBuffer({ resolveWithObject: true })
  const widths = [480, 800, 1200, 1600, ...(p.xl ? [2200] : [])].filter((w) => w <= base.info.width)
  for (const w of widths) {
    const r = sharp(base.data).resize({ width: w })
    await Promise.all([
      r.clone().avif({ quality: 50, effort: 3 }).toFile(`public/images/${key}-${w}.avif`),
      r.clone().webp({ quality: 70 }).toFile(`public/images/${key}-${w}.webp`),
    ])
  }
  const tiny = await sharp(base.data).resize(16).webp({ quality: 30 }).toBuffer()
  p.blur = 'data:image/webp;base64,' + tiny.toString('base64')
  Object.assign(p, { w: base.info.width, h: base.info.height, widths })
  console.log(key, base.info.width + 'x' + base.info.height)
}
writeFileSync(FILE, JSON.stringify(photos, null, 2) + '\n')
