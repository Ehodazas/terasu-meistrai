import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { DeckDrawing } from '../components/DeckDrawing'
import { Demo } from '../components/Demo'
import { Faq } from '../components/Faq'
import { HeroPhotos, HeroVideo } from '../components/HeroMedia'
import { Img } from '../components/Img'
import { OrderSteps } from '../components/OrderSteps'
import { Price } from '../components/Price'
import { ProjectTile } from '../components/ProjectTile'
import { Seo } from '../components/Seo'
import { Arrow, QuoteCall } from '../components/Ui'
import { QUOTE_LINK } from '../data/content'
import { faqHome } from '../data/faq'
import { materials } from '../data/materials'
import { getProject } from '../data/projects'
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
      <Services />
      <Projects />
      <Materials />

      <section aria-labelledby="konstrukcija" className="section on-dark bg-spruce text-paper">
        <div className="wrap">
          <div className="grid gap-x-14 gap-y-3 pb-6 lg:grid-cols-12 lg:pb-2">
            <h2 id="konstrukcija" className="lg:col-span-7">
              Terasų konstrukcija
            </h2>
            <p className="max-w-[52ch] text-paper/85 lg:col-span-5">Bendras konstrukcijos principas. Atramas, sijų matmenis ir atstumus kiekvienai terasai parenka specialistas.</p>
          </div>
          <DeckDrawing />
        </div>
      </section>

      <Price />

      <section aria-labelledby="eiga" className="border-t border-line">
        <div className="wrap section">
          <h2 id="eiga">Užsakymo eiga</h2>
          <div className="mt-8 lg:mt-10">
            <OrderSteps />
          </div>
        </div>
      </section>

      <section aria-labelledby="klausimai" className="border-t border-line">
        <div className="wrap section grid gap-x-10 gap-y-7 lg:grid-cols-12">
          <h2 id="klausimai" className="lg:col-span-4">
            Dažniausi klausimai
          </h2>
          <div className="lg:col-span-8">
            <Faq items={faqHome} />
          </div>
        </div>
      </section>

      <QuoteCall />
      </div>
    </>
  )
}

