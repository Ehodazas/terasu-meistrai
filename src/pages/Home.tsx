import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { DeckAssembly } from '../components/DeckAssembly'
import { DeckOutline } from '../components/DeckOutline'
import { Demo } from '../components/Demo'
import { Faq } from '../components/Faq'
import { HeroVideo } from '../components/HeroMedia'
import { Img } from '../components/Img'
import { Numbers } from '../components/Numbers'
import { QuickQuote } from '../components/QuickQuote'
import { Seo } from '../components/Seo'
import { Arrow } from '../components/Ui'
import { marketPrice, orderSteps, QUOTE_LINK } from '../data/content'
import { faqHome } from '../data/faq'
import type { ImageKey } from '../data/images'
import { materials } from '../data/materials'
import { DEMO_PROJECTS, getProject } from '../data/projects'
import { seo } from '../data/seo'
import { services } from '../data/services'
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
        <Services />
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
const picks = ['daugiapakope-sodo-terasa', 'terasa-su-placiais-laiptais', 'terasa-su-pergole', 'wpc-terasa-su-lauko-virtuve', 'pilka-wpc-terasa-su-suolu']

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

/* Vieno stiliaus linijinės ikonos (46×46), eiliškumas kaip services.ts */
const icons: ReactNode[] = [
  <path key="0" d="M4 12h38M4 20h38M4 28h38M10 28v12M36 28v12" />,
  <path key="1" d="M4 10h38v8H4zM4 24h38v8H4zM10 14h4M20 14h4M30 14h4M10 28h4M20 28h4M30 28h4" />,
  <path key="2" d="M4 14l19-8 19 8M8 14v26M38 14v26M23 6v34M8 26h30" />,
  <path key="3" d="M8 6h30v12H8zM23 18v8M19 26h8v14h-8z" />,
  <path key="4" d="M4 40h10V30h10V20h10V10h8" />,
  <path key="5" d="M23 6c8 10 12 15 12 21a12 12 0 0 1-24 0c0-6 4-11 12-21z" />,
]

function Services() {
  return (
    <section aria-labelledby="paslaugos" className="grid bg-larch lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative h-60 lg:h-auto">
        <div className="zoom absolute inset-0 overflow-clip">
          <Img name="terasos-montavimas" sizes="(min-width:1024px) 42vw, 100vw" className="object-[50%_70%]" />
        </div>
      </div>
      <div className="px-5 py-14 sm:px-8 lg:py-20 lg:pr-14 lg:pl-16 2xl:pr-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
        <h2 id="paslaugos">Terasų įrengimo paslaugos</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:mt-10 lg:gap-y-8">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link to={`/paslaugos#${s.slug}`} className="group flex gap-4">
                <svg viewBox="0 0 46 46" aria-hidden="true" className="h-11 w-11 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  {icons[i]}
                </svg>
                <span>
                  <span className="block text-lg leading-tight font-semibold decoration-2 underline-offset-4 group-hover:underline">{s.title}</span>
                  <span className="mt-1 block leading-snug">{s.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const planks: Record<string, ImageKey> = { maumedis: 'lenta-maumedis', termomediena: 'lenta-termo' }

/** Medžiagos guli viena po kitos kaip terasos lentos. */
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
        <ul className="mt-7 grid gap-6 lg:mt-10 lg:gap-1.5">
          {materials.map((m) => (
            <li key={m.slug}>
              <Link to={`/terasu-tipai#${m.slug}`} className="group grid items-stretch lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
                <div className="zoom h-20 overflow-clip lg:h-full lg:min-h-36">
                  <Img name={planks[m.slug] ?? m.image} alt="" sizes="(min-width:1024px) 58vw, 92vw" className="object-[50%_42%]" />
                </div>
                <div className="flex items-center justify-between gap-6 max-lg:pt-3 lg:bg-white lg:px-9 lg:py-5">
                  <div>
                    <h3 className="decoration-larch-2 decoration-[3px] underline-offset-4 group-hover:underline">{m.name}</h3>
                    <p className="mt-1 max-w-[36ch] text-ink-2">{m.short}</p>
                  </div>
                  <span className="text-larch-deep transition-[translate] duration-200 group-hover:translate-x-1 max-lg:hidden">
                    <Arrow />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-x-14 gap-y-5 border-t-2 border-ink pt-7 lg:mt-12 lg:grid-cols-[auto_auto_minmax(0,1fr)]">
          {[
            [marketPrice.materials, 'medžiagos'],
            [marketPrice.labour, 'montavimo darbai'],
          ].map(([v, t]) => (
            <p key={t}>
              <strong className="block text-h2 font-semibold tracking-[-0.03em] whitespace-nowrap">{v}</strong>
              <span className="text-ink-2">{t}</span>
            </p>
          ))}
          <div>
            <p className="max-w-[60ch] text-ink-2">
              Rinkos orientyras su PVM, ne „Terasų meistrų“ kainoraštis. Šaltinis:{' '}
              <a href={marketPrice.url} rel="nofollow noopener" className="underline">
                „{marketPrice.source}“ skelbiamos kainos
              </a>{' '}
              ({marketPrice.date}).
            </p>
            <Link to="/terasu-tipai#kaina" className="link mt-1">
              Kas sudaro terasos kainą <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const reasons = [
  ['Visi darbai vienoje vietoje', 'Nuo atramų iki turėklų arba tik dalis, jei lentas klosite patys.'],
  ['Kaina dalimis', 'Pasiūlyme medžiagos ir darbai nurodomi atskirai.'],
  ['Pagal gamintojo instrukciją', 'Laikomės nurodyto atstumo tarp lagių ir tarpų tarp lentų.'],
]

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
        <ul className="mt-12 grid gap-x-11 gap-y-6 lg:mt-16 lg:grid-cols-3">
          {reasons.map(([t, d]) => (
            <li key={t}>
              <h3 className="!text-lg">{t}</h3>
              <p className="mt-1 text-ink-2">{d}</p>
            </li>
          ))}
        </ul>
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
          <Img name="karkaso-lentos" sizes="(min-width:1024px) 43vw, 100vw" className="object-[50%_60%]" />
        </div>
      </div>
      <div className="px-5 py-12 sm:px-8 lg:py-20 lg:pr-14 lg:pl-16 2xl:pr-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
        <h2 id="apie">Apie Terasų meistrus</h2>
        <div className="mt-5 grid max-w-[60ch] gap-3.5 text-paper/90">
          <p className="lg:text-lg">Terasas įrengiame daugiau nei {site.experience} metų. Dirbame su namų ir sodybų savininkais, kavinėmis ir kitais verslo objektais. Įrengiame naujas medines ir WPC terasas, montuojame laiptus ir turėklus, atnaujiname senas dangas.</p>
          <p>Atliekame visus darbus: apžiūrime vietą, parenkame atramas, sumontuojame karkasą ir paklojame lentas. Jei lentas norite kloti patys, įrengiame tik konstrukciją.</p>
          <p>Prieš pradėdami sutariame dėl medžiagų, kainos ir darbų pradžios. Baigę terasą apžiūrime kartu ir paaiškiname, kaip ją prižiūrėti.</p>
        </div>
        <div className="mt-8">
          <Numbers />
          {site.isPlaceholder && <p className="mt-2.5 text-sm text-paper/85">Skaičiai pavyzdiniai.</p>}
        </div>
        <Link to="/apie-mus" className="link mt-4">
          Daugiau apie mus <Arrow />
        </Link>
      </div>
    </section>
  )
}
