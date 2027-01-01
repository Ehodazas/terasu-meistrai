import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { Arrow } from '../components/Ui'
import { marketPrice } from '../data/content'
import { seo } from '../data/seo'
import { boardFor, conditions, covers, enquiryQuery, extras, heights, quoteLink, readEnquiry, timings, works, type Enquiry, type Work } from '../lib/enquiry'

type StepId = 'darbai' | 'danga' | 'bukle' | 'dydis' | 'papildomai' | 'laikas' | 'santrauka'
const titles: Record<StepId, string> = {
  darbai: 'Kokių darbų reikia?',
  danga: 'Kokias lentas norėtumėte?',
  bukle: 'Kokia dabartinės terasos būklė?',
  dydis: 'Koks terasos dydis?',
  papildomai: 'Ar reikės papildomų darbų?',
  laikas: 'Kada planuojate darbus?',
  santrauka: 'Patikrinkite atsakymus',
}
const short: Record<StepId, string> = { darbai: 'Darbai', danga: 'Lentos', bukle: 'Būklė', dydis: 'Dydis', papildomai: 'Papildomi darbai', laikas: 'Laikas', santrauka: 'Santrauka' }

/** Rodomi tik tam darbui prasmingi klausimai. */
const flow: Record<Work, StepId[]> = {
  nauja: ['darbai', 'danga', 'dydis', 'papildomai', 'laikas', 'santrauka'],
  atnaujinimas: ['darbai', 'bukle', 'danga', 'dydis', 'papildomai', 'laikas', 'santrauka'],
  konstrukcija: ['darbai', 'dydis', 'papildomai', 'laikas', 'santrauka'],
}
const extrasFor: Record<Work, string[]> = {
  nauja: extras.filter((x) => x !== 'Senos dangos išardymas'),
  atnaujinimas: extras.filter((x) => x !== 'Pergolė'),
  konstrukcija: ['Laiptai', 'Pergolė', 'Senos dangos išardymas'],
}

/** Pakeitus darbų rūšį pašalinami atsakymai, kurių naujame kelyje nebeklausiama. */
function fit(e: Enquiry): Enquiry {
  const w = e.work
  if (!w) return e
  const kept = e.extras?.filter((x) => extrasFor[w].includes(x))
  return {
    ...e,
    project: undefined,
    service: undefined,
    board: boardFor(w === 'konstrukcija' ? undefined : e.cover, e.board),
    cover: w === 'konstrukcija' ? undefined : e.cover,
    condition: w === 'atnaujinimas' ? e.condition : undefined,
    height: w === 'atnaujinimas' ? undefined : e.height,
    extras: kept?.length ? kept : undefined,
  }
}

