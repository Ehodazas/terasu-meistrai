import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { Seo } from '../components/Seo'
import { PageHead } from '../components/Ui'
import { articles } from '../data/articles'
import { seo } from '../data/seo'

export default function Advice() {
  return (
    <>
      <Seo entry={seo.advice} />
      <PageHead title="Patarimai apie terasas">
        <p>Kaip išsirinkti lentas, prižiūrėti medieną ir ką patikrinti prieš klojant dangą.</p>
      </PageHead>
      <ul className="wrap pb-16 lg:pb-24">
        {articles.map((a, i) => (
          <li key={a.slug} className="border-t-2 border-ink last:border-b-2">
            <article className="zoom-host relative grid grid-cols-[1fr_32%] items-center gap-x-5 py-5 lg:grid-cols-12 lg:gap-x-10 lg:py-7">
              <div className="lg:col-span-7">
                <h2 className="!text-h2">
                  <Link to={`/patarimai/${a.slug}`} className="decoration-larch-line decoration-[3px] underline-offset-8 after:absolute after:inset-0 hover:underline">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-2 text-ink-2">{a.excerpt}</p>
              </div>
              <div className="zoom aspect-square overflow-clip lg:col-span-5 lg:aspect-[21/9]">
                <Img name={a.image} sizes="(min-width:1024px) 38vw, 30vw" eager alt="" priority={i === 0} />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  )
}
