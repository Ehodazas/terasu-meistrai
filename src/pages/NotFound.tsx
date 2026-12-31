import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { navigation } from '../data/content'

const entry = { path: '/404', title: 'Puslapis nerastas | Terasų meistrai', description: 'Tokio puslapio nėra. Pasirinkite vieną iš svetainės skilčių.' }

export default function NotFound() {
  return (
    <div className="wrap py-16 lg:py-28">
      <Seo entry={entry} noindex />
      <h1>Puslapis nerastas</h1>
      <p className="mt-4 max-w-[48ch] text-lg text-ink-2">Adresas pasikeitė arba įvestas su klaida. Pasirinkite skiltį:</p>
      <ul className="mt-5 flex flex-wrap gap-x-8">
        <li>
          <Link to="/" className="link">
            Pradžia
          </Link>
        </li>
        {navigation.map((n) => (
          <li key={n.to}>
            <Link to={n.to} className="link">
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
