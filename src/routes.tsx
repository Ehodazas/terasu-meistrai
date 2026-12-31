import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import About from './pages/About'
import Advice from './pages/Advice'
import AdviceArticle from './pages/AdviceArticle'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Materials from './pages/Materials'
import NotFound from './pages/NotFound'
import Planner from './pages/Planner'
import Privacy from './pages/Privacy'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Services from './pages/Services'

/*
 * Visi puslapiai viename faile sąmoningai: jų kodas mažas, o atskirai kraunami puslapiai
 * rodydavo „Įkeliama…“. Adresai nekeičiami – senos nuorodos turi veikti.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="paslaugos" element={<Services />} />
        <Route path="terasu-tipai" element={<Materials />} />
        <Route path="atlikti-darbai" element={<Projects />} />
        <Route path="atlikti-darbai/:slug" element={<ProjectDetail />} />
        <Route path="patarimai" element={<Advice />} />
        <Route path="patarimai/:slug" element={<AdviceArticle />} />
        <Route path="terasos-planuokle" element={<Planner />} />
        <Route path="apie-mus" element={<About />} />
        <Route path="kontaktai" element={<Contact />} />
        <Route path="privatumo-politika" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
