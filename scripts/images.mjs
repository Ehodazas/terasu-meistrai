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

/** Pašalina rausvą atspalvį nuo pilkų paviršių; kitos spalvos beveik nesikeičia. */
async function neutral(img) {
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
    const cast = Math.min(r, b) - g
    if (cast <= 0) continue
    const k = Math.min(1, cast / 8)
    data[i] = r * (1 - k * 0.015)
    data[i + 1] = g + cast * 0.75
    data[i + 2] = b * (1 - k * 0.075)
  }
  return sharp(data, { raw: info })
}

/** Medžiagų pavyzdžių spalvos nekeičiamos: lankytojas pagal jas renkasi lentas. „lentu-klojimas“ turi sutapti su vaizdo įrašu. */
const isSample = (key) => /^(lenta|lentu-klojimas|pavyzdys|wpc-lentos|wpc-rifliuotos)/.test(key)

/**
 * Visoms aplinkos nuotraukoms – ta pati išvaizda: artimas šviesumas, ramesnis sodrumas, švelnesni šešėliai,
 * šiek tiek šiltesni šviesūs tonai. Kiekviena koreguojama tiek, kiek nutolusi nuo bendro lygio.
 */
async function grade(img) {
  const { data: d, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const lum = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b
  let [R, G, B, S, n] = [0, 0, 0, 0, 0]
  for (let i = 0; i < d.length; i += 39) {
    const [r, g, b] = [d[i], d[i + 1], d[i + 2]]
    const l = lum(r, g, b)
    if (l < 12 || l > 246) continue
    R += r; G += g; B += b; S += Math.max(r, g, b) - Math.min(r, g, b); n++
  }
  R /= n; G /= n; B /= n; S /= n
  const L = lum(R, G, B)
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
  const balance = [R / 1.035, G, B / 0.93].map((c) => 1 + 0.35 * (L / c - 1))
  const gamma = clamp(1 + 0.75 * (Math.log(118 / 255) / Math.log(L / 255) - 1), 0.78, 1.06)
  const sat = clamp(1 + 0.7 * (30 / S - 1), 0.74, 0.98)
  const curve = Array.from({ length: 256 }, (_, i) => 9 + 255 * (i / 255) ** gamma * (243 / 255))
  for (let i = 0; i < d.length; i += 3) {
    const r = curve[Math.min(255, d[i] * balance[0]) | 0]
    const g = curve[Math.min(255, d[i + 1] * balance[1]) | 0]
    const b = curve[Math.min(255, d[i + 2] * balance[2]) | 0]
    const l = lum(r, g, b)
    const warm = (l / 255) * 4 // šviesūs tonai šiltesni, šešėliai žalsvesni
    d[i] = clamp(l + (r - l) * sat + warm - 1.5, 0, 255)
    d[i + 1] = clamp(l + (g - l) * sat + 1, 0, 255)
    d[i + 2] = clamp(l + (b - l) * sat - warm, 0, 255)
  }
  return sharp(d, { raw: info })
}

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
  if (p.neutral) img = await neutral(img)
  if (!isSample(key)) img = await grade(img)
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
