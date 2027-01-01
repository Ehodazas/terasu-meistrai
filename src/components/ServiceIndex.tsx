import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { ImageKey } from '../data/images'
import { services } from '../data/services'
import { quoteLink, serviceEnquiry } from '../lib/enquiry'
import { Img } from './Img'
import { Arrow } from './Ui'

/* Vieno stiliaus linijinės ikonos (46×46) ir darbo vaizdas, eiliškumas kaip services.ts */
const views: { icon: ReactNode; photo: ImageKey; focus: string }[] = [
  { icon: <path d="M4 12h38M4 20h38M4 28h38M10 28v12M36 28v12" />, photo: 'terasos-montavimas', focus: 'object-[50%_66%]' },
  { icon: <path d="M4 10h38v8H4zM4 24h38v8H4zM10 14h4M20 14h4M30 14h4M10 28h4M20 28h4M30 28h4" />, photo: 'wpc-rifliuotos', focus: '' },
  { icon: <path d="M4 14l19-8 19 8M8 14v26M38 14v26M23 6v34M8 26h30" />, photo: 'karkasas', focus: '' },
  { icon: <path d="M8 6h30v12H8zM23 18v8M19 26h8v14h-8z" />, photo: 'pakelta-terasa', focus: 'object-[50%_70%]' },
  { icon: <path d="M4 40h10V30h10V20h10V10h8" />, photo: 'keli-lygiai-2', focus: 'object-[20%_90%]' },
  { icon: <path d="M23 6c8 10 12 15 12 21a12 12 0 0 1-24 0c0-6 4-11 12-21z" />, photo: 'serksnas', focus: '' },
]

/** Serveryje useLayoutEffect neveikia ir rašo įspėjimą. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Šeši darbai – šešios lagės per visą plotį. Pavadinimas ir trumpas aprašymas matomi visada; paspaudus eilutė atsiveria
 * žemyn: darbo vaizdas, ką nurodyti užklausoje, nuorodos. Ką paslauga apima – paslaugų puslapyje. Naršyklės <details>, todėl veikia be JavaScript.
 * Kitos eilutės nesusiskleidžia: taip paspausta eilutė niekada nepabėga iš po piršto.
 */
export function ServiceIndex() {
  const first = useRef<HTMLDetailsElement>(null)
  // Telefone pradžioje visos suskleistos: visi šeši darbai telpa beveik viename ekrane
  useIsoLayoutEffect(() => {
    if (window.matchMedia('(max-width: 1023px)').matches) first.current!.open = false
  }, [])
  return (
    <section aria-labelledby="paslaugos" className="on-larch bg-larch" data-testid="services">
      <div className="wrap py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <h2 id="paslaugos">Terasų įrengimo paslaugos</h2>
          <Link to="/paslaugos" className="link">
            Visos paslaugos <Arrow />
          </Link>
        </div>
        <ul className="mt-7 border-b-2 border-ink lg:mt-10">
          {services.map((s, i) => (
            <li key={s.slug} className="border-t-2 border-ink">
              <details ref={i ? undefined : first} className="group" open={i === 0}>
                <summary className="grid list-none grid-cols-[2.25rem_1fr_1.5rem] items-center gap-x-4 py-3 lg:grid-cols-[2.75rem_minmax(0,5fr)_minmax(0,6fr)_1.5rem] lg:gap-x-6 lg:py-4 [&::-webkit-details-marker]:hidden">
                  <svg viewBox="0 0 46 46" aria-hidden="true" className="row-span-2 h-9 w-9 lg:row-span-1 lg:h-11 lg:w-11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    {views[i].icon}
                  </svg>
                  <span className="text-lg leading-tight font-semibold decoration-2 underline-offset-4 group-hover:underline lg:!text-h3">{s.title}</span>
                  <span className="col-start-2 mt-0.5 leading-snug lg:col-start-3 lg:mt-0">{s.short}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="col-start-3 row-span-2 row-start-1 h-6 w-6 lg:col-start-4 lg:row-span-1" stroke="currentColor" strokeWidth="2.5">
                    <path d="M3 12h18" />
                    <path d="M12 3v18" className="[transform-origin:center] transition-transform duration-200 group-open:scale-y-0" />
                  </svg>
                </summary>
                <div className="grid gap-x-6 gap-y-4 pb-6 lg:grid-cols-[2.75rem_minmax(0,5fr)_minmax(0,6fr)_1.5rem] lg:pb-7">
                  <div className="h-44 overflow-clip sm:h-64 lg:col-start-2 lg:h-52">
                    <Img name={views[i].photo} sizes="(min-width:1024px) 40vw, 92vw" className={views[i].focus} />
                  </div>
                  <div className="lg:col-start-3">
                    <h3 className="!text-base !tracking-normal">Užklausoje nurodykite, jei žinote</h3>
                    <ul className="mt-2 grid gap-y-1.5 leading-snug">
                      {s.prepare.map((x) => (
                        <li key={x} className="relative pl-5 before:absolute before:top-[0.6em] before:left-0 before:h-0.5 before:w-3 before:bg-ink">
                          {x}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2">
                      <Link to={quoteLink(serviceEnquiry(s))} aria-label={`Gauti pasiūlymą: ${s.title}`} className="btn bg-ink text-paper hover:bg-spruce-2">
                        Gauti pasiūlymą
                      </Link>
                      <Link to={`/paslaugos#${s.slug}`} aria-label={`Plačiau: ${s.title}`} className="link">
                        Plačiau <Arrow />
                      </Link>
                    </div>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
