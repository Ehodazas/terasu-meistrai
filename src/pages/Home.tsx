import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BoardCatalogue } from '../components/BoardCatalogue'
import { DeckAssembly } from '../components/DeckAssembly'
import { DeckOutline } from '../components/DeckOutline'
import { Demo } from '../components/Demo'
import { Faq } from '../components/Faq'
import { HeroVideo } from '../components/HeroMedia'
import { Img } from '../components/Img'
import { Numbers } from '../components/Numbers'
import { QuickQuote } from '../components/QuickQuote'
import { Seo } from '../components/Seo'
import { ServiceIndex } from '../components/ServiceIndex'
import { Arrow } from '../components/Ui'
import { marketPrice, orderSteps, QUOTE_LINK } from '../data/content'
import { faqHome } from '../data/faq'
import type { ImageKey } from '../data/images'
import { DEMO_PROJECTS, getProject } from '../data/projects'
import { seo } from '../data/seo'
import { site } from '../data/site'

/** Ar svetainėje jau atvertas bent vienas puslapis (šiame skirtuke). */
let visited = false

export default function Home() {
  // Pirmą kartą atvėrus skiltys žemiau ekrano išdėstomos tik prie jų priartėjus – telefonas greičiau reaguoja.
  // Grįžtant į pradžią netaikoma: slinkimo vietai atkurti reikia tikslaus aukščio.
  const [first] = useState(() => !visited)
  useEffect(() => {
    visited = true
  }, [])
  return (
    <>
      <Seo entry={seo.home} />
      <Hero />
      <div className={first ? 'later' : undefined}>
        <AboutUs />
        <Types />
        <ServiceIndex />
        <DeckAssembly />
        <Materials />
        <Flow />
        <section aria-labelledby="klausimai">
          <div className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-2">
            <div>
              <h2 id="klausimai">Dažniausi klausimai</h2>
              <div className="mt-8">
                <Faq items={faqHome} />
              </div>
            </div>
            <QuickQuote />
          </div>
        </section>
      </div>
    </>
  )
}

/** Kompiuteryje tekstas kairėje, vaizdo įrašas dešinėje iki ekrano krašto. Telefone įrašas viršuje. */
function Hero() {
  return (
    <section aria-labelledby="h1" className="lg:grid lg:h-[clamp(32rem,calc(100svh-7rem),46rem)] lg:grid-cols-[minmax(0,43fr)_minmax(0,57fr)]">
      <div className="relative h-[40svh] max-h-[440px] min-h-[220px] lg:order-2 lg:h-auto lg:max-h-none">
        <HeroVideo />
      </div>
      <div className="relative overflow-clip px-5 pt-7 pb-6 sm:px-8 lg:flex lg:flex-col lg:justify-center lg:py-0 lg:pr-8 lg:pl-14 2xl:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
        <DeckOutline className="absolute -bottom-80 -left-16 hidden w-[54rem] max-w-none opacity-45 lg:block" />
        <h1 id="h1" className="relative max-w-[12ch] !text-hero sm:max-w-none lg:max-w-[12ch]">
          Medinių ir WPC terasų įrengimas
        </h1>
        <p className="relative mt-4 max-w-[32ch] text-ink-2 lg:mt-6 lg:text-lg">Montuojame karkasus, klojame lentas, įrengiame laiptus ir turėklus.</p>
        <div className="relative mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-8">
          <Link to={QUOTE_LINK} data-testid="primary-cta" className="btn btn-main max-sm:w-full">
            Gauti pasiūlymą
          </Link>
          <Link to="/atlikti-darbai" className="link max-sm:mx-auto">
            Peržiūrėti projektus
          </Link>
        </div>
        <p className="relative mt-5 text-sm text-ink-2 lg:mt-8">
          Dirbame {site.region} <Demo>pavyzdinis regionas</Demo>
        </p>
      </div>
    </section>
  )
}

const types: { title: string; to: string; image: ImageKey }[] = [
  { title: 'Medinė terasa', to: '/atlikti-darbai?medziaga=medines', image: 'pakyla-prie-namo' },
  { title: 'WPC terasa', to: '/atlikti-darbai?medziaga=wpc', image: 'wpc-stalas' },
  { title: 'Terasos atnaujinimas', to: '/atlikti-darbai?situacija=atnaujinimas', image: 'tamsi-terasa' },
]
// Tik projektai, kurių nuotraukų nėra kitose šio puslapio skiltyse
const picks = ['daugiapakope-sodo-terasa', 'erdvi-lauko-poilsio-zona', 'wpc-terasa-su-lauko-virtuve', 'kompaktiska-sodo-terasa', 'medines-terasos-keitimas-wpc']

