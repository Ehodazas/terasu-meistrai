import { materials } from '../data/materials'
import { getProject } from '../data/projects'
import { services } from '../data/services'

/**
 * Užklausos kontekstas: ką lankytojas pasirinko projekte, paslaugoje arba užklausos vedlyje.
 * Laikomas tik adrese (?projektas=…&danga=…), todėl veikia „Atgal“, „Pirmyn“ ir puslapio
 * perkrovimas, o pasirinkimai nesidubliuoja. Asmens duomenų čia nėra.
 */
export const works = { nauja: 'Nauja terasa', atnaujinimas: 'Esamos terasos atnaujinimas', konstrukcija: 'Tik konstrukcija' } as const
export const covers = { medine: 'Medinės lentos', wpc: 'WPC lentos', patarti: 'Reikia patarimo' } as const
export const heights = { zema: 'Iki 20 cm', vidutine: '21–60 cm', auksta: 'Daugiau nei 60 cm', nezinau: 'Dar nežinau' } as const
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
  /** Paslauga, iš kurios atėjo lankytojas (services.ts slug). */
  service?: string
  work?: Work
  cover?: Cover
  /** Konkrečios lentos (materials.ts slug); `cover` – tik mediena arba WPC. */
  board?: string
  /** m²; undefined – lankytojas ploto nenurodė. */
  area?: number
  height?: Height
  condition?: Condition
  extras?: string[]
  timing?: Timing
}

const pick = <T extends object>(map: T, v: string | null) => (v && Object.hasOwn(map, v) ? (v as keyof T) : undefined)

const getService = (slug: string | null | undefined) => services.find((s) => s.slug === slug)
const getBoard = (slug: string | null | undefined) => materials.find((m) => m.slug === slug)
/** Lentos lieka tik tada, kai atitinka pasirinktą dangą. */
export const boardFor = (cover?: string, board?: string) => (getBoard(board)?.material === cover ? board : undefined)

export function readEnquiry(q: URLSearchParams): Enquiry {
  const area = Number(q.get('plotas'))
  const chosen = (q.get('papildomai') ?? '').split(',').filter((x) => (extras as readonly string[]).includes(x))
  const board = getBoard(q.get('lenta'))
  // „tipas“ – senesnių nuorodų parametras
  const cover = pick(covers, q.get('danga') ?? q.get('tipas')) ?? board?.material
  return {
    project: getProject(q.get('projektas'))?.slug,
    service: getService(q.get('paslauga'))?.slug,
    work: pick(works, q.get('darbai')),
    cover,
    board: boardFor(cover, board?.slug),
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
  if (e.service) q.set('paslauga', e.service)
  if (e.work) q.set('darbai', e.work)
  if (e.cover) q.set('danga', e.cover)
  if (e.board) q.set('lenta', e.board)
  if (e.area) q.set('plotas', String(e.area))
  if (e.height) q.set('aukstis', e.height)
  if (e.condition) q.set('bukle', e.condition)
  if (e.extras?.length) q.set('papildomai', e.extras.join(','))
  if (e.timing) q.set('laikas', e.timing)
  const s = q.toString()
  return s ? `?${s}` : ''
}

/** Paslaugos ir lentų nuorodos į formą. */
export const serviceEnquiry = (s: (typeof services)[number]): Enquiry => ({ service: s.slug, work: s.enquiry.work, cover: s.enquiry.material })
export const boardEnquiry = (m: (typeof materials)[number]): Enquiry => ({ cover: m.material, board: m.slug })

export const quoteLink = (e: Enquiry = {}) => `/kontaktai${enquiryQuery(e)}#uzklausa`

export function projectEnquiry(slug: string): Enquiry {
  const p = getProject(slug)
  return p ? { project: p.slug, work: p.work, cover: p.material, area: p.area, extras: p.extras } : {}
}

/** Pasirinkimai eilutėmis – santraukai ir siunčiamai užklausai. Plotas ir danga redaguojami formos laukuose. */
export function enquiryRows(e: Enquiry): { key: keyof Enquiry; label: string; value: string }[] {
  const rows: { key: keyof Enquiry; label: string; value: string }[] = []
  if (e.project) rows.push({ key: 'project', label: 'Projektas', value: getProject(e.project)!.title })
  // Paslaugos pavadinimas tikslesnis už darbų rūšį, todėl kartu jos nerodomos
  if (e.service) rows.push({ key: 'service', label: 'Paslauga', value: getService(e.service)!.title })
  else if (e.work) rows.push({ key: 'work', label: 'Darbai', value: works[e.work] })
  if (e.board) rows.push({ key: 'board', label: 'Lentos', value: getBoard(e.board)!.name })
  if (e.condition) rows.push({ key: 'condition', label: 'Terasos būklė', value: conditions[e.condition] })
  if (e.height) rows.push({ key: 'height', label: 'Aukštis nuo žemės', value: heights[e.height] })
  if (e.extras?.length) rows.push({ key: 'extras', label: 'Papildomi darbai', value: e.extras.join(', ') })
  if (e.timing) rows.push({ key: 'timing', label: 'Darbų laikas', value: timings[e.timing] })
  return rows
}
