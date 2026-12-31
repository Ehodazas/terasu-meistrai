import type { Question } from '../data/faq'

/** Naršyklės <details>: veikia be JavaScript, klaviatūra ir su paieška puslapyje. */
export function Faq({ items }: { items: Question[] }) {
  return (
    <div className="border-b-2 border-ink">
      {items.map((x) => (
        <details key={x.q} className="group border-t-2 border-ink">
          <summary className="flex min-h-16 list-none items-center justify-between gap-5 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {x.q}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 12h18" />
              <path d="M12 3v18" className="transition-transform duration-200 [transform-origin:center] group-open:scale-y-0" />
            </svg>
          </summary>
          <p className="max-w-[62ch] pb-6 text-ink-2">{x.a}</p>
        </details>
      ))}
    </div>
  )
}
