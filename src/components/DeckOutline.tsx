import { beams, boards, joists, LEN, poly } from '../lib/deck'

/** Blankus brėžinio kontūras puslapių pradžios fone – ta pati terasa, tik linijomis. */
export function DeckOutline({ className = '', stroke = '#c3cbb9' }: { className?: string; stroke?: string }) {
  const lines = [...boards.map(({ b }) => b.top + b.left), ...joists.map((b) => b.left), ...beams.map((b) => b.left + b.right), poly([0, -14, 3], [LEN, -14, 3], [LEN, -14, 66], [0, -14, 66])].join('')
  return (
    <svg viewBox="-345 -90 780 540" aria-hidden="true" className={className} fill="none" stroke={stroke} strokeWidth="1" strokeLinejoin="round">
      <path d={lines} />
    </svg>
  )
}