function Hero() {
  // Eksperimentas: ?hero=video – vaizdo įrašas, ?hero=plati – plati nuotrauka viršuje, tekstas po ja
  const variant = useSearchParams()[0].get('hero')
  const wide = variant === 'plati'
  const media = variant === 'video' ? <HeroVideo /> : <HeroPhotos wide={wide} />

  const title = (
    <h1 id="h1" className={wide ? '' : 'max-w-[14ch] sm:max-w-none lg:max-w-[9ch] lg:text-[clamp(3rem,4.7vw,5.25rem)]'}>
      Medinių ir WPC terasų įrengimas
    </h1>
  )
  const rest = (
    <>
      <p className="mt-4 max-w-[46ch] text-ink-2 lg:mt-5 lg:text-lg">Įrengiame medines ir WPC terasas, montuojame karkasus, laiptus ir turėklus, atnaujiname esamas terasas.</p>
      <div className="mt-6 flex flex-wrap gap-3 lg:mt-7">
        <Link to={QUOTE_LINK} data-testid="primary-cta" className="btn btn-main max-sm:w-full">
          Gauti pasiūlymą
        </Link>
        <Link to="/atlikti-darbai" className="btn btn-line max-sm:w-full">
          Peržiūrėti projektus
        </Link>
      </div>
      <p className="mt-5 text-sm text-ink-2">
        Dirbame {site.region} <Demo>pavyzdinis regionas</Demo>
      </p>
    </>
  )
  /** Pakopos nuotraukos kampe: telefone – virš teksto, kompiuteryje – prie teksto stulpelio. */
  const steps = (
    <div aria-hidden="true" className={`absolute bottom-0 left-0 z-10 flex h-14 w-full items-end overflow-hidden ${wide ? 'lg:hidden' : 'lg:h-[30%] lg:w-auto'}`}>
      <div className={`step h-full w-[58%] bg-paper ${wide ? '' : 'lg:w-[var(--step)]'}`} />
      <div className={`step h-9 w-[16%] bg-paper ${wide ? '' : 'lg:h-2/3 lg:w-[var(--step)]'}`} />
      <div className={`step h-4 w-[16%] bg-paper ${wide ? '' : 'lg:h-1/3 lg:w-[var(--step)]'}`} />
    </div>
  )
  const photo = 'relative h-[43svh] max-h-[460px] min-h-[230px] overflow-clip'

  if (wide) {
    return (
      <section aria-labelledby="h1" className="steps flex flex-col lg:h-[calc(100svh-5rem)] lg:max-h-[1000px] lg:min-h-[640px]">
        <div className={`${photo} lg:h-auto lg:max-h-none lg:flex-1`}>
          {media}
          {steps}
        </div>
        <div className="wrap relative z-10 gap-x-10 max-lg:-mt-6 max-lg:pb-4 lg:grid lg:grid-cols-12 lg:py-9">
          <div className="lg:col-span-7">{title}</div>
          <div className="lg:col-span-5 lg:[&>p:first-child]:mt-1">{rest}</div>
        </div>
      </section>
    )
  }
  return (
    <section aria-labelledby="h1" className="steps lg:grid lg:h-[calc(100svh-5rem)] lg:max-h-[1000px] lg:min-h-[600px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className={`${photo} lg:order-2 lg:h-auto lg:max-h-none`}>
        {media}
        {steps}
      </div>
      <div className="relative z-10 px-5 max-lg:-mt-6 max-lg:pb-4 sm:px-8 lg:flex lg:flex-col lg:justify-center lg:pr-6 lg:pl-14 2xl:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
        {title}
        {rest}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section aria-labelledby="paslaugos">
      <div className="wrap section grid gap-x-10 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="paslaugos">Terasų įrengimo paslaugos</h2>
          <Link to="/paslaugos" className="link mt-4">
            Visos paslaugos <Arrow />
          </Link>
        </div>
        <ul className="grid border-t-2 border-ink sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link to={`/paslaugos#${s.slug}`} className="group block h-full py-4">
                <h3 className="!text-lg decoration-larch-2 decoration-[3px] underline-offset-4 group-hover:underline">{s.title}</h3>
                <p className="mt-0.5 text-ink-2">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Projects() {
  const [a, b, c] = ['daugiapakope-sodo-terasa', 'wpc-terasa-su-lauko-virtuve', 'terasa-su-placiais-laiptais'].map((s) => getProject(s)!)
  return (
    <section aria-labelledby="projektai" className="pb-16 lg:pb-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <h2 id="projektai">Terasų projektai</h2>
          <Link to="/atlikti-darbai" className="link">
            Visi projektai <Arrow />
          </Link>
        </div>
        <p className="note mt-1">Projektai pavyzdiniai, nuotraukos iliustracinės.</p>
        {/* Trys lygiai: kiekviena nuotrauka viena pakopa žemiau */}
        <div className="mt-7 grid grid-cols-2 items-start gap-x-4 gap-y-8 lg:mt-9 lg:grid-cols-12 lg:gap-x-6">
          <div className="col-span-2 lg:col-span-6">
            <ProjectTile project={a} aspect="aspect-[4/3]" sizes="(min-width:1024px) 46vw, 92vw" />
          </div>
          <div className="lg:col-span-3 lg:mt-16">
            <ProjectTile project={b} aspect="aspect-[3/4]" sizes="(min-width:1024px) 22vw, 45vw" />
          </div>
          <div className="mt-8 lg:col-span-3 lg:mt-32">
            <ProjectTile project={c} aspect="aspect-[3/4] lg:aspect-[5/6]" sizes="(min-width:1024px) 22vw, 45vw" />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Keturios greta paklotos „lentos“, nupjautos skirtingu ilgiu. */
function Materials() {
  const cut = ['lg:h-[26rem]', 'lg:h-[23rem]', 'lg:h-[20rem]', 'lg:h-[17rem]']
  return (
    <section aria-labelledby="medziagos" className="bg-lichen">
      <div className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <h2 id="medziagos">Terasų medžiagos</h2>
          <Link to="/terasu-tipai" className="link">
            Medžiagų palyginimas <Arrow />
          </Link>
        </div>
        <ul className="mt-7 grid grid-cols-1 gap-1.5 lg:mt-9 lg:grid-cols-4 lg:items-start">
          {materials.map((m, i) => (
            <li key={m.slug}>
              <Link to={`/terasu-tipai#${m.slug}`} className="group grid grid-cols-[38%_minmax(0,1fr)] items-center gap-4 lg:block">
                <div className={`zoom reveal h-32 overflow-clip ${cut[i]}`}>
                  <Img name={m.image} sizes="(min-width:1024px) 24vw, 36vw" alt="" />
                </div>
                <div className="lg:mt-4 lg:pr-6">
                  <h3 className="!text-lg decoration-larch-2 decoration-[3px] underline-offset-4 group-hover:underline">{m.name}</h3>
                  <p className="mt-0.5 text-sm text-ink-2 lg:text-base">{m.short}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
