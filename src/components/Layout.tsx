import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { CallButton } from './CallButton'
import { Footer } from './Footer'
import { Header } from './Header'

const positions = new Map<string, number>()
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Slinkimo vieta: naujas puslapis – į viršų arba į #inkarą, „Atgal“ ir „Pirmyn“ – ten,
 * kur lankytojas buvo. Pakeitus tik filtrą (?…) puslapis nejuda.
 */
function ScrollManager() {
  const { key, pathname, hash } = useLocation()
  const type = useNavigationType()
  const prev = useRef<{ pathname: string } | null>(null)

  useEffect(() => {
    const save = () => positions.set(key, window.scrollY)
    // Pradinės vietos nematuojame (tai priverstų naršyklę perskaičiuoti visą puslapį): pajudėjus ją įrašys „scroll“
    if (!positions.has(key)) positions.set(key, 0)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key])

  useIsoLayoutEffect(() => {
    const first = prev.current === null
    const samePage = prev.current?.pathname === pathname
    prev.current = { pathname }
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (first) {
      // Naršyklė pati nustato vietą; inkarą pakartojame, kai įkelti šriftai
      if (target) document.fonts?.ready.then(() => window.scrollY < 40 && target.scrollIntoView())
      return
    }
    if (type === 'POP' && positions.has(key)) {
      // Be „return“: naujos naršyklės iš scrollTo grąžina Promise, o React jį laikytų valymo funkcija ir sugriūtų
      window.scrollTo({ top: positions.get(key)!, behavior: 'instant' })
      return
    }
    if (target) {
      target.scrollIntoView({ behavior: 'instant' })
      target.focus({ preventScroll: true })
      return
    }
    if (samePage) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Ekrano skaitytuvai sužino apie naują puslapį
    document.getElementById('turinys')?.focus({ preventScroll: true })
  }, [key, pathname, hash, type])

  return null
}

export function Layout() {
  useEffect(() => {
    window.history.scrollRestoration = 'auto'
  }, [])
  return (
    <>
      <a href="#turinys" className="fixed top-2 left-2 z-50 -translate-y-24 bg-ink px-5 py-3 font-semibold text-paper focus:translate-y-0">
        Pereiti prie turinio
      </a>
      <Header />
      <main id="turinys" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <CallButton />
      <ScrollManager />
    </>
  )
}
