import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { GUIDE_LINK, QUOTE_LINK } from '../data/content'
import { DeckOutline } from './DeckOutline'

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-4 w-4 shrink-0 ${back ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M2 10h15M11 4l6 6-6 6" />
    </svg>
  )
}

/** Vidinio puslapio pradžia: antraštė ir įžanga kairėje, tas pats blankus terasos brėžinys kaip baneryje – dešinėje. */
export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="relative overflow-clip">
      <DeckOutline className="absolute -right-10 -bottom-44 hidden w-[46rem] opacity-60 lg:block 2xl:right-[calc((100vw-1440px)/2)]" />
      <div className="wrap relative pt-10 pb-10 lg:pt-16 lg:pb-16">
        <h1 className="max-w-[14ch] !text-hero lg:max-w-[16ch]">{title}</h1>
        {children && <div className="mt-4 max-w-[54ch] text-ink-2 lg:mt-6 lg:text-lg">{children}</div>}
      </div>
    </div>
  )
}

/** Vienintelis kvietimas vidinio puslapio pabaigoje. */
export function QuoteCall({
  title = 'Gaukite pasiūlymą',
  text = 'Parašykite, kur bus terasa ir ko norėtumėte. Jei dar nesate apsisprendę, atsakykite į kelis klausimus.',
  to = QUOTE_LINK,
}: {
  title?: string
  text?: string
  to?: string
}) {
  return (
    <section aria-labelledby="kvietimas" className="relative overflow-clip bg-larch">
      <DeckOutline stroke="#c4812c" className="absolute -right-10 -bottom-52 hidden w-[46rem] opacity-70 lg:block 2xl:right-[calc((100vw-1440px)/2)]" />
      <div className="wrap relative py-14 lg:py-20">
        <h2 id="kvietimas" className="max-w-[18ch]">
          {title}
        </h2>
        <p className="mt-3 max-w-[48ch] lg:text-lg">{text}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link to={to} className="btn bg-ink text-paper hover:bg-spruce-2">
            Gauti pasiūlymą
          </Link>
          <Link to={GUIDE_LINK} className="btn btn-line">
            Atsakyti į klausimus
          </Link>
        </div>
      </div>
    </section>
  )
}
