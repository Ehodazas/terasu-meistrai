import type { ReactNode } from 'react'
import { orderSteps } from '../data/content'

/* Vieno stiliaus linijinės ikonėlės (40×40, 2 px linija), eiliškumas kaip orderSteps */
const icons: ReactNode[] = [
  <path key="0" d="M4 7h24v17H15l-6 6v-6H4zM12 30v0M33 14h3v16h-4v5l-5-5h-8" />,
  <path key="1" d="M4 25h32v9H4zM10 25v4M16 25v5M22 25v4M28 25v5M20 5v14M14 11l6-6 6 6" />,
  <path key="2" d="M9 4h16l7 7v25H9zM25 4v7h7M14 18h13M14 24h13M14 30h7" />,
  <path key="3" d="M3 26h34M3 32h34M9 32v5M31 32v5M22 5h11v7H22zM22 8h-3l-9 12M10 20l-3-2 2-3" />,
  <path key="4" d="M3 34h12v-8h11v-8h11M6 14l6 6L25 6" />,
]

export function OrderSteps() {
  return (
    <ol className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
      {orderSteps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[3.25rem_1fr] items-start gap-x-2 lg:block">
          <svg viewBox="0 0 40 40" aria-hidden="true" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            {icons[i]}
          </svg>
          <div className="lg:mt-4">
            <h3 className="!text-lg">{s.title}</h3>
            <p className="mt-1 text-ink-2">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
