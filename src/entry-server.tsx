import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { allSeoRoutes } from './data/seo'
import { basename } from './lib/basename'
import { AppRoutes } from './routes'

/** Visi maršrutai, kuriuos reikia sugeneruoti (tie patys, kaip sitemap.xml). */
export const routes = allSeoRoutes.map((r) => r.path)

async function toHtml(location: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter basename={basename} location={location}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
    // Statiniam HTML visas turinys turi būti vietoje, o ne „išskaidytas“ srautui
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  return new Response(prelude).text()
}

/** Build metu: vieno maršruto HTML (scripts/prerender.mjs). */
export const render = (path: string) => toHtml((basename === '/' ? '' : basename) + path)
