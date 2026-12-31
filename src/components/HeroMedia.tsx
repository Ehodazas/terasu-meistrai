import { useEffect, useRef, useState } from 'react'
import { Img } from './Img'

/**
 * 18 sekundžių montažas, kuris kartojasi be pabaigos: matavimas, lentų tvirtinimas, klojimas, alyvavimas,
 * baigtos terasos. Įrašas siunčiamas tik po pirmojo vaizdo. Kol jo nėra (lėtas ryšys, duomenų taupymas,
 * įrenginyje pasirinktas mažesnis judesys), matomas pirmasis kadras – lentų klojimas.
 * Pauzės mygtukas nedidelis, bet būtinas: ilgiau nei 5 s judantį vaizdą turi būti galima sustabdyti (WCAG 2.2.2).
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  /** Lankytojo pasirinkimas svarbesnis už automatinį paleidimą. */
  const stopped = useRef(false)
  const load = useRef<() => void>(() => {})

  useEffect(() => {
    const v = video.current!
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    stopped.current = !!saver || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Adresas nurodomas tik įkėlus puslapį: įrašytas į HTML jis „Safari“ neleido puslapiui baigti įsikelti
    load.current = () => {
      if (v.src) return
      const size = window.innerWidth >= 1024 ? 960 : 640
      const ext = v.canPlayType('video/webm; codecs="vp9"') === 'probably' ? 'webm' : 'mp4'
      v.src = `${import.meta.env.BASE_URL}video/terasos-${size}.${ext}`
    }
    let seen = true
    let loaded = false
    // Nematomas įrašas pristabdomas, kad netuštintų baterijos; grįžus tęsiasi pats
    const sync = () => {
      if (loaded && seen && !stopped.current && !document.hidden) v.play().catch(() => {})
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
        if (!stopped.current) load.current()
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

  const toggle = () => {
    const v = video.current!
    stopped.current = playing
    if (playing) return v.pause()
    load.current()
    v.play().catch(() => {})
  }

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
        onPlaying={() => {
          setStarted(true)
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${started ? '' : 'opacity-0'}`}
      />
      {/* Maža, pusiau skaidri ikona; paspaudžiama sritis 44 × 44 px */}
      <button type="button" data-testid="hero-toggle" onClick={toggle} aria-label={playing ? 'Sustabdyti vaizdo įrašą' : 'Paleisti vaizdo įrašą'} className="on-dark group absolute right-1 bottom-1 grid h-11 w-11 place-items-center lg:right-3 lg:bottom-3">
        <span className="grid h-7 w-7 place-items-center bg-ink/60 text-white transition-colors duration-150 group-hover:bg-ink">
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-3 w-3" fill="currentColor">
            <path d={playing ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 2l13 8-13 8z'} />
          </svg>
        </span>
      </button>
    </div>
  )
}
