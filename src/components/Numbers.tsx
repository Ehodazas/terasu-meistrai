import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'

/**
 * Skaičius, kuris pasirodęs ekrane suskaičiuoja iki galo (vieną kartą). HTML iš karto yra galutinis,
 * todėl be JavaScript, sumažinus judesį ir ekrano skaitytuvui rodoma tikroji reikšmė.
 */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let first = true
    const io = new IntersectionObserver(
      ([e]) => {
        // Pirmas pranešimas ateina iš karto: jei skaičiaus dar nematyti, paruošiama pradžia
        if (first && !e.isIntersecting) setValue(0)
        first = false
        if (!e.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1500)
          setValue(Math.round(to * (1 - (1 - p) ** 3)))
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(ref.current!)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to])

  return (
    <span ref={ref}>
      <span aria-hidden="true" data-testid="count" className="tabular-nums">
        {value}+
      </span>
      <span className="sr-only">{to}+</span>
    </span>
  )
}

/** Du faktai apie įmonę nedideliuose langeliuose. Antrojo spalva priklauso nuo fono, kad langelis nuo jo atsiskirtų. Reikšmės – src/data/site.ts. */
export function Numbers({ second }: { second: string }) {
  const block = 'flex flex-col-reverse justify-end px-4 py-3.5 lg:px-5 lg:py-4'
  return (
    <dl data-testid="numbers" className="grid max-w-[30rem] grid-cols-2 gap-1.5">
      <div className={`${block} bg-larch text-ink`}>
        <dt className="mt-1 text-sm font-semibold">metų patirtis</dt>
        <dd className="text-h2 leading-none font-semibold tracking-[-0.03em]">
          <CountUp to={site.experience} />
        </dd>
      </div>
      <div className={`${block} ${second}`}>
        <dt className="mt-1 text-sm font-semibold">įgyvendintų projektų</dt>
        <dd className="text-h2 leading-none font-semibold tracking-[-0.03em]">
          <CountUp to={site.projectsDone} />
        </dd>
      </div>
    </dl>
  )
}
