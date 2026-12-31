import { marketPrice, priceParts } from '../data/content'

/** Kainos sudedamosios dalys. Skaičiai – vieno pardavėjo viešos kainos, ne įmonės kainoraštis. */
export function Price() {
  const col = (title: string, range: string, items: { title: string; text: string }[]) => (
    <div>
      <h3>{title}</h3>
      <p className="mt-2 text-h2 font-semibold tracking-[-0.03em] whitespace-nowrap">{range}</p>
      <p className="note">rinkos orientyras, su PVM</p>
      <dl className="mt-5 border-t-2 border-ink">
        {items.map((x) => (
          <div key={x.title} className="border-b border-line py-3">
            <dt className="font-semibold">{x.title}</dt>
            <dd className="text-ink-2">{x.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
  return (
    <section aria-labelledby="kaina">
      <div className="wrap section grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="kaina" tabIndex={-1} className="outline-none">Terasos įrengimo kaina</h2>
          <p className="mt-4 max-w-[46ch] text-ink-2">Kainą sudaro medžiagos ir montavimo darbai. Lygindami pasiūlymus tikrinkite, ar įskaičiuotas karkasas, atramos ir tvirtinimo detalės.</p>
          <p className="note mt-5 max-w-[46ch] border-l-4 border-larch pl-4">
            Tai ne „Terasų meistrų“ kainoraštis. Orientyras paimtas iš{' '}
            <a href={marketPrice.url} rel="nofollow noopener" className="underline">
              „{marketPrice.source}“ skelbiamų kainų
            </a>{' '}
            ({marketPrice.date}): 15 m² terasos medžiagos su pardavėjo nuolaida ir įprasta meistrų darbo kaina.
          </p>
        </div>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {col('Medžiagos', marketPrice.materials, priceParts.materials)}
          {col('Montavimas', marketPrice.labour, priceParts.labour)}
        </div>
      </div>
    </section>
  )
}
