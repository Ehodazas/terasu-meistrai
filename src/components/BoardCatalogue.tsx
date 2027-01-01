import { Link } from 'react-router-dom'
import type { ImageKey } from '../data/images'
import { materials } from '../data/materials'
import { boardEnquiry, quoteLink } from '../lib/enquiry'
import { Img } from './Img'
import { Arrow } from './Ui'

/** Lentos tekstūra ir panašios išvaizdos terasa. Nuotraukos iliustracinės. */
const views: Record<string, { board: ImageKey; terrace: ImageKey; focus: string }> = {
  'impregnuota-mediena': { board: 'pavyzdys-pusis', terrace: 'laiptai-i-terasa', focus: 'object-[50%_72%]' },
  maumedis: { board: 'lenta-maumedis', terrace: 'metaline-pergole', focus: 'object-[50%_85%]' },
  termomediena: { board: 'lenta-termo', terrace: 'terasa-su-kubilu', focus: 'object-[50%_90%]' },
  'wpc-kompozitas': { board: 'wpc-lentos', terrace: 'wpc-poilsio-zona', focus: 'object-[50%_85%]' },
}

/**
 * Lentų stovas: pasirinkus lentą, kitos prasiskiria ir tarp jų atsiveria panašios dangos terasa.
 * Telefone lentos guli viena ant kitos, terasa ir aprašymas – iškart po jomis.
 * Pasirinkimas – radijo mygtukai ir CSS (.pick), todėl veikia klaviatūra ir be JavaScript.
 */
export function BoardCatalogue() {
  return (
    <div className="pick" data-testid="boards">
      <fieldset className="lg:flex lg:flex-wrap lg:gap-x-1.5">
        <legend className="mb-1.5 lg:mb-3 text-ink-2">Pasirinkite lentą ir palyginkite</legend>
        {materials.map((m, i) => (
          <label key={m.slug} className="board group relative grid cursor-pointer grid-cols-[1fr_1fr] has-focus-visible:z-10 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-larch-deep max-lg:mt-1.5 lg:flex lg:flex-col">
            <input type="radio" name="lenta" value={m.slug} data-i={i} defaultChecked={i === 0} className="absolute inset-0 z-10 cursor-pointer opacity-0" />
            <span className="order-2 flex h-[24rem] overflow-clip max-lg:h-12">
              {/* Lentos raštas kompiuteryje pasuktas stačiai, kaip stovo lentose */}
              <span className="relative block w-full shrink-0 overflow-clip lg:w-36">
                <span className="absolute inset-0 block lg:inset-auto lg:top-1/2 lg:left-1/2 lg:h-36 lg:w-[24rem] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-90">
                  <Img name={views[m.slug].board} alt="" sizes="(min-width:1024px) 416px, 50vw" />
                </span>
                <span aria-hidden="true" className="absolute right-0 bottom-0 grid h-12 w-12 place-items-center bg-larch text-ink transition-opacity duration-200 group-has-checked:opacity-0 lg:h-11 lg:w-11">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="currentColor" strokeWidth="2.5">
                    <path d="M3 12h18M12 3v18" />
                  </svg>
                </span>
              </span>
              <span className="relative hidden flex-1 overflow-clip lg:block">
                <span className="absolute inset-y-0 left-1.5 block w-[calc(100vw-43rem)] max-w-[47rem]">
                  <Img name={views[m.slug].terrace} sizes="(min-width:1024px) 50vw, 1px" className={views[m.slug].focus} />
                </span>
              </span>
            </span>
            <span className="order-1 flex items-center bg-white px-4 leading-tight font-semibold decoration-larch-line decoration-[3px] underline-offset-4 transition-colors duration-200 group-hover:underline group-has-checked:bg-spruce group-has-checked:text-paper group-has-checked:no-underline max-lg:min-h-12 lg:order-3 lg:min-h-14 lg:px-3">{m.name}</span>
          </label>
        ))}
      </fieldset>

      <div className="mt-1.5 grid lg:mt-0">
        {materials.map((m, i) => (
          <div key={m.slug} data-p={i} className="flex flex-col [grid-area:1/1]">
            <div className="h-40 overflow-clip sm:h-72 lg:hidden">
              <Img name={views[m.slug].terrace} sizes="(min-width:1024px) 1px, 92vw" className={views[m.slug].focus} />
            </div>
            <dl className="grid gap-x-10 gap-y-2 pt-4 lg:grid-cols-3 lg:gap-y-5 lg:pt-7">
              {[
                ['Išvaizda', m.facts.look],
                ['Privalumai', m.pros],
                ['Trūkumai', m.cons],
                ['Priežiūra', m.facts.care],
                ['Lentų kaina', m.facts.price],
                ['Rinkitės, jei', m.fit],
              ].map(([t, d]) => (
                <div key={t} className={`${t === 'Išvaizda' ? 'max-lg:hidden' : 'grid'} grid-cols-[6.75rem_1fr] max-lg:leading-snug lg:block`}>
                  <dt className="font-semibold">{t}</dt>
                  <dd className="text-ink-2">{d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-2 pt-5 lg:pt-7">
              <Link to={quoteLink(boardEnquiry(m))} aria-label={`Gauti pasiūlymą: ${m.name}`} className="btn btn-main">
                Gauti pasiūlymą
              </Link>
              <Link to={`/terasu-tipai#${m.slug}`} aria-label={`Plačiau: ${m.name}`} className="link">
                Plačiau <Arrow />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
