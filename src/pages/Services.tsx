import { Link } from 'react-router-dom'
import { Faq } from '../components/Faq'
import { Img } from '../components/Img'
import { Seo } from '../components/Seo'
import { Arrow, PageHead, QuoteCall } from '../components/Ui'
import { faqServices } from '../data/faq'
import { seo } from '../data/seo'
import { services, type Service } from '../data/services'
import { quoteLink } from '../lib/enquiry'

/** Vieta tinklelyje: dvi pagrindinės greta, konstrukcijos – per visą plotį, kitos trys eilėje. */
const place = [
  { box: 'lg:col-span-7', photo: 'h-60 sm:h-80 lg:h-[27rem]', sizes: '(min-width:1024px) 54vw, 92vw' },
  { box: 'lg:col-span-5', photo: 'h-60 sm:h-80 lg:h-[27rem]', sizes: '(min-width:1024px) 38vw, 92vw' },
  { box: '', photo: '', sizes: '(min-width:1024px) 58vw, 100vw' },
  { box: 'sm:col-span-1 lg:col-span-4', photo: 'h-60 lg:h-72', sizes: '(min-width:1024px) 31vw, 92vw' },
  { box: 'sm:col-span-1 lg:col-span-4', photo: 'h-60 lg:h-72', sizes: '(min-width:1024px) 31vw, 92vw' },
  // Planšetėje trečia kortelė – per visą plotį, kad šalia neliktų tuščios vietos
  { box: 'sm:col-span-2 lg:col-span-4', photo: 'h-60 sm:h-80 lg:h-72', sizes: '(min-width:1024px) 31vw, 92vw' },
]

export default function Services() {
  return (
    <>
      <Seo entry={seo.services} />
      <PageHead title="Terasų įrengimo paslaugos">
        <p>Užsakyti galite visą terasą arba vieną darbą, pavyzdžiui, tik karkasą ar turėklus. Prie kiekvienos paslaugos parašyta, ką ji apima.</p>
      </PageHead>

      <div className="wrap grid gap-x-1.5 gap-y-12 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:pb-24">
        {services.slice(0, 2).map((s, i) => (
          <Item key={s.slug} s={s} i={i} />
        ))}
      </div>
      <Construction s={services[2]} />
      <div className="wrap section grid gap-x-1.5 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
        {services.slice(3).map((s, i) => (
          <Item key={s.slug} s={s} i={i + 3} />
        ))}
      </div>

      <section aria-labelledby="klausimai" className="border-t border-line">
        <div className="wrap section grid gap-x-10 gap-y-7 lg:grid-cols-12">
          <h2 id="klausimai" className="lg:col-span-4">
            Klausimai apie paslaugas
          </h2>
          <div className="lg:col-span-8">
            <Faq items={faqServices} />
          </div>
        </div>
      </section>
      <QuoteCall />
    </>
  )
}

/** Ką paslauga apima. */
function Includes({ s, line }: { s: Service; line: string }) {
  return (
    <ul aria-label={`${s.title}: ką apima`} className={`mt-4 max-w-[56ch] border-t ${line}`}>
      {s.includes.map((x) => (
        <li key={x} className={`border-b py-2 leading-snug ${line}`}>
          {x}
        </li>
      ))}
    </ul>
  )
}

function Links({ s }: { s: Service }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-7">
      <Link to={quoteLink({ work: s.enquiry.work, cover: s.enquiry.material })} aria-label={`Gauti pasiūlymą: ${s.title}`} className="link">
        Gauti pasiūlymą
      </Link>
      {s.link && (
        <Link to={s.link.to} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
          {s.link.label} <Arrow />
        </Link>
      )}
    </div>
  )
}

function Item({ s, i }: { s: Service; i: number }) {
  const p = place[i]
  return (
    <section id={s.slug} tabIndex={-1} aria-labelledby={`${s.slug}-t`} className={`outline-none ${i < 3 ? 'sm:col-span-2' : ''} ${p.box}`}>
      <div className={`zoom overflow-clip ${p.photo}`}>
        <Img name={s.image} sizes={p.sizes} priority={i === 0} eager={i < 2} className={s.image === 'laiptai-i-terasa' ? 'object-[50%_72%]' : ''} />
      </div>
      <div className="mt-5 lg:pr-8">
        <h2 id={`${s.slug}-t`} className="!text-h3">
          {s.title}
        </h2>
        <p className="mt-2 max-w-[56ch] text-ink-2">{s.text}</p>
        <Includes s={s} line="border-line" />
        <Links s={s} />
      </div>
    </section>
  )
}

/** Konstrukcijos – toks pat padalytas blokas kaip pradžios puslapio paslaugos. */
function Construction({ s }: { s: Service }) {
  return (
    <section id={s.slug} tabIndex={-1} aria-labelledby={`${s.slug}-t`} className="on-larch grid bg-larch outline-none lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="zoom relative h-60 overflow-clip lg:h-auto lg:min-h-[27rem]">
        <div className="absolute inset-0">
          <Img name={s.image} sizes={place[2].sizes} />
        </div>
      </div>
      <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:px-14 lg:py-14">
        <h2 id={`${s.slug}-t`}>{s.title}</h2>
        <p className="mt-4 max-w-[46ch]">{s.text}</p>
        <Includes s={s} line="border-ink/30" />
        <Links s={s} />
      </div>
    </section>
  )
}
