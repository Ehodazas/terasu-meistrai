import { site } from '../data/site'

/** Telefone visada matomas skambinimo mygtukas: palietus atsidaro telefono programa su įvestu numeriu. */
export function CallButton() {
  return (
    <a
      href={site.phoneHref}
      aria-label={`Skambinti ${site.phone}`}
      data-testid="call-button"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid h-16 w-16 place-items-center rounded-full bg-[#0b0f0d] text-white ring-2 ring-white/80 shadow-[0_4px_16px_rgb(0_0_0/0.35)] outline-offset-4 transition-[scale] duration-150 active:scale-95 md:hidden"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8" fill="currentColor">
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" />
      </svg>
    </a>
  )
}
