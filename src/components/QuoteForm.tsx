import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { site } from '../data/site'
import { getProject } from '../data/projects'
import { boardFor, covers, enquiryQuery, enquiryRows, readEnquiry, type Cover, type Enquiry } from '../lib/enquiry'
import { MESSAGE_MAX, parseArea, validateQuote, type QuoteErrors, type QuoteValues } from '../lib/validation'

/**
 * Siuntimo adresas: VITE_FORM_ENDPOINT arba <meta name="form-endpoint" content="…">.
 * Nenurodžius forma demonstracinė: patikrina laukus, bet nieko nesiunčia (README 6 skyrius).
 */
const endpoint = () => import.meta.env.VITE_FORM_ENDPOINT || document.querySelector<HTMLMetaElement>('meta[name="form-endpoint"]')?.content || ''

const empty: QuoteValues = { name: '', contactBy: 'telefonas', phone: '', email: '', city: '', cover: '', area: '', areaUnknown: false, message: '', consent: false }

/** Kol skirtukas atidarytas, įvesti kontaktai išlieka pereinant į kitą projektą. Naršyklėje nesaugoma. */
let draft: QuoteValues | null = null

const fromEnquiry = (e: Enquiry) => ({ cover: e.cover ?? ('' as const), area: e.area ? String(e.area).replace('.', ',') : '', areaUnknown: false })

type Status = 'idle' | 'sending' | 'sent' | 'demo' | 'error'

