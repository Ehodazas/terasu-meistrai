import { Link } from 'react-router-dom'
import { Faq } from '../components/Faq'
import { Img } from '../components/Img'
import { Price } from '../components/Price'
import { Seo } from '../components/Seo'
import { PageHead, QuoteCall } from '../components/Ui'
import { faqMaterials } from '../data/faq'
import { comparisonRows, materials } from '../data/materials'
import { seo } from '../data/seo'
import { boardEnquiry, quoteLink } from '../lib/enquiry'

export default function Materials() {
  return (
    <>
      <Seo entry={seo.materials} />
      <PageHead title="Terasų medžiagos">
        <p>Palyginkite tris medienos rūšis ir WPC lentas. Savybės priklauso ir nuo konkretaus gaminio, todėl prieš pirkdami perskaitykite gamintojo techninį aprašą.</p>
      </PageHead>

      <div className="wrap grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-1.5">
        {materials.map((m, i) => (
          <section key={m.slug} id={m.slug} tabIndex={-1} aria-labelledby={`${m.slug}-t`} className="outline-none">
            <div className={`overflow-clip h-56 lg:h-80`}>
              <Img name={m.image} sizes="(min-width:1024px) 24vw, (min-width:640px) 46vw, 92vw" eager priority={i === 0} />
            </div>
            <div className="mt-4 lg:pr-6">
              <h2 id={`${m.slug}-t`} className="!text-h3">
                {m.name}
              </h2>
              <p className="mt-2 text-ink-2">{m.text}</p>
              <p className="mt-3">
                <strong className="font-semibold">Rinkitės, jei</strong> {m.fit}
              </p>
              <Link to={quoteLink(boardEnquiry(m))} aria-label={`Gauti pasiūlymą: ${m.name}`} className="link mt-1">
                Gauti pasiūlymą
              </Link>
            </div>
          </section>
        ))}
      </div>
      <p className="wrap note mt-8">Nuotraukos rodo panašų paviršių. Tikrą atspalvį rinkitės pagal gamintojo pavyzdį.</p>

      <section aria-labelledby="palyginimas" className="mt-16 bg-lichen lg:mt-24">
        <div className="wrap section">
          <h2 id="palyginimas" tabIndex={-1} className="outline-none">Medžiagų palyginimas</h2>

          {/* Kompiuteris: lentelė */}
          <table className="mt-8 hidden w-full table-fixed border-collapse text-left lg:table">
            <thead>
              <tr className="border-b-2 border-ink align-bottom">
                <th scope="col" className="w-[15%] py-3 pr-4 font-normal">
                  <span className="sr-only">Savybė</span>
                </th>
                {materials.map((m) => (
                  <th key={m.slug} scope="col" className="py-3 pr-6 text-lg font-semibold">
                    {m.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((r) => (
                <tr key={r.key} className="border-b border-ink/20 align-top">
                  <th scope="row" className="py-4 pr-4 font-semibold">
                    {r.label}
                  </th>
                  {materials.map((m) => (
                    <td key={m.slug} className="py-4 pr-6">
                      {m.facts[r.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Telefonas: ta pati savybė visoms medžiagoms greta */}
          <div className="mt-6 lg:hidden">
            {comparisonRows.map((r) => (
              <details key={r.key} open={r.key === 'care'} className="group border-t-2 border-ink last:border-b-2">
                <summary className="flex min-h-14 list-none items-center justify-between text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {r.label}
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" stroke="currentColor" strokeWidth="2.5">
                    <path d="M3 12h18" />
                    <path d="M12 3v18" className="[transform-origin:center] transition-transform duration-200 group-open:scale-y-0" />
                  </svg>
                </summary>
                <dl className="grid gap-3 pb-6 sm:grid-cols-2 sm:gap-x-6">
                  {materials.map((m) => (
                    <div key={m.slug}>
                      <dt className="font-semibold">{m.name}</dt>
                      <dd className="text-ink-2">{m.facts[r.key]}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Price />

      <section aria-labelledby="klausimai" className="border-t border-line">
        <div className="wrap section grid gap-x-10 gap-y-7 lg:grid-cols-12">
          <h2 id="klausimai" className="lg:col-span-4">
            Klausimai apie lentas
          </h2>
          <div className="lg:col-span-8">
            <Faq items={faqMaterials} />
          </div>
        </div>
      </section>
      <QuoteCall to={quoteLink({ cover: 'patarti' })} title="Nežinote, kurias lentas rinktis?" text="Parašykite, ar terasa bus saulėje, šešėlyje ar po medžiais." />
    </>
  )
}
