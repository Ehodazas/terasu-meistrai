import { Link } from 'react-router-dom'
import type { ImageKey } from '../data/images'
import { services } from '../data/services'
import { quoteLink } from '../lib/enquiry'
import { Img } from './Img'
import { Arrow } from './Ui'

const photos: Record<string, { name: ImageKey; focus: string }> = {
  'mediniu-terasu-irengimas': { name: 'keli-lygiai-1', focus: 'object-[50%_72%]' },
  'wpc-terasu-irengimas': { name: 'namas-stiklinis-fasadas', focus: 'object-[50%_78%]' },
  'terasu-konstrukciju-montavimas': { name: 'terasos-montavimas', focus: 'object-[50%_62%]' },
  'senu-terasu-atnaujinimas': { name: 'pakelta-terasa', focus: 'object-[50%_68%]' },
  'terasu-laiptai-ir-turekliai': { name: 'laiptai-i-terasa', focus: 'object-[50%_72%]' },
  'terasu-prieziura': { name: 'tamsi-terasa', focus: 'object-[50%_62%]' },
}

/**
 * Šeši darbai – kaip šešios lagės per visą plotį: linijos eina nuo pavadinimų iki nuotraukos krašto.
 * Pasirinkus keičiasi nuotrauka ir aprašymas. Veikia be JavaScript (.pick).
 */
export function ServiceIndex() {
  return (
    <section aria-labelledby="paslaugos" className="on-larch pick bg-larch pt-14 lg:pt-20" data-testid="services">
      <div className="wrap">
        <h2 id="paslaugos">Terasų įrengimo paslaugos</h2>
        <fieldset className="mt-6 max-lg:border-t-2 max-lg:border-ink lg:mt-10 lg:grid lg:grid-cols-6">
          <legend className="sr-only">Pasirinkite paslaugą</legend>
          {services.map((s, i) => (
            <label key={s.slug} className="group relative flex cursor-pointer items-center justify-between gap-3 leading-tight font-semibold has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-ink max-lg:min-h-12 max-lg:border-b max-lg:border-ink/35 max-lg:has-checked:bg-ink max-lg:has-checked:px-3.5 max-lg:has-checked:text-paper lg:min-h-32 lg:items-start lg:border-l-2 lg:border-ink lg:px-4 lg:pt-4 lg:text-lg lg:has-checked:bg-ink lg:has-checked:text-paper">
              <input type="radio" name="paslauga" value={s.slug} data-i={i} defaultChecked={i === 0} className="absolute inset-0 cursor-pointer opacity-0" />
              {s.title}
            </label>
          ))}
        </fieldset>
      </div>
      <div className="grid">
        {services.map((s, i) => (
          <div key={s.slug} data-p={i} className="flex flex-col [grid-area:1/1]">
            <div className="h-56 overflow-clip sm:h-80 lg:h-[24rem]">
              <Img name={photos[s.slug].name} sizes="100vw" className={photos[s.slug].focus} />
            </div>
            <div className="wrap grid gap-x-10 gap-y-3 py-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:py-9">
              <p className="max-w-[72ch] lg:text-lg">{s.text}</p>
              <div className="flex flex-wrap gap-x-8">
                <Link to={`/paslaugos#${s.slug}`} aria-label={`Ką apima: ${s.title}`} className="link">
                  Ką apima <Arrow />
                </Link>
                <Link to={quoteLink({ work: s.enquiry.work, cover: s.enquiry.material })} aria-label={`Gauti pasiūlymą: ${s.title}`} className="link">
                  Gauti pasiūlymą
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
