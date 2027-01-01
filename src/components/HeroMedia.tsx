import { useEffect, useRef } from 'react'
import { Img } from './Img'

const dir = `${import.meta.env.BASE_URL}video/terasos-`

/**
 * Paleidimas dar neįkėlus svetainės kodo. Įrašytas į HTML iškart po <video>, todėl nelaukia nei kodo, nei kitų nuotraukų.
 * Matuota 2027-01-01: pagrindinis vaizdas (LCP) dėl to nepavėluoja, įrašas pasirodo apie 2,4 s anksčiau.
 * Lėtu ryšiu (iki 3 Mb/s) įrašas atimtų liniją iš kodo ir nuotraukų, todėl ten jis mažesnis ir paleidžiamas po „load“.
 * „Safari“ (GestureEvent) įrašas, paprašytas anksčiau, gali neleisti puslapiui baigti įsikelti, todėl ten paleidžiama iškart po „load“.
 * Mažesnis judesys ir duomenų taupymas – lieka nuotrauka. Pereinant iš kito puslapio tą patį daro useEffect.
 */
const START = `(function(v){var c=navigator.connection;if(c&&c.saveData||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var l=c&&(c.effectiveType!=='4g'||c.downlink<3);function go(){if(v.src)return;v.muted=true;v.src='${dir}'+(l||innerWidth<1024?640:960)+(v.canPlayType('video/webm; codecs="vp9"')==='probably'?'.webm':'.mp4');var p=v.play();p&&p.catch(function(){})}v.start=go;v.addEventListener('playing',function(){v.style.opacity=1});(l||'GestureEvent' in window)&&document.readyState!=='complete'?addEventListener('load',go):go()})`

type Startable = HTMLVideoElement & { start?: () => void }

/**
 * 18 sekundžių montažas, kuris kartojasi be pabaigos: matavimas, lentų tvirtinimas, klojimas, alyvavimas,
 * baigtos terasos. Nuotrauka po juo – tas pats pirmasis kadras, todėl įrašui pasirodžius vaizdas nešokteli.
 * Valdymo mygtuko nėra savininko sprendimu (nukrypimas nuo WCAG 2.2.2 užrašytas DESIGN.md).
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = video.current! as Startable
    if (!v.start) {
      // Atėjus iš kito puslapio HTML įrašytas scenarijus nevykdomas
      const s = document.createElement('script')
      s.textContent = `${START}(document.querySelector('[data-testid=hero-video] video'))`
      document.head.append(s)
      s.remove()
    }
    let seen = true
    // Nematomas įrašas pristabdomas, kad netuštintų baterijos; grįžus tęsiasi pats
    const sync = () => {
      if (!v.src) return
      if (seen && !document.hidden) v.play().catch(() => {})
      else v.pause()
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      sync()
    })
    io.observe(v)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <div className="absolute inset-0 overflow-clip" data-testid="hero-video">
      <Img name="lentu-klojimas" priority sizes="(min-width:1024px) 57vw, 100vw" />
      <video
        ref={video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        suppressHydrationWarning
        className="absolute inset-0 h-full w-full object-cover opacity-0"
      />
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `${START}(document.currentScript.previousElementSibling)` }} />
    </div>
  )
}
