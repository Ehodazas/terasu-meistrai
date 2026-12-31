import type { Cover } from './enquiry'

export interface QuoteValues {
  name: string
  contactBy: 'telefonas' | 'pastas'
  phone: string
  email: string
  city: string
  cover: Cover | ''
  area: string
  areaUnknown: boolean
  message: string
  consent: boolean
}
export type QuoteErrors = Partial<Record<keyof QuoteValues, string>>

export const MESSAGE_MAX = 1500

export const parseArea = (v: string) => Number(v.trim().replace(',', '.'))

export function validateQuote(v: QuoteValues): QuoteErrors {
  const e: QuoteErrors = {}
  if (v.name.trim().length < 2) e.name = 'Įveskite vardą.'
  if (v.contactBy === 'telefonas') {
    if (!v.phone.trim()) e.phone = 'Įveskite telefono numerį.'
    else if (!/^(\+370|0|8)\d{8}$/.test(v.phone.replace(/[\s\-().]/g, ''))) e.phone = 'Patikrinkite numerį. Pavyzdžiui, +370 612 34567.'
  } else {
    if (!v.email.trim()) e.email = 'Įveskite el. pašto adresą.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Patikrinkite el. pašto adresą. Pavyzdžiui, vardas@gmail.com.'
  }
  if (!v.areaUnknown && v.area.trim()) {
    const n = parseArea(v.area)
    if (!Number.isFinite(n) || n < 1 || n > 2000) e.area = 'Įveskite plotą kvadratiniais metrais, pavyzdžiui, 25.'
  }
  if (!v.consent) e.consent = 'Pažymėkite, kad sutinkate su duomenų naudojimu.'
  return e
}