export function QuoteForm() {
  const { key, search } = useLocation()
  const navigate = useNavigate()
  const enquiry = readEnquiry(new URLSearchParams(search))
  const id = useId()
  const [v, setV] = useState<QuoteValues>(() => ({ ...(draft ?? empty), ...fromEnquiry(enquiry) }))
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  // Kol kodas neįkeltas, siųsti negalima: naršyklė pati įrašytų vardą ir telefoną į adresą
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // Lėtame telefone lankytojas gali pradėti rašyti dar neįkėlus kodo – tai, kas įvesta, perimama iš laukų
    const typed = new FormData(form.current ?? undefined)
    setV((x) => {
      const next = { ...x }
      for (const k of ['name', 'phone', 'email', 'city', 'area', 'message'] as const) next[k] = String(typed.get(k) || x[k])
      if (typed.get('cover') && !x.cover) next.cover = typed.get('cover') as Cover
      if (typed.get('contactBy')) next.contactBy = typed.get('contactBy') as QuoteValues['contactBy']
      next.areaUnknown ||= typed.has('areaUnknown')
      next.consent ||= typed.has('consent')
      return next
    })
    setReady(true)
  }, [])
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)
  // Būsena atsinaujina tik po perpiešimo, todėl greitus pakartotinius paspaudimus sustabdo ref
  const busy = useRef(false)
  const trap = useRef<HTMLInputElement>(null)

  // Atėjus iš kito projekto ar grįžus „Atgal“ danga ir plotas atnaujinami pagal adresą, kontaktai lieka
  const [seen, setSeen] = useState({ key, search })
  if (seen.key !== key) {
    setSeen({ key, search })
    if (seen.search !== search) {
      setV((x) => ({ ...x, ...fromEnquiry(enquiry) }))
      setStatus('idle')
    }
  }

  useEffect(() => {
    draft = v
  }, [v])
  useEffect(() => {
    if (status === 'sent' || status === 'demo' || status === 'error') result.current?.focus()
  }, [status])

  const set = <K extends keyof QuoteValues>(k: K, value: QuoteValues[K]) => {
    const next = { ...v, [k]: value }
    setV(next)
    if (errors[k]) setErrors((e) => ({ ...e, [k]: validateQuote(next)[k] }))
    if (status === 'error') setStatus('idle')
  }
  const check = (k: keyof QuoteValues) => () => v[k] && setErrors((e) => ({ ...e, [k]: validateQuote(v)[k] }))

  /** Keičia perkeltus pasirinkimus adrese, nepridėdama naujo įrašo naršyklės istorijoje. */
  const drop = (k: keyof Enquiry | 'all') => {
    const example = getProject(enquiry.project)?.area
    const kept: Enquiry = k === 'all' ? {} : { ...enquiry, cover: v.cover || undefined, board: boardFor(v.cover, enquiry.board), area: v.areaUnknown ? undefined : parseArea(v.area) || undefined, [k]: undefined }
    // Su paslauga pašalinama ir jos darbų rūšis
    if (k === 'service') kept.work = undefined
    // Pavyzdinis projekto plotas pašalinamas kartu su projektu
    if (k === 'project' && kept.area === example) kept.area = undefined
    navigate(`/kontaktai${enquiryQuery(kept)}`, { replace: true, preventScrollReset: true })
  }

  // Formoje pakeitus dangą, ankstesnės lentos nebetinka
  const rows = enquiryRows({ ...enquiry, board: boardFor(v.cover, enquiry.board) })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (busy.current) return
    const found = validateQuote(v)
    setErrors(found)
    const first = (Object.keys(empty) as (keyof QuoteValues)[]).find((k) => found[k])
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    if (trap.current?.value) return
    const url = endpoint()
    if (!url) return setStatus('demo')

    busy.current = true
    setStatus('sending')
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          vardas: v.name.trim(),
          ...(v.contactBy === 'telefonas' ? { telefonas: v.phone.trim() } : { email: v.email.trim() }),
          vieta: v.city.trim(),
          danga: v.cover ? covers[v.cover] : '',
          plotas_m2: v.areaUnknown ? 'nežino' : v.area.trim(),
          ...Object.fromEntries(rows.map((r) => [r.label, r.value])),
          zinute: v.message.trim(),
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      draft = null
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      busy.current = false
    }
  }

  if (status === 'sent' || status === 'demo') {
    return (
      <div ref={result} tabIndex={-1} role="status" data-testid="form-result" className="border-l-8 border-larch bg-white p-6 outline-none sm:p-9">
        <h3>{status === 'sent' ? 'Užklausą gavome' : 'Forma užpildyta, bet užklausa neišsiųsta'}</h3>
        <p className="mt-3 max-w-[56ch]">
          {status === 'sent'
            ? `Susisieksime ${v.contactBy === 'telefonas' ? `telefonu ${v.phone}` : `el. paštu ${v.email}`}.`
            : 'Tai demonstracinė svetainė, todėl duomenys niekur neperduodami. Tikroje svetainėje čia matytumėte patvirtinimą, kad užklausa gauta.'}
        </p>
        <button
          type="button"
          className="link mt-3"
          onClick={() => {
            if (status === 'sent') setV({ ...empty })
            setStatus('idle')
          }}
        >
          {status === 'sent' ? 'Rašyti kitą užklausą' : 'Grįžti į formą'}
        </button>
      </div>
    )
  }

  const f = (k: keyof QuoteValues) => ({ id: `${id}${k}`, name: k, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `${id}${k}-e` : undefined })
  const err = (k: keyof QuoteValues) =>
    errors[k] && (
      <p id={`${id}${k}-e`} data-testid="form-error" className="mt-1.5 text-sm font-semibold text-error">
        {errors[k]}
      </p>
    )
  const label = (k: keyof QuoteValues, text: ReactNode, optional = false) => (
    <label htmlFor={`${id}${k}`} className="mb-1.5 block font-semibold">
      {text} {optional && <span className="font-normal text-ink-2">(neprivaloma)</span>}
    </label>
  )

  return (
    <form ref={form} noValidate onSubmit={onSubmit} data-testid="contact-form" className="grid gap-6 bg-lichen p-5 sm:p-8">
      {!(ready && endpoint()) && !import.meta.env.VITE_FORM_ENDPOINT && (
        <p data-testid="demo-note" className="border-l-4 border-larch pl-4 text-sm">
          Demonstracinė forma: laukai tikrinami, bet užklausa niekur nesiunčiama.
        </p>
      )}

      {rows.length > 0 && (
        <section aria-labelledby={`${id}ctx`} data-testid="enquiry-context" className="bg-paper p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-x-5">
            <h3 id={`${id}ctx`} className="!text-lg">
              {enquiry.project ? 'Užklausa pagal projektą' : 'Jūsų pasirinkimai'}
            </h3>
            <button type="button" onClick={() => drop('all')} className="min-h-11 text-sm underline underline-offset-4">
              Išvalyti viską
            </button>
          </div>
          <dl className="mt-1 border-t border-line">
            {rows.map((r) => (
              <div key={r.key} className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-b border-line sm:grid-cols-[11rem_1fr_auto]">
                <dt className="pt-2 text-sm text-ink-2 sm:py-2">{r.label}</dt>
                <dd className="col-start-1 pb-2 font-semibold sm:col-start-2 sm:py-2">{r.value}</dd>
                <dd className="col-start-2 row-span-2 row-start-1 sm:col-start-3 sm:row-span-1">
                  <button type="button" onClick={() => drop(r.key)} aria-label={`Pašalinti: ${r.label}`} className="min-h-11 text-sm underline underline-offset-4">
                    Pašalinti
                  </button>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div>
        {label('name', 'Vardas')}
        <input {...f('name')} value={v.name} onChange={(e) => set('name', e.target.value)} onBlur={check('name')} autoComplete="given-name" className="field" />
        {err('name')}
      </div>

      <fieldset>
        <legend className="mb-1.5 font-semibold">Kaip su jumis susisiekti?</legend>
        <div className="flex gap-6">
          {(['telefonas', 'pastas'] as const).map((c) => (
            <label key={c} className="flex min-h-11 items-center gap-2.5">
              <input type="radio" name="contactBy" value={c} checked={v.contactBy === c} onChange={() => set('contactBy', c)} className="h-5 w-5 accent-ink" />
              {c === 'telefonas' ? 'Telefonu' : 'El. paštu'}
            </label>
          ))}
        </div>
        {v.contactBy === 'telefonas' ? (
          <div className="mt-1">
            <label htmlFor={`${id}phone`} className="sr-only">
              Telefono numeris
            </label>
            <input {...f('phone')} type="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} onBlur={check('phone')} autoComplete="tel" placeholder="+370 6…" className="field" />
            {err('phone')}
          </div>
        ) : (
          <div className="mt-1">
            <label htmlFor={`${id}email`} className="sr-only">
              El. pašto adresas
            </label>
            <input {...f('email')} type="email" value={v.email} onChange={(e) => set('email', e.target.value)} onBlur={check('email')} autoComplete="email" placeholder="vardas@gmail.com" className="field" />
            {err('email')}
          </div>
        )}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          {label('cover', 'Terasos lentos', true)}
          <select {...f('cover')} value={v.cover} onChange={(e) => set('cover', e.target.value as Cover | '')} className="field">
            <option value="">Nepasirinkta</option>
            {Object.entries(covers).map(([k, t]) => (
              <option key={k} value={k}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          {label('city', 'Miestas arba rajonas', true)}
          <input {...f('city')} value={v.city} onChange={(e) => set('city', e.target.value)} autoComplete="address-level2" className="field" />
        </div>
      </div>

      <div>
        {label('area', 'Apytikslis plotas, m²', true)}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <input
            {...f('area')}
            inputMode="decimal"
            value={v.areaUnknown ? '' : v.area}
            disabled={v.areaUnknown}
            onChange={(e) => set('area', e.target.value)}
            onBlur={check('area')}
            className="field !w-32 disabled:bg-lichen"
          />
          <label className="flex min-h-11 items-center gap-2.5">
            <input type="checkbox" name="areaUnknown" checked={v.areaUnknown} onChange={(e) => set('areaUnknown', e.target.checked)} className="h-5 w-5 accent-ink" />
            Ploto dar nežinau
          </label>
        </div>
        {enquiry.project && !v.areaUnknown && v.area && parseArea(v.area) === getProject(enquiry.project)?.area && (
          <p data-testid="area-hint" className="mt-1.5 text-sm text-ink-2">
            Tai pavyzdinio projekto plotas. Įrašykite savo terasos plotą.
          </p>
        )}
        {err('area')}
      </div>

      <div>
        {label('message', 'Žinutė', true)}
        <textarea
          {...f('message')}
          rows={4}
          maxLength={MESSAGE_MAX}
          value={v.message}
          onChange={(e) => set('message', e.target.value)}
          placeholder="Kur bus terasa, koks jos aukštis, ar reikia laiptų"
          className="field py-3"
        />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input ref={trap} name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input {...f('consent')} type="checkbox" checked={v.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-ink" />
          <span>
            Sutinku, kad mano duomenys būtų naudojami atsakyti į užklausą.{' '}
            <Link to="/privatumo-politika" className="underline">
              Privatumo politika
            </Link>
          </span>
        </label>
        {err('consent')}
      </div>

      {status === 'error' && (
        <div ref={result} tabIndex={-1} role="alert" data-testid="form-alert" className="border-l-4 border-error bg-paper p-4 outline-none">
          <strong>Užklausos išsiųsti nepavyko.</strong> Įvesti duomenys išliko. Bandykite dar kartą arba skambinkite {site.phone}.
        </div>
      )}

      <noscript>
        <p className="border-l-4 border-error pl-4 font-semibold">Formai reikia JavaScript. Paskambinkite arba parašykite el. laišką.</p>
      </noscript>
      <button type="submit" disabled={!ready} aria-disabled={status === 'sending'} className="btn btn-main justify-self-start max-sm:w-full">
        {status === 'sending' ? 'Siunčiama…' : 'Pateikti užklausą'}
      </button>
    </form>
  )
}
