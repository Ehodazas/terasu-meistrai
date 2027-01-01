import { Link } from 'react-router-dom'
import type { ImageKey } from '../data/images'
import { materials } from '../data/materials'
import { Img } from './Img'
import { Arrow } from './Ui'

/** Lentos tekstūra ir panašios dangos terasa. Nuotraukos iliustracinės. */
const views: Record<string, { board: ImageKey; terrace: ImageKey; focus: string }> = {
  'impregnuota-mediena': { board: 'pavyzdys-pusis', terrace: 'keli-lygiai-2', focus: 'object-[50%_70%]' },
  maumedis: { board: 'lenta-maumedis', terrace: 'metaline-pergole', focus: 'object-[50%_80%]' },
  termomediena: { board: 'lenta-termo', terrace: 'lentos-seseliai', focus: 'object-[30%_70%]' },
  'wpc-kompozitas': { board: 'wpc-lentos', terrace: 'wpc-poilsio-zona', focus: 'object-[50%_80%]' },
}

/**
 * Lentų stovas: pasirinkus lentą, kitos prasiskiria ir tarp jų atsiveria iš tokios dangos įrengta terasa.
 * Telefone lentos guli viena ant kitos, terasa ir aprašymas – iškart po jomis.
 * Pasirinkimas – radijo mygtukai ir CSS (.pick), todėl veikia klaviatūra ir be JavaScript.
 */
export function BoardCatalogue() {
  return (
    <div className="pick" data-testid="boards">
      <fieldset className="grid gap-1.5 lg:flex">
        <legend className="sr-only">Pasirinkite terasos lentas</legend>
        {materials.map((m, i) => (
          <label key={m.slug} className="board group relative grid cursor-pointer grid-cols-[1fr_1fr] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-larch-deep lg:flex lg:min-w-36 lg:flex-col">
            <input type="radio" name="lenta" value={m.slug} data-i={i} defaultChecked={i === 0} className="absolute inset-0 z-10 cursor-pointer opacity-0" />
            <span className="order-2 flex h-[30rem] overflow-clip max-lg:h-13">
              {/* Lentos raštas kompiuteryje pasuktas stačiai, kaip stovo lentose */}
              <span className="relative block w-full shrink-0 overflow-clip lg:w-36">
                <span className="absolute inset-0 block lg:inset-auto lg:top-1/2 lg:left-1/2 lg:h-36 lg:w-[30rem] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-90">
                  <Img name={views[m.slug].board} alt="" sizes="(min-width:1024px) 480px, 50vw" />
                </span>
              </span>
              <span className="board-view relative hidden flex-1 overflow-clip lg:block">
                <span className="absolute inset-y-0 left-1.5 block w-[calc(100vw-43rem)] max-w-[47rem]">
                  <Img name={views[m.slug].terrace} sizes="50vw" className={views[m.slug].focus} />
                </span>
              </span>
            </span>
            <span className="order-1 flex items-center bg-white px-4 leading-tight font-semibold transition-colors duration-200 group-has-checked:bg-spruce group-has-checked:text-paper max-lg:min-h-13 lg:order-3 lg:min-h-16">{m.name}</span>
          </label>
        ))}
      </fieldset>

      <div className="mt-1.5 grid lg:mt-0">
        {materials.map((m, i) => (
          <div key={m.slug} data-p={i} className="[grid-area:1/1]">
            <div className="h-44 overflow-clip sm:h-72 lg:hidden">
              <Img name={views[m.slug].terrace} sizes="92vw" className={views[m.slug].focus} />
            </div>
            <div className="grid gap-x-10 gap-y-2 pt-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:pt-7">
              <dl className="grid gap-x-10 gap-y-2 lg:grid-cols-[1.25fr_1fr_1fr]">
              {[
                ['Savybės', m.short],
                ['Priežiūra', m.facts.care],
                ['Rinkitės, jei', m.fit],
              ].map(([t, d]) => (
                <div key={t} className="grid grid-cols-[7rem_1fr] lg:block">
                  <dt className="font-semibold">{t}</dt>
                  <dd className="text-ink-2 lg:mt-1">{d}</dd>
                </div>
              ))}
              </dl>
                <Link to={`/terasu-tipai#${m.slug}`} aria-label={`Plačiau: ${m.name}`} className="link justify-self-start">
                  Plačiau <Arrow />
                </Link>
            </div>
          </div>
        ))}
      </div>
      <p className="note mt-3">Nuotraukose – panašios išvaizdos terasos. Tikrą atspalvį rinkitės pagal gamintojo pavyzdį.</p>
    </div>
  )
}
