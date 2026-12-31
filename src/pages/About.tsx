import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { Numbers } from '../components/Numbers'
import { Seo } from '../components/Seo'
import { Arrow, PageHead, QuoteCall } from '../components/Ui'
import { seo } from '../data/seo'
import { site } from '../data/site'

const agreed = [
  ['Terasos vieta ir matmenys', 'Plotas, forma, aukštis nuo žemės, durų slenksčio aukštis.'],
  ['Lentos ir karkasas', 'Lentų rūšis ir spalva, karkaso medžiaga, tvirtinimo būdas.'],
  ['Atramos ir vanduo', 'Atramų tipas pagal gruntą, vandens nutekėjimo kryptis.'],
  ['Papildomi darbai', 'Laiptai, turėklai, apšvietimas, senos dangos išardymas ir išvežimas.'],
  ['Kaina ir terminas', 'Medžiagų ir darbų kaina, darbų pradžia, mokėjimo tvarka.'],
  ['Garantija', 'Kam ir kiek laiko ji taikoma: atliktiems darbams ir medžiagoms atskirai.'],
]

export default function About() {
  return (
    <>
      <Seo entry={seo.about} />
      <PageHead title="Apie Terasų meistrus">
        <p>Terasas įrengiame daugiau nei {site.experience} metų. Klojame medines ir WPC lentas, montuojame jų konstrukcijas, laiptus ir turėklus, atnaujiname senas terasas.</p>
      </PageHead>

      <div className="wrap mb-12 lg:mb-16">
        <Numbers />
        {site.isPlaceholder && <p className="note mt-3">Skaičiai pavyzdiniai.</p>}
      </div>

      <div className="wrap grid items-start gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="aspect-[4/5] overflow-clip lg:col-span-5">
          <Img name="terasos-montavimas" sizes="(min-width:1024px) 38vw, 92vw" priority className="object-[50%_70%]" />
        </div>
        <div className="grid gap-10 lg:col-span-7">
          <section>
            <h2 className="!text-h3">Kam įrengiame terasas</h2>
            <p className="mt-2 max-w-[60ch] text-ink-2">Namų ir sodybų savininkams, nekilnojamojo turto vystytojams, kavinėms ir kitiems verslo objektams. Galime atlikti visus darbus arba tik dalį, pavyzdžiui, sumontuoti karkasą.</p>
          </section>
          <section>
            <h2 className="!text-h3">Kaip parenkame medžiagas</h2>
            <p className="mt-2 max-w-[60ch] text-ink-2">Pirmiausia klausiame, kiek terasa bus naudojama, ar ji bus saulėje ir ar norėsite ją alyvuoti. Tada palyginame kelias lentas ir jų karkaso reikalavimus. Montuojame pagal pasirinkto gamintojo instrukciją.</p>
            <Link to="/terasu-tipai" className="link mt-1">
              Terasų medžiagos <Arrow />
            </Link>
          </section>
          <section>
            <h2 className="!text-h3">Kada verta atnaujinti seną terasą</h2>
            <p className="mt-2 max-w-[60ch] text-ink-2">Jei atramos ir lagės tvirtos, terasos ardyti nebūtina. Tada keičiame pažeistas lentas ir alyvuojame paviršių arba klojame naują dangą ant esamo karkaso.</p>
            <Link to="/paslaugos#senu-terasu-atnaujinimas" className="link mt-1">
              Senų terasų atnaujinimas <Arrow />
            </Link>
          </section>
        </div>
      </div>
      <p className="wrap note mt-4">Nuotrauka iliustracinė.</p>

      <section aria-labelledby="suderiname" className="wrap section grid gap-x-10 gap-y-7 lg:grid-cols-12">
        <h2 id="suderiname" className="lg:col-span-5">
          Ką suderiname prieš pradėdami darbus
        </h2>
        <dl className="border-t-2 border-ink lg:col-span-7">
          {agreed.map(([t, d]) => (
            <div key={t} className="grid gap-x-6 border-b border-line py-4 sm:grid-cols-[15rem_1fr]">
              <dt className="font-semibold">{t}</dt>
              <dd className="text-ink-2">{d}</dd>
            </div>
          ))}
        </dl>
      </section>
      <QuoteCall />
    </>
  )
}
