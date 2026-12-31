import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { ImageKey } from '../data/images'
import { getProject } from '../data/projects'
import { Img } from './Img'

/** Pagrindinio banerio nuotraukos. `focus` – kuri dalis lieka matoma: telefone ir greta teksto. */
const slides: { project: string; image: ImageKey; focus: string }[] = [
  { project: 'wpc-terasa-prie-namo-pusyne', image: 'namas-stiklinis-fasadas', focus: 'object-[46%_60%] lg:object-[72%_70%]' },
  { project: 'daugiapakope-sodo-terasa', image: 'keli-lygiai-1', focus: 'object-[50%_60%] lg:object-[38%_60%]' },
  { project: 'pilka-wpc-terasa-su-suolu', image: 'wpc-poilsio-zona', focus: 'object-[70%_70%]' },
  { project: 'terasa-su-suolu-prie-stikliniu-duru', image: 'pakyla-prie-namo', focus: 'object-[60%_65%] lg:object-[45%_65%]' },
]

const HOLD = 4000
const BOARDS = 6
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Nuotraukos keičiasi kas 4 sekundes: nauja įslenka šešiomis lentomis, viena po kitos.
 * Sustoja paspaudus pauzę, pasirinkus nuotrauką, užvedus ant valdiklių, nuslinkus žemyn
 * ar perjungus skirtuką. Pasirinkus „sumažinti judesį“ savaime nesikeičia.
 */
export function HeroPhotos() {
  const [at, setAt] = useState(0)
  /** Nuotrauka, kuri šiuo metu „klojama“ virš esamos. */
  const [next, setNext] = useState<number | null>(null)
  const [playing, setPlaying] = useState(true)
  const [hold, setHold] = useState(false)
  /** Kitos nuotraukos siunčiamos tik po pirmojo vaizdo, kad jo nelėtintų. */
  const [ready, setReady] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const boards = useRef<HTMLDivElement>(null)
  const visible = useRef(true)

  useEffect(() => {
    if (calm()) setPlaying(false)
    const start = () => window.setTimeout(() => setReady(true), 1200)
    let t = 0
    const onLoad = () => (t = start())
    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad, { once: true })
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.3 })
    io.observe(root.current!)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('load', onLoad)
      io.disconnect()
    }
  }, [])

  const show = async (i: number) => {
    if (i === at || next !== null) return
    // Kol nuotrauka neįkelta, lieka esama – tuščio kadro nebūna
    const img = root.current?.querySelector<HTMLImageElement>(`[data-slide="${i}"] img`)
    try {
      if (img) {
        img.loading = 'eager'
        await img.decode()
      }
    } catch {
      return
    }
    if (calm()) setAt(i)
    else setNext(i)
  }

  useEffect(() => {
    if (!playing || hold || !ready || next !== null) return
    const t = window.setInterval(() => {
      if (visible.current && !document.hidden) void show((at + 1) % slides.length)
    }, HOLD)
    return () => window.clearInterval(t)
  })

  // Lentos įslenka iš dešinės, apatinė pirma; pabaigoje nauja nuotrauka tampa pagrindine
  useEffect(() => {
    if (next === null) return
    const rows = [...boards.current!.children] as HTMLElement[]
    const run = rows.map((row, i) =>
      row.animate([{ translate: '101% 0' }, { translate: '0 0' }], { duration: 760, delay: (BOARDS - 1 - i) * 85, easing: 'cubic-bezier(0.22, 0.8, 0.2, 1)', fill: 'both' }),
    )
    let live = true
    void Promise.all(run.map((a) => a.finished))
      .then(() => {
        if (!live) return
        setAt(next)
        setNext(null)
      })
      .catch(() => {})
    return () => {
      live = false
      run.forEach((a) => a.cancel())
    }
  }, [next])

  const shown = next ?? at
  const p = getProject(slides[shown].project)!
  const photo = (i: number) => <Img name={slides[i].image} priority={i === 0} eager={i !== 0} alt={i === 0 ? undefined : ''} sizes="(min-width:1024px) 45rem, 100vw" className={slides[i].focus} />

  return (
    <div ref={root} className="absolute inset-0" data-testid="hero-photos" data-at={shown}>
      {slides.map((s, i) =>
        i === 0 || ready ? (
          <div key={s.image} data-slide={i} aria-hidden={i !== at} className={`absolute inset-0 overflow-clip ${i === at ? '' : 'invisible'}`}>
            {photo(i)}
          </div>
        ) : null,
      )}
      {next !== null && (
        <div ref={boards} aria-hidden="true" className="absolute inset-0 overflow-clip">
          {Array.from({ length: BOARDS }, (_, i) => (
            <div key={i} className="absolute inset-x-0 overflow-clip" style={{ top: `${(i * 100) / BOARDS}%`, height: `calc(${100 / BOARDS}% + 1px)`, translate: '101% 0' }}>
              <div className="absolute inset-x-0" style={{ top: `calc(-${i} * (100% - 1px))`, height: `calc((100% - 1px) * ${BOARDS})` }}>
                {photo(next)}
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className="absolute top-3 right-3 flex items-stretch bg-paper lg:top-auto lg:right-0 lg:bottom-0"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)}
        onBlur={() => setHold(false)}
      >
        <Link to={`/atlikti-darbai/${p.slug}`} className="hidden min-h-11 items-center px-4 text-sm font-medium whitespace-nowrap underline-offset-4 hover:underline xl:flex">
          Projekto pavyzdys: {p.title.charAt(0).toLowerCase() + p.title.slice(1)}
        </Link>
        <div role="group" aria-label="Banerio nuotraukos" className="flex max-lg:hidden">
          {slides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              aria-label={`${i + 1} nuotrauka: ${getProject(s.project)!.title}`}
              aria-current={i === shown ? 'true' : undefined}
              onClick={() => {
                setPlaying(false)
                setReady(true)
                // Jei kitos nuotraukos dar neįdėtos, palaukiama vieno kadro
                requestAnimationFrame(() => void show(i))
              }}
              className="group grid h-11 w-8 place-items-center"
            >
              <span className={`h-1.5 w-6 transition-colors duration-150 ${i === shown ? 'bg-larch-2' : 'bg-line group-hover:bg-ink-2'}`} />
            </button>
          ))}
        </div>
        <PlayButton playing={playing} onClick={() => setPlaying(!playing)} what="nuotraukų keitimą" />
      </div>
    </div>
  )
}

