import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { Numbers } from '../components/Numbers'
import { Seo } from '../components/Seo'
import { Arrow, PageHead, QuoteCall } from '../components/Ui'
import { seo } from '../data/seo'
import { site } from '../data/site'

/** Darbo principai. Paslaugų ir etapų sąrašai – paslaugų bei pradžios puslapiuose. */
const principles: { title: string; text: string; link?: { to: string; label: string } }[] = [
  {
    title: 'Pirma apžiūra, tada pasiūlymas',
    text: 'Iš nuotraukų nematyti nei grunto, nei tikslių aukščių. Todėl atramas, kainą ir terminą įrašome į pasiūlymą tik apžiūrėję ir išmatavę vietą.',
  },
  {
    title: 'Lentas renkame pagal jūsų kiemą',
    text: 'Klausiame, kiek terasa bus naudojama, ar ji bus saulėje ir ar norėsite ją alyvuoti. Tada palyginame kelias lentas kartu su karkasu, kurio joms reikia.',
    link: { to: '/terasu-tipai', label: 'Terasų medžiagos' },
  },
  {
    title: 'Montuojame pagal instrukciją',
    text: 'Atstumą tarp lagių, tarpus ir tvirtinimo detales nurodo lentų gamintojas. Jei instrukcijos nesilaikoma, gamintojas gali nepripažinti garantijos.',
  },
  {
    title: 'Neardome to, kas dar tvirta',
    text: 'Jei senos terasos atramos ir lagės tvirtos, jas paliekame ir keičiame tik dangą.',
    link: { to: '/paslaugos#senu-terasu-atnaujinimas', label: 'Senų terasų atnaujinimas' },
  },
]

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
        <p>Terasas įrengiame daugiau nei {site.experience} metų. Dirbame namuose, sodybose, kavinėse ir kituose verslo objektuose. Čia – kaip priimame sprendimus ir dėl ko sutariame prieš pradėdami.</p>
      </PageHead>

      <div className="wrap mb-12 lg:mb-16">
        <Numbers second="bg-spruce text-paper" />
        {site.isPlaceholder && <p className="note mt-3">Skaičiai pavyzdiniai.</p>}
      </div>

      <div className="wrap grid items-start gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="aspect-[4/5] overflow-clip lg:col-span-5">
          <Img name="terasos-montavimas" sizes="(min-width:1024px) 38vw, 92vw" priority className="object-[50%_70%]" />
        </div>
        <div className="grid gap-8 lg:col-span-7">
          {principles.map((x) => (
            <section key={x.title}>
              <h2 className="!text-h3">{x.title}</h2>
              <p className="mt-2 max-w-[60ch] text-ink-2">{x.text}</p>
              {x.link && (
                <Link to={x.link.to} className="link mt-1">
                  {x.link.label} <Arrow />
                </Link>
              )}
            </section>
          ))}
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
