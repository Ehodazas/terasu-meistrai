import type { CSSProperties } from 'react'
import { images, type ImageKey } from '../data/images'

const base = import.meta.env.BASE_URL

const srcSet = (name: ImageKey, ext: 'avif' | 'webp') => images[name].widths.map((w) => `${base}images/${name}-${w}.${ext} ${w}w`).join(', ')
export const imageUrl = (name: ImageKey, width: number) => `${base}images/${name}-${width}.webp`

interface Props {
  name: ImageKey
  sizes: string
  className?: string
  style?: CSSProperties
  /** Pagrindinė pirmo ekrano nuotrauka – po vieną puslapyje. */
  priority?: boolean
  /** Pirmame ekrane, bet ne pagrindinė. */
  eager?: boolean
  /** Tuščias, kai šalia yra tas pats pavadinimas. */
  alt?: string
}

/** AVIF + WebP, tikslūs matmenys ir 16 px suliejusi peržiūra, kol nuotrauka kraunasi. */
export function Img({ name, sizes, className = '', style, priority, eager, alt }: Props) {
  const p = images[name]
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <img
        src={imageUrl(name, 800)}
        srcSet={srcSet(name, 'webp')}
        sizes={sizes}
        width={p.w}
        height={p.h}
        alt={alt ?? p.alt}
        loading={priority || eager ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={`h-full w-full bg-lichen bg-cover bg-center object-cover text-sm ${className}`}
        style={{ backgroundImage: p.blur && `url(${p.blur})`, ...style }}
      />
    </picture>
  )
}
