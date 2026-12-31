import { Link } from 'react-router-dom'
import { QuoteForm } from '../components/QuoteForm'
import { Seo } from '../components/Seo'
import { Arrow, PageHead } from '../components/Ui'
import { GUIDE_LINK } from '../data/content'
import { seo } from '../data/seo'
import { site } from '../data/site'

export default function Contact() {
  return (
    <>
      <Seo entry={seo.contact} />
      <PageHead title="Kontaktai">
        <p>Paskambinkite, parašykite el. laišką arba užpildykite užklausą.</p>
      </PageHead>

      <div className="wrap grid gap-x-10 gap-y-12 pb-16 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-5">
          <dl className="border-t-2 border-ink">
            <Row label="Telefonas">
              <a href={site.phoneHref} className="link !text-lg">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                  <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />
                </svg>
                {site.phone}
              </a>{' '}
             
            </Row>
            <Row label="El. paštas">
              <a href={`mailto:${site.email}`} className="link break-all">
                {site.email}
              </a>{' '}
             
            </Row>
            <Row label="Darbo laikas">
              {site.hours.map((h) => (
                <p key={h.days} className="py-0.5">
                  {h.days}, {h.time}
                </p>
              ))}
            </Row>
            <Row label="Teritorija">
              <p className="py-0.5">
                {site.serviceArea.join(', ')}
              </p>
              <p className="py-0.5 text-ink-2">Dėl darbų kitur Lietuvoje pasiteiraukite.</p>
            </Row>
          </dl>
          {site.isPlaceholder && <p className="note mt-4 border-l-4 border-larch pl-4">Demonstracinė svetainė: telefonas, el. paštas, darbo laikas ir teritorija pavyzdiniai.</p>}
        </div>

        <section id="uzklausa" tabIndex={-1} aria-labelledby="uzklausa-t" className="outline-none lg:col-span-7">
          <h2 id="uzklausa-t">Gauti pasiūlymą</h2>
          <p className="mt-2 max-w-[58ch] text-ink-2">Nežinote, ką rašyti? Atsakykite į kelis klausimus, o atsakymus perkelsime į šią formą.</p>
          <Link to={GUIDE_LINK} className="link mb-4">
            Atsakyti į klausimus <Arrow />
          </Link>
          <QuoteForm />
        </section>
      </div>
    </>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-4 border-b border-line py-3 sm:grid-cols-[9rem_1fr]">
      <dt className="py-0.5 text-ink-2">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