/**
 * 18 sekundžių montažas: matavimas, lentų tvirtinimas, klojimas, alyvavimas, baigtos terasos.
 * Įrašas siunčiamas tik po pirmojo vaizdo. Kol jo nėra (lėtas ryšys, duomenų taupymas,
 * „sumažinti judesį“, senas formatas), matoma ta pati pirmoji nuotrauka. Šaltiniai – README.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  /** Lankytojo pasirinkimas svarbesnis už automatinį paleidimą. */
  const stopped = useRef(false)

  useEffect(() => {
    const v = video.current!
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    stopped.current = calm() || !!saver
    let seen = true
    let loaded = false
    const sync = () => {
      if (loaded && seen && !stopped.current && !document.hidden) v.play().catch(() => {})
      else v.pause()
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      sync()
    }, { threshold: 0.2 })
    io.observe(v)
    let t = 0
    const onLoad = () => (t = window.setTimeout(() => ((loaded = true), sync()), 600))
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
    if (playing) v.pause()
    else v.play().catch(() => {})
  }
  const src = (size: number, ext: string) => `${import.meta.env.BASE_URL}video/terasos-${size}.${ext}`

  return (
    <div className="absolute inset-0" data-testid="hero-video">
      <Img name="namas-stiklinis-fasadas" priority sizes="(min-width:1024px) 45rem, 100vw" className="object-[66%_70%]" />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setPlaying(true)
          setStarted(true)
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${started ? '' : 'opacity-0'}`}
      >
        <source media="(min-width: 1024px)" src={src(960, 'webm')} type="video/webm" />
        <source media="(min-width: 1024px)" src={src(960, 'mp4')} type="video/mp4" />
        <source src={src(640, 'webm')} type="video/webm" />
        <source src={src(640, 'mp4')} type="video/mp4" />
      </video>
      <div className="absolute top-3 right-3 bg-paper lg:top-auto lg:right-0 lg:bottom-0">
        <PlayButton playing={playing} onClick={toggle} what="vaizdo įrašą" />
      </div>
    </div>
  )
}

function PlayButton({ playing, onClick, what }: { playing: boolean; onClick: () => void; what: string }) {
  return (
    <button type="button" data-testid="hero-toggle" onClick={onClick} aria-label={`${playing ? 'Sustabdyti' : 'Paleisti'} ${what}`} className="grid h-11 w-11 place-items-center hover:bg-larch">
      <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="currentColor">
        <path d={playing ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 2l13 8-13 8z'} />
      </svg>
    </button>
  )
}

