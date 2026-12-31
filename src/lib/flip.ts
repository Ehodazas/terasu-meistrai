import { useLayoutEffect, useRef, type RefObject } from 'react'

/**
 * Sąrašo pokytis (FLIP): likę elementai nuslysta į naujas vietas, nauji išryškėja.
 * Pradinė vieta imama iš ekrano (kartu su nebaigta animacija), todėl greitai
 * spaudant filtrus judesys tęsiasi iš esamos padėties ir nieko nereikia laukti.
 */
export function useFlip(list: RefObject<HTMLElement | null>, token: string) {
  const rects = useRef(new Map<string, DOMRect>())
  const last = useRef(token)

  // Prieš piešiant naują būseną DOM dar senas – matuojame per „snapshot“ paskutiniame kadre
  const measure = () => {
    const out = new Map<string, DOMRect>()
    list.current?.querySelectorAll<HTMLElement>('[data-flip]').forEach((el) => out.set(el.dataset.flip!, el.getBoundingClientRect()))
    return out
  }

  useLayoutEffect(() => {
    if (last.current !== token) {
      last.current = token
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      list.current?.querySelectorAll<HTMLElement>('[data-flip]').forEach((el) => {
        el.getAnimations().forEach((a) => a.cancel())
        if (calm) return
        const a = rects.current.get(el.dataset.flip!)
        const b = el.getBoundingClientRect()
        const timing = { duration: 280, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
        if (!a) el.animate([{ opacity: 0.35 }, { opacity: 1 }], timing)
        else if (a.x !== b.x || a.y !== b.y) el.animate([{ translate: `${a.x - b.x}px ${a.y - b.y}px` }, { translate: '0 0' }], timing)
      })
    }
  })

  /** Kviesti prieš pat keičiant filtrą. */
  return () => {
    rects.current = measure()
  }
}
