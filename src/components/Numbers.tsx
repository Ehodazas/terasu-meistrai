import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'

/**
 * Skaičius, kuris pasirodęs ekrane suskaičiuoja iki galo (vieną kartą). HTML iš karto yra galutinis,
 * todėl be JavaScript, sumažinus judesį ir ekrano skaitytuvui rodoma tikroji reikšmė.
 */
function CountUp({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let first = true
    const io = new IntersectionObserver(
      ([e]) => {
        // Pirmas pranešimas ateina iš karto: jei skaičiaus dar nematyti, paruošiama pradžia
        if (first && !e.isIntersecting) setValue(from)
        first = false
        if (!e.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1500)
          setValue(Math.round(from + (to - from) * (1 - (1 - p) ** 3)))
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
  }, [from, to])

  return (
    <span ref={ref}>
      <span aria-hidden="true" data-testid="count" className="tabular-nums">
        {value}
      </span>
      <span className="sr-only">{to}</span>
    </span>
  )
}

/** Du faktai apie įmonę dviejų spalvų blokuose. Reikšmės – src/data/site.ts. */
export function Numbers() {
  const block = 'flex flex-col-reverse justify-end px-5 py-6 lg:px-9 lg:py-8'
  const number = 'text-[clamp(2.75rem,1.9rem+3.4vw,4.75rem)] leading-none font-semibold tracking-[-0.04em]'
  return (
    <div data-testid="numbers">
      <dl className="grid grid-cols-2">
        <div className={`${block} bg-larch text-ink`}>
          <dt className="mt-2 font-semibold">metais pradėjome dirbti</dt>
          <dd className={number}>
            <CountUp from={1990} to={site.since} />
          </dd>
        </div>
        <div className={`${block} bg-ink text-paper`}>
          <dt className="mt-2 font-semibold">įgyvendintų projektų</dt>
          <dd className={number}>
            <CountUp from={0} to={site.projectsDone} />
          </dd>
        </div>
      </dl>
    </div>
  )
}
