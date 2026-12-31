import { useEffect, useRef } from 'react'
import { images, type ImageKey } from '../data/images'
import { imageUrl } from './Img'
import { Arrow } from './Ui'

interface Props {
  items: ImageKey[]
  index: number | null
  onChange: (i: number | null) => void
}

/** Nuotraukos per visą ekraną. Naršyklės <dialog>: fokusas, Escape ir fono išjungimas – savaime. */
export function Lightbox({ items, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const touch = useRef<number | null>(null)
  const open = index !== null
  const many = items.length > 1
  const go = (d: number) => index !== null && onChange((index + d + items.length) % items.length)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.classList.toggle('overflow-hidden', open)
    return () => document.documentElement.classList.remove('overflow-hidden')
  }, [open])

  const name = items[index ?? 0]
  const p = images[name]
  const btn = 'grid h-12 w-12 place-items-center bg-paper text-ink hover:bg-larch'
  return (
    <dialog
      ref={ref}
      aria-label="Nuotraukų peržiūra"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0)
        if (many && touch.current !== null && Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touch.current = null
      }}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-paper backdrop:bg-ink"
    >
      {open && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 p-3 sm:px-6">
            <p aria-live="polite">{many ? `Nuotrauka ${index + 1} iš ${items.length}` : 'Nuotrauka'}</p>
            <div className="flex gap-2">
              {many && (
                <>
                  <button type="button" onClick={() => go(-1)} aria-label="Ankstesnė nuotrauka" className={btn}>
                    <Arrow back />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Kita nuotrauka" className={btn}>
                    <Arrow />
                  </button>
                </>
              )}
              <button type="button" onClick={() => onChange(null)} aria-label="Uždaryti" className={btn}>
                <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 3l14 14M17 3L3 17" />
                </svg>
              </button>
            </div>
          </div>
          <div className="grid min-h-0 flex-1 place-items-center px-3 sm:px-6">
            {/* Kol kraunasi didelė, rodoma suliejusi peržiūra toje pačioje vietoje */}
            <img key={name} src={imageUrl(name, 1600)} width={p.w} height={p.h} alt={p.alt} style={{ backgroundImage: `url(${p.blur})` }} className="max-h-full w-auto max-w-full bg-cover object-contain" />
          </div>
          <p className="p-4 text-center text-sm">{p.alt}</p>
        </div>
      )}
    </dialog>
  )
}
