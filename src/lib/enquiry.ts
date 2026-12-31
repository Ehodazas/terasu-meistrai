import { getProject } from '../data/projects'

/**
 * Užklausos kontekstas: ką lankytojas pasirinko projekte, paslaugoje arba užklausos vedlyje.
 * Laikomas tik adrese (?projektas=…&danga=…), todėl veikia „Atgal“, „Pirmyn“ ir puslapio
 * perkrovimas, o pasirinkimai nesidubliuoja. Asmens duomenų čia nėra.
 */
export const works = { nauja: 'Nauja terasa', atnaujinimas: 'Esamos terasos atnaujinimas', konstrukcija: 'Tik konstrukcija' } as const
export const covers = { medine: 'Medinės lentos', wpc: 'WPC lentos', patarti: 'Reikia patarimo' } as const
export const heights = { zema: 'Iki 20 cm', vidutine: '20–60 cm', auksta: 'Daugiau nei 60 cm', nezinau: 'Dar nežinau' } as const
export const conditions = { danga: 'Nusidėvėjo tik lentos', karkasas: 'Pažeistas ir karkasas', nezinau: 'Reikia įvertinti vietoje' } as const
export const timings = { netrukus: 'Per artimiausius 3 mėnesius', metai: 'Šiais arba kitais metais', planuoju: 'Kol kas renku informaciją' } as const
export const extras = ['Laiptai', 'Turėklai', 'Pergolė', 'Apšvietimas', 'Senos dangos išardymas'] as const

export type Work = keyof typeof works
export type Cover = keyof typeof covers
export type Height = keyof typeof heights
export type Condition = keyof typeof conditions
export type Timing = keyof typeof timings

export interface Enquiry {
  project?: string
  work?: Work
  cover?: Cover
  /** m²; undefined – lankytojas ploto nenurodė. */
  area?: number
  height?: Height
  condition?: Condition
  extras?: string[]
  timing?: Timing
}

const pick = <T extends object>(map: T, v: string | null) => (v && Object.hasOwn(map, v) ? (v as keyof T) : undefined)

export function readEnquiry(q: URLSearchParams): Enquiry {
  const area = Number(q.get('plotas'))
  const chosen = (q.get('papildomai') ?? '').split(',').filter((x) => (extras as readonly string[]).includes(x))
  return {
    project: getProject(q.get('projektas'))?.slug,
    work: pick(works, q.get('darbai')),
    // „tipas“ – senesnių nuorodų parametras
    cover: pick(covers, q.get('danga') ?? q.get('tipas')),
    area: Number.isFinite(area) && area >= 1 && area <= 2000 ? Math.round(area * 10) / 10 : undefined,
    height: pick(heights, q.get('aukstis')),
    condition: pick(conditions, q.get('bukle')),
    extras: chosen.length ? chosen : undefined,
    timing: pick(timings, q.get('laikas')),
  }
}

export function enquiryQuery(e: Enquiry): string {
  const q = new URLSearchParams()
  if (e.project) q.set('projektas', e.project)
  if (e.work) q.set('darbai', e.work)
  if (e.cover) q.set('danga', e.cover)
  if (e.area) q.set('plotas', String(e.area))
  if (e.height) q.set('aukstis', e.height)
  if (e.condition) q.set('bukle', e.condition)
  if (e.extras?.length) q.set('papildomai', e.extras.join(','))
  if (e.timing) q.set('laikas', e.timing)
  const s = q.toString()
  return s ? `?${s}` : ''
}

export const quoteLink = (e: Enquiry = {}) => `/kontaktai${enquiryQuery(e)}#uzklausa`

export function projectEnquiry(slug: string): Enquiry {
  const p = getProject(slug)
  return p ? { project: p.slug, work: p.work, cover: p.material, area: p.area, extras: p.extras } : {}
}

/** Pasirinkimai eilutėmis – santraukai ir siunčiamai užklausai. Plotas ir danga redaguojami formos laukuose. */
export function enquiryRows(e: Enquiry): { key: keyof Enquiry; label: string; value: string }[] {
  const rows: { key: keyof Enquiry; label: string; value: string }[] = []
  if (e.project) rows.push({ key: 'project', label: 'Projektas', value: getProject(e.project)!.title })
  if (e.work) rows.push({ key: 'work', label: 'Darbai', value: works[e.work] })
  if (e.condition) rows.push({ key: 'condition', label: 'Terasos būklė', value: conditions[e.condition] })
  if (e.height) rows.push({ key: 'height', label: 'Aukštis nuo žemės', value: heights[e.height] })
  if (e.extras?.length) rows.push({ key: 'extras', label: 'Papildomi darbai', value: e.extras.join(', ') })
  if (e.timing) rows.push({ key: 'timing', label: 'Darbų laikas', value: timings[e.timing] })
  return rows
}
