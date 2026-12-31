import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { GUIDE_LINK, QUOTE_LINK } from '../data/content'

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-4 w-4 shrink-0 ${back ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M2 10h15M11 4l6 6-6 6" />
    </svg>
  )
}

/** Vidinio puslapio pradžia: antraštė kairėje, įžanga žemesniame „lygyje“ dešinėje. */
export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="wrap grid gap-x-10 gap-y-5 pt-10 pb-10 lg:grid-cols-12 lg:pt-16 lg:pb-14">
      <h1 className="lg:col-span-7">{title}</h1>
      {children && <div className="max-w-[56ch] text-lg text-ink-2 lg:col-span-5 lg:self-end">{children}</div>}
    </div>
  )
}

/** Vienintelis kvietimas puslapio pabaigoje: laipteliai į poraštę. */
export function QuoteCall({ title = 'Gaukite pasiūlymą', text = 'Parašykite, kur bus terasa ir ko norėtumėte. Jei dar nesate apsisprendę, atsakykite į kelis klausimus.' , to = QUOTE_LINK }: { title?: string; text?: string; to?: string }) {
  return (
    <section aria-labelledby="kvietimas" className="bg-paper pt-6 lg:pt-10">
      <div className="grid grid-cols-[minmax(0,1fr)_12%_12%] items-end">
        <div className="col-start-1 bg-larch">
          <div className="mx-auto max-w-[1440px] py-10 pr-5 pl-5 sm:pl-8 lg:py-14 lg:pl-14 2xl:mr-0">
            <h2 id="kvietimas">{title}</h2>
            <p className="mt-3 max-w-[52ch]">{text}</p>
            <div className="mt-6 flex max-w-full flex-col gap-3 sm:flex-row">
              <Link to={to} className="btn bg-ink text-paper hover:bg-spruce-2 max-sm:px-3">
                Gauti pasiūlymą
              </Link>
              <Link to={GUIDE_LINK} className="btn btn-line max-sm:px-3">
                Atsakyti į klausimus
              </Link>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="h-2/3 bg-larch" />
        <div aria-hidden="true" className="h-1/3 bg-larch" />
      </div>
    </section>
  )
}
