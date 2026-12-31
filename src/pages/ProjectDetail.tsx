import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Img } from '../components/Img'
import { Lightbox } from '../components/Lightbox'
import { ProjectTile } from '../components/ProjectTile'
import { Seo } from '../components/Seo'
import { Arrow } from '../components/Ui'
import { images } from '../data/images'
import { DEMO_PROJECTS, projects } from '../data/projects'
import { projectSeo } from '../data/seo'
import { getSituation } from '../data/situations'
import { projectEnquiry, quoteLink } from '../lib/enquiry'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const from = (useLocation().state as { from?: string } | null)?.from
  const [zoom, setZoom] = useState<number | null>(null)
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />

  const p = projects[i]
  const [main, ...rest] = p.images
  const portrait = images[main].h > images[main].w
  const others = [1, 2, 3].map((d) => projects[(i + d) % projects.length])
  const back = `/atlikti-darbai${from ? `?${from}` : ''}`

  const photo = (key: number, className: string, sizes: string, priority = false) => (
    <button type="button" onClick={() => setZoom(key)} aria-label={`Padidinti nuotrauką: ${images[p.images[key]].alt}`} className={`zoom zoom-host block w-full cursor-zoom-in overflow-clip ${className}`}>
      <Img name={p.images[key]} sizes={sizes} priority={priority} eager />
    </button>
  )

  return (
    <article>
      <Seo entry={projectSeo(p.slug)!} />
      <div className="wrap pt-6 pb-12 lg:pt-8 lg:pb-20">
        <Link to={back} data-testid="back" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
          <Arrow back /> Visi projektai
        </Link>
        <div className="mt-3 grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-0">
          <h1 className={`!text-h2 ${portrait ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-4 lg:col-start-9'}`}>{p.title}</h1>
          <div className={`lg:row-span-2 lg:row-start-1 ${portrait ? 'lg:col-span-6' : 'lg:col-span-8'}`}>
            {photo(0, portrait ? 'aspect-[4/5]' : 'aspect-[3/2]', portrait ? '(min-width:1024px) 46vw, 92vw' : '(min-width:1024px) 62vw, 92vw', true)}
            {rest.length > 0 && (
              <div className={`mt-4 grid gap-4 lg:mt-6 lg:gap-6 ${rest.length > 1 ? 'grid-cols-2' : ''}`}>
                {rest.map((k, n) => (
                  <div key={k}>{photo(n + 1, 'aspect-[3/2]', '(min-width:1024px) 31vw, 46vw')}</div>
                ))}
              </div>
            )}
          </div>
          <div className={portrait ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-4 lg:col-start-9'}>
            <p className="max-w-[58ch] lg:mt-4">{p.visible}</p>
            <Facts p={p} />
          </div>
        </div>
      </div>

      <section aria-labelledby="sprendimas" className="bg-lichen">
        <div className="wrap section grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="sprendimas">Kaip įrengtume</h2>
            {DEMO_PROJECTS && <p className="note mt-3 max-w-[40ch]">Pavyzdinis sprendimas panašiai terasai, ne nuotraukoje matomos terasos aprašymas.</p>}
          </div>
          <ul className="border-t-2 border-ink lg:col-span-8 lg:border-t-0">
            {p.scenario.map((s, n) => (
              // Kiekvienas žingsnis viena pakopa žemiau – kaip terasos lygiai
              <li key={s} style={{ '--n': n } as React.CSSProperties} className="border-b-2 border-ink py-4 text-lg lg:ml-[calc(var(--n)*3.25rem)] lg:border-l-2 lg:pl-5">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="kiti" className="wrap section">
        <h2 id="kiti" className="!text-h3">
          Kiti projektai
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 lg:gap-x-6">
          {others.map((o, n) => (
            <div key={o.slug} className={n === 2 ? 'max-lg:hidden' : ''}>
              <ProjectTile project={o} aspect="aspect-[4/3]" sizes="(min-width:1024px) 30vw, 45vw" state={{ from }} />
            </div>
          ))}
        </div>
      </section>
      <Lightbox items={p.images} index={zoom} onChange={setZoom} />
    </article>
  )
}

function Facts({ p }: { p: (typeof projects)[number] }) {
  const rows = [
    ['Danga', p.cover],
    ['Vieta', getSituation(p.situation).label],
    ['Plotas', `apie ${p.area} m²${DEMO_PROJECTS ? ' (pavyzdinis)' : ''}`],
  ]
  return (
    <>
      <dl className="mt-6 border-t-2 border-ink">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[6rem_1fr] border-b border-line py-2.5">
            <dt className="text-ink-2">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <Link to={quoteLink(projectEnquiry(p.slug))} className="btn btn-main mt-7 max-sm:w-full max-sm:px-3" data-testid="project-quote">
        Gauti pasiūlymą panašiai terasai
      </Link>
      {DEMO_PROJECTS && <p className="note mt-5">Projektas pavyzdinis, nuotrauka iliustracinė.</p>}
    </>
  )
}
