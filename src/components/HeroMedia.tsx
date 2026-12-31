import { useEffect, useRef, useState } from 'react'
import { Img } from './Img'

/**
 * 18 sekundžių montažas, kuris kartojasi be pabaigos: matavimas, lentų tvirtinimas, klojimas, alyvavimas,
 * baigtos terasos. Įrašas siunčiamas tik po pirmojo vaizdo. Kol jo nėra (lėtas ryšys, duomenų taupymas,
 * įrenginyje pasirinktas mažesnis judesys), matoma pirmoji nuotrauka. Valdymo mygtuko nėra savininko prašymu.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const v = video.current!
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    if (saver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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

  const src = (size: number, ext: string) => `${import.meta.env.BASE_URL}video/terasos-${size}.${ext}`

  return (
    <div className="absolute inset-0 overflow-clip" data-testid="hero-video">
      <Img name="namas-stiklinis-fasadas" priority sizes="(min-width:1024px) 45rem, 100vw" className="object-[66%_70%]" />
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
      >
        <source media="(min-width: 1024px)" src={src(960, 'webm')} type="video/webm" />
        <source media="(min-width: 1024px)" src={src(960, 'mp4')} type="video/mp4" />
        <source src={src(640, 'webm')} type="video/webm" />
        <source src={src(640, 'mp4')} type="video/mp4" />
      </video>
    </div>
  )
}
