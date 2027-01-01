import { Link } from 'react-router-dom'
import { GUIDE_LINK, navigation } from '../data/content'
import { services } from '../data/services'
import { site } from '../data/site'
import { Demo } from './Demo'
import { Logo } from './Logo'

const year = 2026
const a = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-9'

export function Footer() {
  return (
    <footer className="on-dark bg-spruce text-paper">
      <div className="wrap pt-12 pb-24 md:pb-12 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-paper/85">Medinių ir WPC terasų įrengimas {site.region} (pavyzdinis regionas).</p>
          </div>
          <nav aria-label="Paslaugos" className="max-sm:hidden lg:col-span-3">
            <h2 className="!text-base !tracking-normal">Paslaugos</h2>
            <ul className="mt-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/paslaugos#${s.slug}`} className={a}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Puslapiai" className="max-sm:col-span-2 lg:col-span-2">
            <h2 className="!text-base !tracking-normal">Svetainė</h2>
            <ul className="mt-3 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6">
              {navigation.map((n) => (
                <li key={n.to} className={n.to === '/paslaugos' ? 'sm:hidden' : ''}>
                  <Link to={n.to} className={a}>
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={GUIDE_LINK} className={a}>
                  Terasos užklausa
                </Link>
              </li>
            </ul>
          </nav>
          <div className="col-span-2 lg:col-span-3">
            <h2 className="!text-base !tracking-normal">Kontaktai</h2>
            <ul className="mt-3">
              <li>
                <a href={site.phoneHref} className={a}>
                  {site.phone}
                </a>{' '}
                <Demo />
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={`${a} break-all`}>
                  {site.email}
                </a>
              </li>
              <li className="py-1.5">
                {site.hours[0].days}, <span className="whitespace-nowrap">{site.hours[0].time}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-x-8 gap-y-2 border-t border-paper/25 pt-6 text-sm text-paper/85 lg:flex-row lg:items-center">
          <p className="lg:mr-auto">
            © {year} {site.name}
            {site.isPlaceholder && '. Demonstracinė svetainė: įmonė, kontaktai ir projektai pavyzdiniai, nuotraukos – Unsplash, vaizdo įrašas – Pexels.'}
          </p>
          <Link to="/privatumo-politika" className={a}>
            Privatumo politika
          </Link>
        </div>
      </div>
    </footer>
  )
}
