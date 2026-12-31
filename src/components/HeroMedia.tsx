import { useEffect, useRef, useState } from 'react'
import { Img } from './Img'

/**
 * 18 sekundžių montažas, kuris kartojasi be pabaigos: matavimas, lentų tvirtinimas, klojimas, alyvavimas,
 * baigtos terasos. Įrašas siunčiamas tik po pirmojo vaizdo. Kol jo nėra (lėtas ryšys, duomenų taupymas,
 * įrenginyje pasirinktas mažesnis judesys), matomas pirmasis kadras – lentų klojimas.
 * Valdymo mygtuko nėra savininko sprendimu (nukrypimas nuo WCAG 2.2.2 užrašytas DESIGN.md).
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const v = video.current!
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    if (saver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Adresas nurodomas tik įkėlus puslapį: įrašytas į HTML jis „Safari“ neleido puslapiui baigti įsikelti
    const load = () => {
      const size = window.innerWidth >= 1024 ? 960 : 640
      const ext = v.canPlayType('video/webm; codecs="vp9"') === 'probably' ? 'webm' : 'mp4'
      v.src = `${import.meta.env.BASE_URL}video/terasos-${size}.${ext}`
    }
    let seen = true
    let loaded = false
    // Nematomas įrašas pristabdomas, kad netuštintų baterijos; grįžus tęsiasi pats
    const sync = () => {
      if (loaded && seen && !document.hidden) v.play().catch(() => {})
      else v.pause()
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      sync()
    })
    io.observe(v)
    let t = 0
    const onLoad = () => {
      t = window.setTimeout(() => {
        load()
        loaded = true
        sync()
      }, 600)
    }
    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad, { once: true })
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearTimeout(t)
      io.disconnect()
      window.removeEventListener('load', onLoad)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-clip" data-testid="hero-video">
      <Img name="lentu-klojimas" priority sizes="(min-width:1024px) 57vw, 100vw" />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setStarted(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${started ? '' : 'opacity-0'}`}
      />
    </div>
  )
}