/** Serveryje useLayoutEffect neveikia ir rašo įspėjimą. */
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function Planner() {
  const [params, setParams] = useSearchParams()
  const e = readEnquiry(params)
  const steps = flow[e.work ?? 'nauja']
  const wanted = steps.indexOf(params.get('zingsnis') as StepId)
  const at = e.work ? Math.max(0, wanted) : 0
  const step = steps[at]

  // Atsakymai – adrese, žingsnis – naujas istorijos įrašas: naršyklės „Atgal“ grąžina per klausimą
  const answer = (patch: Partial<Enquiry>) => {
    const q = new URLSearchParams(enquiryQuery(fit({ ...e, ...patch })))
    if (at) q.set('zingsnis', step)
    setParams(q, { replace: true })
  }
  const goTo = (id: StepId) => {
    const q = new URLSearchParams(enquiryQuery(fit(e)))
    if (id !== 'darbai') q.set('zingsnis', id)
    setParams(q)
  }

  const panel = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const prev = useRef(at)
  useIsoLayoutEffect(() => {
    if (prev.current === at) return
    const dir = at > prev.current ? 1 : -1
    prev.current = at
    heading.current?.focus({ preventScroll: true })
    if (heading.current!.getBoundingClientRect().top < 90) window.scrollTo({ top: 0, behavior: 'instant' })
    const el = panel.current!
    el.getAnimations().forEach((a) => a.cancel())
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.animate([{ translate: `${dir * 28}px 0`, opacity: 0.4 }, { translate: '0 0', opacity: 1 }], { duration: 200, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' })
    }
  }, [at])

  // Atsakymas, pažymėtas dar neįkėlus kodo
  useEffect(() => {
    const early = panel.current?.querySelector<HTMLInputElement>('input[name=darbai]:checked')
    if (early && !e.work) answer({ work: early.value as Work })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const answered: Record<StepId, boolean> = { darbai: !!e.work, danga: !!e.cover, bukle: !!e.condition, dydis: !!(e.area || e.height), papildomai: !!e.extras, laikas: !!e.timing, santrauka: true }

  return (
    <>
      <Seo entry={seo.planner} />
      <div className="wrap grid gap-x-10 gap-y-8 pt-8 pb-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:content-start lg:pt-14 lg:pb-24">
        <div className="lg:col-span-4">
          <h1 className="!text-h2">Terasos užklausa</h1>
          <p className="mt-3 max-w-[44ch] text-ink-2">Atsakykite į kelis klausimus. Pabaigoje matysite santrauką, o nurodę naujos terasos plotą – ir orientacinę rinkos kainą. Klausimus galite praleisti.</p>
          <noscript>
            <p className="mt-3 border-l-4 border-error pl-4 font-semibold">Klausimams reikia JavaScript. Paskambinkite arba parašykite el. laišką – kontaktai puslapio apačioje.</p>
          </noscript>
          <Link to={quoteLink(fit(e))} className="link mt-1" data-testid="skip-guide">
            Iškart rašyti užklausą
          </Link>

          {/* Klausimų kelias – ta pati linija su kvadratėliais kaip terasos surinkime */}
          <ol className="mt-7 ml-2 hidden border-l-2 border-line lg:block" aria-label="Klausimai">
            {steps.map((s, i) => (
              <li key={s} className="relative pl-6">
                <span aria-hidden="true" className={`absolute top-[0.95rem] -left-2 h-3.5 w-3.5 transition-colors duration-200 ${i === at ? 'bg-larch-line' : i < at ? 'bg-ink' : 'bg-line'}`} />
                <button
                  type="button"
                  disabled={!e.work && i > 0}
                  aria-current={i === at ? 'step' : undefined}
                  onClick={() => goTo(s)}
                  className={`min-h-11 text-left underline-offset-4 enabled:hover:underline disabled:cursor-default ${i === at ? 'font-semibold' : i < at ? '' : 'text-ink-2'}`}
                >
                  {short[s]}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-8">
          <p className="text-ink-2" data-testid="step-count">
            {step === 'santrauka' ? 'Santrauka' : `${at + 1} klausimas iš ${steps.length - 1}`}
          </p>
          <div aria-hidden="true" className="mt-2 flex h-1.5 gap-1">
            {steps.slice(0, -1).map((s, i) => (
              <span key={s} className={`flex-1 transition-colors duration-200 ${i <= at ? 'bg-larch-line' : 'bg-line'}`} />
            ))}
          </div>

          <div ref={panel} className="mt-7 min-h-[19rem]">
            <h2 id="klausimas" ref={heading} tabIndex={-1} className="!text-h2 outline-none">
              {titles[step]}
            </h2>
            <div className="mt-6">
              {step === 'darbai' && <Choice name="darbai" options={works} value={e.work} onPick={(work) => answer({ work })} notes={{ konstrukcija: 'Atramos, sijos ir lagės. Lentas klosite patys.' }} />}
              {step === 'danga' && <Choice name="danga" options={covers} value={e.cover} onPick={(cover) => answer({ cover })} notes={{ medine: 'Impregnuota pušis, maumedis, termomediena', wpc: 'Medienos plaušų ir polimerų lentos' }} />}
              {step === 'bukle' && <Choice name="bukle" options={conditions} value={e.condition} onPick={(condition) => answer({ condition })} />}
              {step === 'dydis' && (
                <>
                  <Size area={e.area} onChange={(area) => answer({ area })} />
                  {e.work !== 'atnaujinimas' && (
                    <div className="mt-8">
                      <h3 id="aukstis-t" className="mb-3 !text-lg">Terasos aukštis nuo žemės</h3>
                      <Choice name="aukstis" options={heights} value={e.height} onPick={(height) => answer({ height })} />
                    </div>
                  )}
                </>
              )}
              {step === 'papildomai' && (
                <div role="group" aria-labelledby="klausimas" className="grid gap-3 sm:grid-cols-2">
                  {extrasFor[e.work!].map((x) => {
                    const on = e.extras?.includes(x) ?? false
                    return (
                      <Option key={x} type="checkbox" name="papildomai" checked={on} onChange={() => answer({ extras: on ? e.extras!.filter((y) => y !== x) : [...(e.extras ?? []), x] })}>
                        {x}
                      </Option>
                    )
                  })}
                </div>
              )}
              {step === 'laikas' && <Choice name="laikas" options={timings} value={e.timing} onPick={(timing) => answer({ timing })} />}
              {step === 'santrauka' && (
                <>
                  <Summary e={e} steps={steps} goTo={goTo} />
                  {e.work === 'nauja' && <Budget area={e.area} />}
                </>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {at > 0 && (
              <button type="button" onClick={() => goTo(steps[at - 1])} className="btn btn-line">
                Atgal
              </button>
            )}
            {step === 'santrauka' ? (
              <Link to={quoteLink(fit(e))} className="btn btn-main" data-testid="to-form">
                Toliau į užklausos formą <Arrow />
              </Link>
            ) : (
              <button type="button" onClick={() => goTo(steps[at + 1])} disabled={!e.work} className="btn btn-main disabled:cursor-not-allowed disabled:bg-line disabled:text-ink-2 disabled:shadow-none">
                {answered[step] || !e.work ? 'Toliau' : 'Praleisti'}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function Option({ type, name, value, checked, onChange, children, note }: { type: 'radio' | 'checkbox'; name: string; value?: string; checked: boolean; onChange: () => void; children: ReactNode; note?: string }) {
  return (
    <label className={`flex min-h-16 items-center gap-4 border-2 px-4 py-3 transition-colors duration-150 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-larch-deep ${checked ? 'border-ink bg-white' : 'border-field hover:border-ink'}`}>
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} className="h-5 w-5 shrink-0 accent-ink outline-none" />
      <span>
        <span className="block font-semibold">{children}</span>
        {note && <span className="block text-sm text-ink-2">{note}</span>}
      </span>
    </label>
  )
}

function Choice<K extends string>({ name, options, value, onPick, notes = {} }: { name: string; options: Record<K, string>; value?: K; onPick: (k: K) => void; notes?: Partial<Record<K, string>> }) {
  return (
    <div role="radiogroup" aria-labelledby={name === 'aukstis' ? 'aukstis-t' : 'klausimas'} className="grid gap-3 sm:grid-cols-2">
      {(Object.keys(options) as K[]).map((k) => (
        <Option key={k} type="radio" name={name} value={k} checked={value === k} onChange={() => onPick(k)} note={notes[k]}>
          {options[k]}
        </Option>
      ))}
    </div>
  )
}

const num = (s: string) => {
  const n = Number(s.trim().replace(',', '.'))
  return s.trim() && Number.isFinite(n) && n > 0 ? n : undefined
}
const lt = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',')

/** Plotas, matmenys arba „nežinau“. Kol lankytojas nieko neįvedė, plotas neperduodamas. */
function Size({ area, onChange }: { area?: number; onChange: (a?: number) => void }) {
  const [mode, setMode] = useState<'plotas' | 'matmenys' | 'nezinau'>('plotas')
  const [a, setA] = useState(area ? lt(area) : '')
  const [l, setL] = useState('')
  const [w, setW] = useState('')
  const okArea = (n?: number) => (n && n >= 1 && n <= 2000 ? n : undefined)
  const bad = mode === 'plotas' && a.trim() !== '' && !okArea(num(a))
  const both = num(l) && num(w) ? num(l)! * num(w)! : undefined
  const tooBig = mode === 'matmenys' && both !== undefined && !okArea(both)

  const field = (id: string, label: string, value: string, change: (s: string) => void, unit: string) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}, {unit}
      </label>
      <input id={id} inputMode="decimal" autoComplete="off" value={value} onChange={(e) => change(e.target.value)} aria-invalid={bad || tooBig || undefined} aria-describedby={bad || tooBig ? 'dydis-klaida' : undefined} className="field !w-32" />
    </div>
  )
  return (
    <div>
      <div role="radiogroup" aria-label="Kaip nurodysite dydį" className="flex flex-wrap gap-x-7">
        {(
          [
            ['plotas', 'Žinau plotą'],
            ['matmenys', 'Žinau ilgį ir plotį'],
            ['nezinau', 'Ploto dar nežinau'],
          ] as const
        ).map(([k, t]) => (
          <label key={k} className="flex min-h-11 items-center gap-2.5">
            <input
              type="radio"
              name="dydis"
              checked={mode === k}
              onChange={() => {
                setMode(k)
                onChange(k === 'plotas' ? okArea(num(a)) : k === 'matmenys' ? okArea(both) : undefined)
              }}
              className="h-5 w-5 accent-ink"
            />
            {t}
          </label>
        ))}
      </div>
      <div className="mt-3 flex min-h-20 flex-wrap items-end gap-4">
        {mode === 'plotas' && field('plotas', 'Plotas', a, (s) => (setA(s), onChange(okArea(num(s)))), 'm²')}
        {mode === 'matmenys' && (
          <>
            {field('ilgis', 'Ilgis', l, (s) => (setL(s), onChange(okArea(num(s) && num(w) ? num(s)! * num(w)! : undefined))), 'm')}
            {field('plotis', 'Plotis', w, (s) => (setW(s), onChange(okArea(num(l) && num(s) ? num(l)! * num(s)! : undefined))), 'm')}
            <p aria-live="polite" className="pb-3 font-semibold">
              {okArea(both) && `Apie ${lt(both!)} m²`}
            </p>
          </>
        )}
        {mode === 'nezinau' && <p className="self-start text-ink-2">Plotą išmatuosime apžiūros metu.</p>}
      </div>
      {(bad || tooBig) && (
        <p id="dydis-klaida" className="mt-1.5 text-sm font-semibold text-error">
          Įveskite plotą nuo 1 iki 2000 m².
        </p>
      )}
    </div>
  )
}

const eur = (n: number) => {
  const step = n < 1000 ? 50 : 100
  return String(Math.max(step, Math.round(n / step) * step)).replace(/\B(?=(\d{3})+$)/g, '\u00a0')
}

/** Rinkos kainų rėžiai, padauginti iš ploto. Tai ne įmonės kaina – įkainiai nepatvirtinti. */
function Budget({ area }: { area?: number }) {
  const { materials: m, labour: l } = marketPrice.range
  if (!area) return <p className="note mt-5">Nurodę plotą, čia matytumėte orientacinę rinkos kainą.</p>
  const span = (a: number, b: number) => `${eur(a * area)}–${eur(b * area)} €`
  return (
    <section aria-labelledby="orientyras" data-testid="budget" className="mt-7 bg-lichen p-5 sm:p-7">
      <h3 id="orientyras" className="!text-lg">Orientacinė rinkos kaina</h3>
      <p className="mt-1 text-h2 font-semibold tracking-[-0.03em]">{span(m[0] + l[0], m[1] + l[1])}</p>
      <p className="mt-1">
        Medžiagos {span(m[0], m[1])}, montavimas {span(l[0], l[1])}.
      </p>
      <p className="note mt-3 max-w-[62ch]">
        Su PVM. Tai ne mūsų pasiūlymas: plotas padaugintas iš{' '}
        <a href={marketPrice.url} rel="nofollow noopener" className="underline">
          „{marketPrice.source}“ skelbiamų kainų
        </a>{' '}
        ({marketPrice.date}), skaičiuotų 15 m² terasai. Laiptai, turėklai ir sudėtingas gruntas kainą didina.
      </p>
    </section>
  )
}

function Summary({ e, steps, goTo }: { e: Enquiry; steps: StepId[]; goTo: (s: StepId) => void }) {
  const none = 'Nenurodyta'
  const value: Record<StepId, string> = {
    darbai: e.work ? works[e.work] : none,
    danga: e.cover ? covers[e.cover] : none,
    bukle: e.condition ? conditions[e.condition] : none,
    dydis: [e.area ? `apie ${lt(e.area)} m²` : 'plotas nenurodytas', e.height && `aukštis: ${heights[e.height].toLowerCase()}`].filter(Boolean).join(', '),
    papildomai: e.extras?.join(', ') ?? 'Nereikia',
    laikas: e.timing ? timings[e.timing] : none,
    santrauka: '',
  }
  return (
    <dl data-testid="summary" className="border-t-2 border-ink">
      {steps.slice(0, -1).map((s) => (
        <div key={s} className="grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-line py-1 sm:grid-cols-[11rem_1fr_auto]">
          <dt className="text-ink-2">{short[s]}</dt>
          <dd className="col-start-1 font-semibold first-letter:uppercase sm:col-start-2">{value[s]}</dd>
          <dd className="col-start-2 row-span-2 row-start-1 sm:col-start-3 sm:row-span-1">
            <button type="button" onClick={() => goTo(s)} aria-label={`Keisti: ${short[s]}`} className="min-h-11 underline underline-offset-4">
              Keisti
            </button>
          </dd>
        </div>
      ))}
    </dl>
  )
}
