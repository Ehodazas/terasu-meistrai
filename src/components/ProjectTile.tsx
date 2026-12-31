import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { getSituation } from '../data/situations'
import { Img } from './Img'
import { Arrow } from './Ui'

interface Props {
  project: Project
  /** Nuotraukos aukštis arba proporcijos, pvz., 'h-48 lg:h-96'. */
  aspect: string
  sizes: string
  eager?: boolean
  priority?: boolean
  heading?: 'h2' | 'h3'
  state?: unknown
}

/** Nuotrauka su užrašo juosta – tokia pat „lenta“ kaip pradžios puslapyje. Paspaudžiama visa plytelė. */
export function ProjectTile({ project: p, aspect, sizes, eager, priority, heading: H = 'h3', state }: Props) {
  return (
    <article className="zoom-host relative flex h-full flex-col bg-spruce text-paper">
      <div className={`zoom overflow-clip ${aspect}`}>
        <Img name={p.images[0]} sizes={sizes} eager={eager} priority={priority} />
      </div>
      <div className="on-dark flex flex-1 items-center justify-between gap-4 px-4 py-3 lg:px-6 lg:py-4">
        <div>
          <H className="!text-lg leading-tight">
            <Link to={`/atlikti-darbai/${p.slug}`} state={state} className="decoration-larch decoration-2 underline-offset-4 after:absolute after:inset-0 hover:underline">
              {p.title}
            </Link>
          </H>
          <p className="mt-0.5 text-sm text-paper/85">
            {p.cover}, {getSituation(p.situation).label.toLowerCase()}
          </p>
        </div>
        <span className="text-larch max-lg:hidden">
          <Arrow />
        </span>
      </div>
    </article>
  )
}
