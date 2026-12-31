import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { getSituation } from '../data/situations'
import { Img } from './Img'

interface Props {
  project: Project
  /** Nuotraukos proporcijos, pvz., 'aspect-[4/3]'. */
  aspect: string
  sizes: string
  eager?: boolean
  priority?: boolean
  heading?: 'h2' | 'h3'
  state?: unknown
}

/** Nuotrauka, po ja pavadinimas ir viena eilutė. Nuoroda antraštėje, paspaudžiama visa kortelė. */
export function ProjectTile({ project: p, aspect, sizes, eager, priority, heading: H = 'h3', state }: Props) {
  return (
    <article className="zoom-host relative">
      <div className={`zoom reveal overflow-clip ${aspect}`}>
        <Img name={p.images[0]} sizes={sizes} eager={eager} priority={priority} />
      </div>
      <H className="mt-3 !text-lg lg:mt-4">
        <Link to={`/atlikti-darbai/${p.slug}`} state={state} className="decoration-larch-2 decoration-[3px] underline-offset-4 after:absolute after:inset-0 hover:underline">
          {p.title}
        </Link>
      </H>
      <p className="text-sm text-ink-2">
        {p.cover}, {getSituation(p.situation).label.toLowerCase()}
      </p>
    </article>
  )
}
