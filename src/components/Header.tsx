import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation, QUOTE_LINK } from '../data/content'
import { Logo } from './Logo'

export function Header() {
  const { pathname, search } = useLocation()
  // Meniu priklauso adresui: pakeitus puslapį jis savaime užsidaro
  const here = pathname + search
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === here
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const close = () => setOpenAt(null)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }
    // Išėjus klaviatūra iš antraštės meniu užsidaro, todėl fokusas nelieka po juo
    const onFocus = (e: FocusEvent) => !header.current?.contains(e.target as Node) && close()
    const wide = window.matchMedia('(min-width: 1024px)')
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    wide.addEventListener('change', close)
    document.documentElement.classList.add('max-lg:overflow-hidden')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocus)
      wide.removeEventListener('change', close)
      document.documentElement.classList.remove('max-lg:overflow-hidden')
    }
  }, [open])

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center gap-3 lg:h-20 lg:gap-5 xl:gap-8">
        <Link to="/" aria-label="Terasų meistrai, pradžia" className="-m-2 mr-auto p-2">
          <Logo />
        </Link>

        <nav
          id="meniu"
          data-testid="nav-menu"
          aria-label="Pagrindinis meniu"
          className={`max-lg:fixed max-lg:inset-x-0 max-lg:top-16 max-lg:bottom-0 max-lg:overflow-y-auto max-lg:bg-paper max-lg:px-5 max-lg:pb-10 max-lg:transition-[opacity,translate,visibility] max-lg:duration-200 max-lg:ease-board sm:max-lg:px-8 ${
            open ? 'max-lg:visible' : 'max-lg:invisible max-lg:-translate-y-3 max-lg:opacity-0'
          }`}
        >
          <ul className="lg:flex lg:items-center lg:gap-5 xl:gap-7">
            {navigation.map((n) => (
              <li key={n.to} className="max-lg:border-b max-lg:border-line">
                <NavLink
                  to={n.to}
                  onClick={() => setOpenAt(null)}
                  className="flex items-center decoration-larch-2 decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline max-lg:min-h-16 max-lg:text-h3 max-lg:font-semibold lg:min-h-11 lg:text-sm lg:font-medium lg:whitespace-nowrap xl:text-base"
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link to={QUOTE_LINK} className="btn btn-main !min-h-11 !px-3.5 text-sm max-[359px]:hidden xl:!px-5 xl:text-base">
          Gauti pasiūlymą
        </Link>

        <button
          ref={toggle}
          type="button"
          data-testid="nav-toggle"
          aria-expanded={open}
          aria-controls="meniu"
          onClick={() => setOpenAt(open ? null : here)}
          className="-mr-2.5 grid h-11 w-11 place-items-center lg:hidden"
        >
          <span className="sr-only">{open ? 'Uždaryti meniu' : 'Atidaryti meniu'}</span>
          {/* Dvi lentos, atidarius susikerta */}
          <span aria-hidden="true" className="relative block h-4 w-6">
            <span className={`absolute left-0 h-[3px] w-6 bg-ink transition-[translate,rotate] duration-200 ${open ? 'translate-y-[7px] rotate-45' : 'translate-y-[2px]'}`} />
            <span className={`absolute left-0 h-[3px] w-6 bg-ink transition-[translate,rotate] duration-200 ${open ? 'translate-y-[7px] -rotate-45' : 'translate-y-[11px]'}`} />
          </span>
        </button>
      </div>
    </header>
  )
}