function Types() {
  return (
    <section aria-labelledby="terasos">
      <div className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <h2 id="terasos">Kokios terasos ieškote?</h2>
          <Link to="/atlikti-darbai" className="link">
            Visi projektai <Arrow />
          </Link>
        </div>
        {/* Trys skirtingo pločio „lentos“ su siaurais tarpais */}
        <ul className="mt-7 grid grid-cols-2 gap-1.5 lg:mt-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,4fr)_minmax(0,4fr)]">
          {types.map((t, i) => (
            <li key={t.title} className={i ? '' : 'max-lg:col-span-2'}>
              <Link to={t.to} className="group flex h-full flex-col bg-spruce text-paper">
                <div className={`zoom overflow-clip lg:h-[27rem] ${i ? 'h-52' : 'h-64'}`}>
                  <Img name={t.image} alt="" sizes={i ? '(min-width:1024px) 28vw, 48vw' : '(min-width:1024px) 42vw, 92vw'} />
                </div>
                <h3 className="flex flex-1 items-center justify-between gap-3 px-4 py-3.5 !text-lg lg:px-6 lg:py-5 lg:!text-h3">
                  {t.title}
                  <span className="text-larch transition-[translate] max-[359px]:hidden duration-200 group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </h3>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-1.5 grid grid-cols-3 gap-1.5 lg:grid-cols-5">
          {picks.map((slug, i) => {
            const p = getProject(slug)!
            return (
              <li key={slug} className={i > 2 ? 'max-lg:hidden' : ''}>
                <Link to={`/atlikti-darbai/${slug}`} aria-label={p.title} className="block">
                  <div className="zoom h-24 overflow-clip lg:h-40">
                    <Img name={p.images[0]} alt="" sizes="(min-width:1024px) 19vw, 31vw" />
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
        {DEMO_PROJECTS && <p className="note mt-3">Projektai pavyzdiniai, nuotraukos iliustracinės.</p>}
      </div>
    </section>
  )
}

/** Lentų katalogas ir rinkos kainų orientyras. */
function Materials() {
  return (
    <section aria-labelledby="medziagos">
      <div className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <h2 id="medziagos">Terasų medžiagos ir kainos</h2>
          <Link to="/terasu-tipai#palyginimas" className="link">
            Medžiagų palyginimas <Arrow />
          </Link>
        </div>
        <div className="mt-4 lg:mt-8">
          <BoardCatalogue />
        </div>
        {/* Kaina – to paties sprendimo dalis, todėl iškart po lentomis */}
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 bg-lichen p-5 sm:gap-x-12 sm:p-7 lg:mt-9 lg:px-9">
          {[
            [marketPrice.materials, 'medžiagos'],
            [marketPrice.labour, 'montavimo darbai'],
          ].map(([v, t]) => (
            <p key={t}>
              <strong className="block text-h3 font-semibold sm:text-h2 tracking-[-0.03em] whitespace-nowrap">{v}</strong>
              <span>{t}</span>
            </p>
          ))}
          <div className="lg:flex-1">
            <p className="max-w-[60ch] text-sm text-ink-2">
              Rinkos orientyras su PVM, ne „Terasų meistrų“ kainoraštis. Šaltinis:{' '}
              <a href={marketPrice.url} rel="nofollow noopener" className="underline">
                „{marketPrice.source}“ skelbiamos kainos
              </a>{' '}
              ({marketPrice.date}).
            </p>
            <Link to="/terasu-tipai#kaina" className="link">
              Kas sudaro terasos kainą <Arrow />
            </Link>
          </div>
        </div>
        <p className="note mt-3">Terasų nuotraukos iliustracinės, parinktos pagal panašią išvaizdą. Tikrą atspalvį rinkitės pagal gamintojo pavyzdį.</p>
      </div>
    </section>
  )
}

/** Eiga kaip matmenų linija brėžinyje: brūkšnys ties kiekvienu žingsniu. */
function Flow() {
  return (
    <section aria-labelledby="eiga" className="bg-lichen">
      <div className="wrap section">
        <h2 id="eiga">Užsakymo eiga</h2>
        <ol className="mt-9 grid border-ink max-lg:border-l-2 lg:mt-14 lg:grid-cols-5 lg:border-t-2">
          {orderSteps.map((s, i) => (
            <li key={s.title} className="relative pb-5 pl-6 last:pb-0 lg:pt-6 lg:pr-6 lg:pb-0 lg:pl-0">
              <span aria-hidden="true" className="absolute bg-ink max-lg:top-3.5 max-lg:-left-3 max-lg:h-0.5 max-lg:w-5 lg:-top-3 lg:left-0 lg:h-6 lg:w-0.5" />
              <h3 className="!text-lg">
                <span className="text-larch-deep">{i + 1}</span> {s.title}
              </h3>
              <p className="mt-1 text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Apie įmonę iškart po baneriu: nuotrauka, kas ir kaip dirbama, du skaičiai. */
function AboutUs() {
  return (
    <section aria-labelledby="apie" className="on-dark grid bg-spruce text-paper lg:grid-cols-[minmax(0,43fr)_minmax(0,57fr)]">
      <div className="zoom relative h-64 overflow-clip lg:h-auto">
        <div className="absolute inset-0">
          <Img name="karkaso-lentos" eager sizes="(min-width:1024px) 43vw, 100vw" className="object-[50%_60%]" />
        </div>
      </div>
      <div className="px-5 py-12 sm:px-8 lg:py-20 lg:pr-14 lg:pl-16 2xl:pr-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
        <h2 id="apie">Apie Terasų meistrus</h2>
        <div className="mt-5 grid max-w-[60ch] gap-3.5 text-paper/90">
          <p className="lg:text-lg">Terasas įrengiame daugiau nei {site.experience} metų. Dirbame su namų ir sodybų savininkais, kavinėmis ir kitais verslo objektais.</p>
          <p>Lentas ir atramas siūlome tik apžiūrėję vietą. Pietiniame kieme ir po medžiais ta pati danga dėvisi skirtingai, todėl pirmiausia klausiame, kaip terasą naudosite ir kiek laiko norėsite skirti jos priežiūrai.</p>
          <p>Užsakyti galite visą terasą arba tik tuos darbus, kurių nedarysite patys.</p>
        </div>
        <div className="mt-8">
          <Numbers second="bg-lichen text-ink" />
          {site.isPlaceholder && <p className="mt-2.5 text-sm text-paper/85">Skaičiai pavyzdiniai.</p>}
        </div>
        <Link to="/apie-mus" className="link mt-4">
          Daugiau apie mus <Arrow />
        </Link>
      </div>
    </section>
  )
}
