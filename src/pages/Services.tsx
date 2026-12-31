import { Link } from 'react-router-dom'
import { Faq } from '../components/Faq'
import { Img } from '../components/Img'
import { Seo } from '../components/Seo'
import { Arrow, PageHead, QuoteCall } from '../components/Ui'
import { faqServices } from '../data/faq'
import { seo } from '../data/seo'
import { services, type Service } from '../data/services'
import { quoteLink } from '../lib/enquiry'

/** Kiekvienos paslaugos vieta tinklelyje: dvi pagrindinės – didelės, konstrukcijos – plačios, kitos trys – eilėje. */
const place: { box: string; photo: string; sizes: string }[] = [
  { box: 'lg:col-span-7', photo: 'aspect-[3/2]', sizes: '(min-width:1024px) 54vw, 92vw' },
  { box: 'lg:col-span-5 lg:mt-24', photo: 'aspect-[3/2] lg:aspect-[5/4]', sizes: '(min-width:1024px) 38vw, 92vw' },
  { box: 'lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-6 lg:items-end', photo: 'aspect-[3/2] lg:aspect-[21/9] lg:col-span-8', sizes: '(min-width:1024px) 62vw, 92vw' },
  { box: 'sm:col-span-1 lg:col-span-4', photo: 'aspect-[3/2] lg:aspect-[4/3]', sizes: '(min-width:1024px) 30vw, 92vw' },
  { box: 'sm:col-span-1 lg:col-span-4 lg:mt-12', photo: 'aspect-[3/2] lg:aspect-[4/3]', sizes: '(min-width:1024px) 30vw, 92vw' },
  { box: 'sm:col-span-1 lg:col-span-4 lg:mt-24', photo: 'aspect-[3/2] lg:aspect-[4/3]', sizes: '(min-width:1024px) 30vw, 92vw' },
]

export default function Services() {
  return (
    <>
      <Seo entry={seo.services} />
      <PageHead title="Terasų įrengimo paslaugos">
        <p>Įrengiame naujas terasas, montuojame konstrukcijas, atnaujiname ir prižiūrime jau įrengtas.</p>
      </PageHead>

      <div className="wrap grid gap-x-6 gap-y-14 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-20 lg:pb-24">
        {services.map((s, i) => (
          <Item key={s.slug} s={s} i={i} />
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

function Item({ s, i }: { s: Service; i: number }) {
  const p = place[i]
  return (
    <section id={s.slug} tabIndex={-1} aria-labelledby={`${s.slug}-t`} className={`outline-none ${i < 3 ? 'sm:col-span-2' : ''} ${p.box}`}>
      <div className={`overflow-clip ${i ? 'reveal' : ''} ${p.photo}`}>
        <Img name={s.image} sizes={p.sizes} priority={i === 0} eager={i < 2} className={s.image === 'laiptai-i-terasa' ? 'object-[50%_72%]' : ''} />
      </div>
      <div className="mt-5 lg:col-span-4">
        <h2 id={`${s.slug}-t`} className="!text-h3">
          {s.title}
        </h2>
        <p className="mt-2 max-w-[58ch] text-ink-2">{s.text}</p>
        <div className="mt-2 flex flex-wrap gap-x-7">
          <Link to={quoteLink({ work: s.enquiry.work, cover: s.enquiry.material })} aria-label={`Gauti pasiūlymą: ${s.title}`} className="link">
            Gauti pasiūlymą
          </Link>
          {s.link && (
            <Link to={s.link.to} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
              {s.link.label} <Arrow />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
