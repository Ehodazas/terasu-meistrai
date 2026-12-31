import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProjectTile } from '../components/ProjectTile'
import { Seo } from '../components/Seo'
import { PageHead, QuoteCall } from '../components/Ui'
import { DEMO_PROJECTS, projects } from '../data/projects'
import { seo } from '../data/seo'
import { getSituation, situations, type Situation } from '../data/situations'
import { useFlip } from '../lib/flip'

type Mat = 'visos' | 'medines' | 'wpc'
const mats: { value: Mat; label: string }[] = [
  { value: 'visos', label: 'Visos medžiagos' },
  { value: 'medines', label: 'Mediena' },
  { value: 'wpc', label: 'WPC' },
]

/** Tinklelio pakopos pagal eilės vietą: 7/5, 4/4/4, 5/7. Likučiai užpildo eilę. */
type Cell = { span: string; aspect: string; sizes: string }
const S = { l: '(min-width:1024px) 55vw, 92vw', m: '(min-width:1024px) 38vw, 92vw', s: '(min-width:1024px) 30vw, 45vw' }
const big = (span: string, aspect: string): Cell => ({ span: `col-span-2 ${span}`, aspect, sizes: span.includes('5') ? S.m : S.l })
const small = (extra = ''): Cell => ({ span: `lg:col-span-4 ${extra}`, aspect: 'aspect-[4/5]', sizes: S.s })
const row2a = [big('lg:col-span-7', 'aspect-[3/2]'), big('lg:col-span-5 lg:mt-20', 'aspect-[3/2] lg:aspect-[5/4]')]
const row3 = [small(), small('max-lg:mt-8 lg:mt-10'), { ...small('lg:mt-20'), span: 'max-lg:col-span-2 lg:col-span-4 lg:mt-20', aspect: 'aspect-[3/2] lg:aspect-[4/5]' }]
const row2b: Cell[] = [
  { span: 'lg:col-span-5 lg:mt-20', aspect: 'aspect-[4/5] lg:aspect-[5/4]', sizes: '(min-width:1024px) 38vw, 45vw' },
  { span: 'max-lg:mt-8 lg:col-span-7', aspect: 'aspect-[4/5] lg:aspect-[3/2]', sizes: '(min-width:1024px) 55vw, 45vw' },
]

function layout(n: number): Cell[] {
  const out: Cell[] = []
  const rows = [row2a, row3, row2b, row3]
  let left = n
  for (let i = 0; left > 0; i++) {
    let row = rows[i % rows.length]
    // paskutinės eilės be tuščių vietų: 1 – plati, 2 – dvi, 4 – 2+2
    if (left === 1) row = [big('lg:col-span-12', 'aspect-[3/2] lg:aspect-[21/9]')]
    else if (left === 3) row = row3
    else if (left === 2 || left === 4) row = i % 2 ? row2b : row2a
    out.push(...row)
    left -= row.length
  }
  return out
}

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const sit = situations.find((s) => s.value === params.get('situacija'))?.value as Situation | undefined
  const mat = mats.find((m) => m.value === params.get('medziaga'))?.value ?? 'visos'
  const byMat = (m: Mat) => (p: (typeof projects)[number]) => m === 'visos' || (m === 'wpc') === (p.material === 'wpc')
  const bySit = (s?: Situation) => (p: (typeof projects)[number]) => !s || p.situation === s
  const list = projects.filter(bySit(sit)).filter(byMat(mat))
  const cells = layout(list.length)

  const grid = useRef<HTMLUListElement>(null)
  const snapshot = useFlip(grid, `${sit}|${mat}`)
  const set = (key: 'situacija' | 'medziaga', value?: string) => {
    snapshot()
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  }
  const search = params.toString()

  const tab = (on: boolean) =>
    `min-h-11 border-b-4 px-0.5 whitespace-nowrap font-semibold transition-colors duration-150 ${on ? 'border-larch-2' : 'border-transparent text-ink-2 hover:border-line hover:text-ink'}`

  return (
    <>
      <Seo entry={seo.projects} />
      <PageHead title="Terasų projektai">
        <p>Medinės ir WPC terasos prie namo, mažame kieme ir sklype su nuolydžiu.</p>
        {DEMO_PROJECTS && <p className="note mt-3">Projektai pavyzdiniai, nuotraukos iliustracinės. Tai nėra įmonės atlikti darbai.</p>}
      </PageHead>

      <section aria-label="Projektų sąrašas" className="wrap pb-16 lg:pb-24">
        <div className="flex flex-col gap-x-10 gap-y-3 border-y border-line py-3 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Situacija" data-testid="filter-situation" className="-mx-5 flex gap-6 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            <button type="button" aria-pressed={!sit} onClick={() => set('situacija')} className={tab(!sit)}>
              Visi projektai
            </button>
            {situations.map((s) => (
              <button key={s.value} type="button" aria-pressed={sit === s.value} onClick={() => set('situacija', s.value)} className={tab(sit === s.value)}>
                {s.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3">
            <span className="text-ink-2">Medžiaga</span>
            <select data-testid="filter-material" value={mat} onChange={(e) => set('medziaga', e.target.value === 'visos' ? undefined : e.target.value)} className="field !w-auto !min-h-11 font-semibold">
              {mats.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p aria-live="polite" className="note mt-4">
          {sit ? `${getSituation(sit).note} ` : ''}Rodoma projektų: {list.length}.
        </p>

        {list.length ? (
          <ul ref={grid} data-testid="projects" className="mt-6 grid grid-cols-2 items-start gap-x-4 gap-y-9 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
            {list.map((p, i) => (
              <li key={p.slug} data-flip={p.slug} className={cells[i].span}>
                <ProjectTile project={p} aspect={cells[i].aspect} sizes={cells[i].sizes} eager={i < 2} priority={i === 0} heading="h2" state={{ from: search }} />
              </li>
            ))}
          </ul>
        ) : (
          <div data-testid="empty" className="mt-8 max-w-xl border-l-4 border-larch pl-5">
            <h2 className="!text-h3">Tokio pavyzdžio dar neturime</h2>
            <p className="mt-2 text-ink-2">
              WPC lentas galima naudoti ir šioje situacijoje. Pakeiskite medžiagą arba peržiūrėkite visus projektus.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-7">
              <button type="button" onClick={() => set('medziaga')} className="link">
                Rodyti visas medžiagas
              </button>
              <button
                type="button"
                onClick={() => {
                  snapshot()
                  setParams({}, { replace: true })
                }}
                className="link"
              >
                Rodyti visus projektus
              </button>
            </div>
          </div>
        )}
      </section>
      <QuoteCall />
    </>
  )
}
