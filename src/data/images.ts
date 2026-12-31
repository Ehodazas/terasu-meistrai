import photos from './photos.json' with { type: 'json' }

/**
 * NUOTRAUKOS
 * Įrašai laikomi photos.json, failai generuojami komanda `node scripts/images.mjs`.
 * Dabartinės nuotraukos – iliustracinės, iš Unsplash (https://unsplash.com/license).
 */
export type ImageKey = keyof typeof photos

export interface Photo {
  unsplash?: string
  pexels?: string
  alt: string
  w: number
  h: number
  widths: number[]
  blur?: string
}

export const images = photos as unknown as Record<ImageKey, Photo>
