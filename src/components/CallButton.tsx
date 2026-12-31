import { site } from '../data/site'

/**
 * Skambinimas telefone: juodas ragelis apačioje dešinėje, palietus atsidaro telefono programa su numeriu.
 * Ragelis stovi savo juostoje, o puslapis baigiasi virš jos (--bar), todėl teksto ir mygtukų niekada neuždengia.
 */
export function CallButton() {
  return (
    <a
      href={site.phoneHref}
      aria-label={`Skambinti ${site.phone}`}
      data-testid="call-button"
      className="fixed inset-x-0 bottom-0 z-30 flex h-[var(--bar)] items-center justify-between border-t border-line bg-paper pr-4 pb-[env(safe-area-inset-bottom)] pl-5 md:hidden"
    >
      <span className="leading-tight">
        <span className="block font-semibold">Skambinti</span>
        <span className="block text-sm text-ink-2">{site.phone}</span>
      </span>
      <span className="grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full bg-[#0b0f0d] text-white">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7" fill="currentColor">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" />
        </svg>
      </span>
    </a>
  )
}
