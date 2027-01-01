import { Link, useParams } from 'react-router-dom'
import { Img } from '../components/Img'
import { Seo } from '../components/Seo'
import { Arrow, QuoteCall } from '../components/Ui'
import { articles, getArticle } from '../data/articles'
import { articleSeo } from '../data/seo'
import NotFound from './NotFound'

export default function AdviceArticle() {
  const article = getArticle(useParams().slug ?? '')
  if (!article) return <NotFound />
  return (
    <>
      <article className="wrap pt-6 pb-14 lg:pt-8 lg:pb-20">
        <Seo entry={articleSeo(article.slug)!} />
        <Link to="/patarimai" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
          <Arrow back /> Visi patarimai
        </Link>
        <h1 className="mt-3 max-w-[18ch] !text-h1">{article.title}</h1>
        <div className="mt-7 grid gap-x-10 gap-y-9 lg:mt-10 lg:grid-cols-12">
          <div className="h-56 overflow-clip lg:sticky lg:top-28 lg:col-span-4 lg:h-[28rem]">
            <Img name={article.image} sizes="(min-width:1024px) 30vw, 92vw" priority />
          </div>
          <div className="grid max-w-[66ch] gap-9 lg:col-span-7 lg:col-start-6">
            {article.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="!text-h3">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-3">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-3 border-t border-line">
                    {s.list.map((l) => (
                      <li key={l} className="border-b border-line py-2.5">
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
                {s.link && (
                  <Link to={s.link.to} className="link mt-3">
                    {s.link.label} <Arrow />
                  </Link>
                )}
              </section>
            ))}
            <p className="note">Tai bendro pobūdžio informacija. Pirmenybę teikite pasirinktų lentų, alyvos ar atramų gamintojo nurodymams.</p>
          </div>
        </div>
        <nav aria-label="Kiti patarimai" className="mt-14 border-t-2 border-ink pt-5">
          <h2 className="!text-lg">Kiti patarimai</h2>
          <div className="mt-1 flex flex-wrap gap-x-10">
            {articles
              .filter((a) => a !== article)
              .map((a) => (
                <Link key={a.slug} to={`/patarimai/${a.slug}`} className="link">
                  {a.title} <Arrow />
                </Link>
              ))}
          </div>
        </nav>
      </article>
      <QuoteCall />
    </>
  )
}
