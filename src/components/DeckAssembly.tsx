import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { buildStages } from '../data/content'
import { beams, boards, box, GROUND, joists, LEN, line, poly, posts, pt, WID, type Box, type V } from '../lib/deck'
import { Img } from './Img'
import { Arrow } from './Ui'

function Solid({ b, tones }: { b: Box; tones: [string, string, string] }) {
  return (
    <>
      <path d={b.left} fill={tones[1]} />
      <path d={b.right} fill={tones[2]} />
      <path d={b.top} fill={tones[0]} />
    </>
  )
}


/** Etapo numeris ir linija iki detalės. */
const marks: { at: [number, number]; to: V }[] = [
  { at: [-10, 402], to: [222, 300, -60] },
  { at: [236, 414], to: [420, 300, -26] },
  { at: [330, 118], to: [388, 190, 0] },
  { at: [-120, -52], to: [90, 60, 3] },
]

/**
 * Terasa surenkama slenkant: atramos → sijos → lagės → lentos → baigta terasa.
 * Skiltis „prilimpa“ tik per CSS (.asm), todėl puslapio aukštis nuo kodo nepriklauso. Be JavaScript arba
 * sumažinus judesį rodomas sumontuotas brėžinys ir visi paaiškinimai.
 */
export function DeckAssembly() {
  const root = useRef<HTMLElement>(null)
  const [stage, setStage] = useState(3)

  useEffect(() => {
    const el = root.current!
    let frame = 0
    const read = () => {
      frame = 0
      const room = el.offsetHeight - window.innerHeight
      if (room < window.innerHeight * 0.8) return // nelimpanti versija
      const p = -el.getBoundingClientRect().top / room
      setStage(Math.max(0, Math.min(4, Math.floor(p * 5))))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    // Skaičiuojama tik kai skiltis netoli ekrano
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.addEventListener('scroll', onScroll, { passive: true })
          onScroll()
        } else window.removeEventListener('scroll', onScroll)
      },
      { rootMargin: '30% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const go = (i: number) => {
    const el = root.current!
    const room = el.offsetHeight - window.innerHeight
    if (room < window.innerHeight * 0.8) return setStage(i)
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / 5) * room, behavior: 'smooth' })
  }

  return (
    <section ref={root} aria-labelledby="konstrukcija" data-testid="assembly" data-stage={stage} className="asm on-dark bg-spruce text-paper">
      <div className="asm-in">
        <div className="wrap grid content-center gap-y-2.5 py-4 lg:h-full lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6 lg:py-8">
          <div className="lg:col-span-4 lg:self-center">
            <h2 id="konstrukcija">Kaip sukonstruota jūsų terasa</h2>
            <p className="mt-5 hidden max-w-[36ch] text-paper/85 lg:block">Slinkdami matote, kaip terasa surenkama nuo atramų iki lentų. Atramas ir atstumus kiekvienai terasai parenka specialistas.</p>
            <Link to="/patarimai/terasos-pagrindas" className="link mt-3 max-lg:!hidden">
              Kaip parenkamos atramos <Arrow />
            </Link>
          </div>
          <figure className="relative mx-auto w-full max-w-[min(100%,max(11rem,calc((100svh-32rem)*1.44)))] lg:col-span-8 lg:max-w-[min(100%,calc((100svh-17rem)*1.44))]">
            <svg viewBox="-345 -90 780 540" role="img" aria-labelledby="schema-t schema-d" className={`block h-auto w-full overflow-visible transition-opacity duration-500 ${stage === 4 ? 'opacity-0' : ''}`}>
              <title id="schema-t">Terasos konstrukcijos schema</title>
              <desc id="schema-d">Prie namo sienos ant atramų padėtos sijos, ant jų lagės, o ant lagių paklotos lentos. Dalis lentų nuimta, kad matytųsi karkasas.</desc>
              <g strokeLinejoin="round" stroke="#14211b" strokeWidth="1">
            {/* Gruntas */}
            <path d={poly([-30, -20, GROUND], [LEN + 40, -20, GROUND], [LEN + 40, WID + 40, GROUND], [-30, WID + 40, GROUND])} fill="#2f4a3d" stroke="#5d7a69" />

            {/* Namo siena: nuo jos bėga vanduo */}
            <path d={poly([0, -14, GROUND], [LEN, -14, GROUND], [LEN, -14, 66], [0, -14, 66])} fill="#4a6455" />
            <path d={poly([150, -14, 0], [270, -14, 0], [270, -14, 58], [150, -14, 58])} fill="#c3d3cc" />
            <path d={line([210, -14, 0], [210, -14, 58])} fill="none" />


            <g className="asm-layer" data-in={stage >= 0 || undefined}>
              {posts.map((p) => (
                <g key={`${p.x}-${p.y}`}>
                  <Solid b={box(p.x - 9, p.x + 9, p.y - 9, p.y + 9, -39, -36)} tones={['#dfe5dc', '#aab6ab', '#8c9a8f']} />
                  <Solid b={box(p.x - 3.5, p.x + 3.5, p.y - 3.5, p.y + 3.5, GROUND, -39)} tones={['#dfe5dc', '#b8c3b8', '#8c9a8f']} />
                </g>
              ))}
            </g>
            <g className="asm-layer" data-in={stage >= 1 || undefined}>
              {beams.map((b, i) => (
                <Solid key={i} b={b} tones={['#b98a50', '#a27540', '#7f5a2e']} />
              ))}
            </g>
            <g className="asm-layer" data-in={stage >= 2 || undefined}>
              {joists.map((b, i) => (
                <Solid key={i} b={b} tones={['#d8ad71', '#bd8f54', '#976c39']} />
              ))}
            </g>
            <g className="asm-layer" data-in={stage >= 3 || undefined}>
              {boards.map(({ b, grain }, i) => (
                <g key={i}>
                  <Solid b={b} tones={[i % 3 === 1 ? '#eec78f' : i % 3 === 2 ? '#e3b678' : '#e9be83', '#c99a5e', '#b38347']} />
                  <path pathLength={1} d={grain} fill="none" stroke="#b98a50" strokeWidth=".7" style={{ '--d': `${0.55 + i * 0.022}s` } as React.CSSProperties} />
                </g>
              ))}
            </g>
              </g>
              {marks.map((m, i) => {
                const [tx, ty] = pt(m.to)
                const on = stage === i
                return (
                  <g key={i} className="asm-mark" data-in={stage >= i || undefined}>
                    <line x1={m.at[0]} y1={m.at[1]} x2={tx} y2={ty} stroke="#f3f4ef" strokeWidth="1.6" />
                    <circle cx={tx} cy={ty} r="4" fill="#f3f4ef" />
                    <circle cx={m.at[0]} cy={m.at[1]} r="25" fill={on ? '#e6a653' : '#f3f4ef'} />
                    <text x={m.at[0]} y={m.at[1] + 10} textAnchor="middle" fontSize="29" fontWeight="700" fill="#18221d">
                      {i + 1}
                    </text>
                  </g>
                )
              })}
            </svg>
            <div aria-hidden={stage < 4} className={`absolute inset-0 transition-opacity duration-500 ${stage < 4 ? 'invisible opacity-0' : ''}`}>
              <Img name="namas-stiklinis-fasadas" sizes="(min-width:1024px) 60vw, 100vw" className="object-[60%_80%]" />
            </div>
          </figure>
          <ol className="grid max-lg:border-l-2 max-lg:border-[#4a6455] lg:col-span-12 lg:grid-cols-5 lg:border-t-2 lg:border-[#4a6455]">
            {buildStages.map((s, i) => (
              <li key={s.title} data-on={stage === i || undefined} className="group relative max-lg:pl-5 lg:pr-6">
                <span aria-hidden="true" className="absolute h-3.5 w-3.5 bg-[#4a6455] transition-colors duration-200 group-data-on:bg-larch max-lg:top-2.5 max-lg:-left-2 lg:-top-2 lg:left-0" />
                <button type="button" onClick={() => go(i)} aria-current={stage === i ? 'step' : undefined} className="block w-full pt-0.5 text-left opacity-75 transition-opacity duration-200 group-data-on:opacity-100 max-lg:min-h-8 lg:pt-4">
                  <span className="block font-semibold lg:text-lg">
                    {i + 1}. {s.title}
                  </span>
                  <span className="asm-text block text-sm">{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
