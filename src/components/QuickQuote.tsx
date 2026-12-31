import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { covers, works } from '../lib/enquiry'
import { GUIDE_LINK } from '../data/content'

/**
 * Trumpa užklausos pradžia. Pasirinkimai perkeliami į kontaktų formą adresu, asmens duomenų čia neprašoma.
 * Paprasta GET forma, todėl veikia ir be JavaScript.
 */
export function QuickQuote() {
  const navigate = useNavigate()
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = new URLSearchParams()
    new FormData(e.currentTarget).forEach((v, k) => {
      const t = String(v).trim().replace(',', '.')
      if (t) q.set(k, t)
    })
    navigate(`/kontaktai${q.size ? `?${q}` : ''}#uzklausa`)
  }
  const chips = (name: string, legend: string, options: Record<string, string>) => (
    <fieldset>
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {Object.entries(options).map(([k, t]) => (
          <label key={k} className="relative flex min-h-11 items-center border-2 border-line px-4 font-semibold transition-colors duration-150 hover:border-ink-2 has-checked:border-ink has-checked:bg-larch has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-larch-deep">
            <input type="radio" name={name} value={k} className="absolute inset-0 cursor-pointer opacity-0" />
            {t}
          </label>
        ))}
      </div>
    </fieldset>
  )
  return (
    <form action={`${import.meta.env.BASE_URL}kontaktai/`} method="get" onSubmit={submit} data-testid="quick-quote" className="grid gap-6 self-start bg-white p-5 sm:p-10">
      <h2 className="!text-h3">Suplanuokite savo terasą</h2>
      {chips('darbai', 'Kokių darbų reikia?', works)}
      {chips('danga', 'Kokias lentas norėtumėte?', covers)}
      <div>
        <label htmlFor="greitas-plotas" className="mb-1.5 block font-semibold">
          Apytikslis plotas, m² <span className="font-normal text-ink-2">(neprivaloma)</span>
        </label>
        <input id="greitas-plotas" name="plotas" inputMode="decimal" autoComplete="off" className="field !w-36" />
      </div>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
        <button type="submit" className="btn btn-main max-sm:w-full">
          Toliau į užklausą
        </button>
        <Link to={GUIDE_LINK} className="link">
          Daugiau klausimų
        </Link>
      </div>
    </form>
  )
}
