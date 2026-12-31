import { useEffect, useRef, useState } from 'react'
import { deckLayers, type LayerId } from '../data/content'

/*
 * Terasos konstrukcijos aksonometrija. Visi taškai apskaičiuojami iš matmenų (cm),
 * todėl proporcijos tikros. Sluoksniai nuimti pakopomis: lentos → lagės → sijos → atramos.
 */
type V = [number, number, number]
const C = Math.cos(Math.PI / 6)
const pt = ([x, y, z]: V) => [(x - y) * C, (x + y) * 0.5 - z] as const
const poly = (...v: V[]) => 'M' + v.map((p) => pt(p).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z'
const line = (...v: V[]) => 'M' + v.map((p) => pt(p).map((n) => n.toFixed(1)).join(' ')).join('L')

/** Stačiakampis gretasienis: matomos trys briaunos – viršus, kairė (+y) ir dešinė (+x). */
function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  return {
    top: poly([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
    left: poly([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]),
    right: poly([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]),
  }
}
type Box = ReturnType<typeof box>

const LEN = 460
const WID = 330
const BOARD = 14.5
const GAP = 1.8
const n = Math.floor(WID / (BOARD + GAP))
/** Lentos trumpėja pakopomis artyn žiūrovo. */
const boards = Array.from({ length: n }, (_, i) => {
  const y = i * (BOARD + GAP)
  const end = y < 130 ? LEN : y < 230 ? 300 : 150
  return { b: box(0, end, y, y + BOARD, 0, 3), grain: [0.32, 0.68].map((k) => line([4, y + BOARD * k, 3], [end - 4, y + BOARD * k, 3])).join('') }
})
const joists = Array.from({ length: 11 }, (_, i) => {
  const x = 8 + i * 44
  const y1 = x > 380 ? 200 : x > 290 ? 268 : WID - 4
  return box(x, x + 6, 0, y1, -16, 0)
})
const beams = [24, 164, 296].map((y) => box(0, LEN, y, y + 9, -36, -16))
const posts = [24, 164, 296].flatMap((y) => [26, 222, 420].map((x) => ({ x, y: y + 4.5 })))
const GROUND = -78

function Solid({ b, tones, d }: { b: Box; tones: [string, string, string]; d: number }) {
  return (
    <>
      {([['left', 1], ['right', 2], ['top', 0]] as const).map(([side, t]) => (
        <path key={side} pathLength={1} d={b[side]} fill={tones[t]} style={{ '--d': `${d}s` } as React.CSSProperties} />
      ))}
    </>
  )
}

/** Žymeklis: numeris ir linija iki detalės. */
const marks: Record<LayerId, { at: Pt2; to: V }> = {
  lentos: { at: [-120, -52], to: [90, 60, 3] },
  lages: { at: [330, 118], to: [388, 190, 0] },
  sijos: { at: [236, 414], to: [420, 300, -26] },
  atramos: { at: [-10, 402], to: [222, 300, -60] },
  vedinimas: { at: [-196, 372], to: [108, 370, -52] },
  vanduo: { at: [-318, 118], to: [40, 250, 4] },
}
type Pt2 = [number, number]

export function DeckDrawing() {
  // Užvedus pele dalis išryškinama laikinai, paspaudus – lieka pasirinkta
  const [hover, setHover] = useState<LayerId | null>(null)
  const [picked, setPicked] = useState<LayerId | null>(null)
  const active = hover ?? picked
  const over = (id: LayerId) => (e: React.PointerEvent) => e.pointerType === 'mouse' && setHover(id)
  const pick = (id: LayerId) => {
    setPicked(picked === id ? null : id)
    setHover(null)
  }
  const svg = useRef<SVGSVGElement>(null)
  const dim = (id: LayerId) => (active && active !== id ? 0.22 : 1)

  // Linijos nubrėžiamos tik jei schema dar žemiau ekrano; be JavaScript ji matoma iš karto
  useEffect(() => {
    const el = svg.current
    if (!el) return
    let first = true
    const io = new IntersectionObserver(
      ([e]) => {
        // Pirmas pranešimas ateina iškart: jei schema dar nematoma, paruošiama nubrėžti
        if (first && !e.isIntersecting && e.boundingClientRect.top > 0) el.classList.add('draw')
        first = false
        if (!e.isIntersecting) return
        el.classList.add('drawn')
        io.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      el.classList.remove('draw', 'drawn')
    }
  }, [])

  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12 lg:items-center" onPointerLeave={() => setHover(null)}>
      <figure className="lg:col-span-7">
        <svg ref={svg} viewBox="-345 -90 780 540" role="img" aria-labelledby="schema-t schema-d" className="h-auto w-full overflow-visible">
          <title id="schema-t">Terasos konstrukcijos schema</title>
          <desc id="schema-d">Terasa iš šono ir viršaus. Dalis lentų nuimta, todėl matomos lagės, po jomis sijos ir į gruntą įleistos atramos.</desc>
          <g strokeLinejoin="round" stroke="#14211b" strokeWidth="1">
            {/* Gruntas */}
            <path pathLength={1} d={poly([-30, -20, GROUND], [LEN + 40, -20, GROUND], [LEN + 40, WID + 40, GROUND], [-30, WID + 40, GROUND])} fill="#2f4a3d" stroke="#5d7a69" strokeDasharray="none" />

            {/* Namo siena: nuo jos bėga vanduo */}
            <path pathLength={1} d={poly([0, -14, GROUND], [LEN, -14, GROUND], [LEN, -14, 66], [0, -14, 66])} fill="#4a6455" />
            <path pathLength={1} d={poly([150, -14, 0], [270, -14, 0], [270, -14, 58], [150, -14, 58])} fill="#c3d3cc" />
            <path pathLength={1} d={line([210, -14, 0], [210, -14, 58])} fill="none" />

            <g className="layer" style={{ opacity: dim('atramos') }}>
              {posts.map((p) => (
                <g key={`${p.x}-${p.y}`}>
                  <Solid b={box(p.x - 9, p.x + 9, p.y - 9, p.y + 9, -39, -36)} tones={['#dfe5dc', '#aab6ab', '#8c9a8f']} d={0} />
                  <Solid b={box(p.x - 3.5, p.x + 3.5, p.y - 3.5, p.y + 3.5, GROUND, -39)} tones={['#dfe5dc', '#b8c3b8', '#8c9a8f']} d={0} />
                </g>
              ))}
            </g>
            <g className="layer" style={{ opacity: dim('sijos') }}>
              {beams.map((b, i) => (
                <Solid key={i} b={b} tones={['#b98a50', '#a27540', '#7f5a2e']} d={0.12} />
              ))}
            </g>
            <g className="layer" style={{ opacity: dim('lages') }}>
              {joists.map((b, i) => (
                <Solid key={i} b={b} tones={['#d8ad71', '#bd8f54', '#976c39']} d={0.24 + i * 0.02} />
              ))}
            </g>
            <g className="layer" style={{ opacity: dim('lentos') }}>
              {boards.map(({ b, grain }, i) => (
                <g key={i}>
                  <Solid b={b} tones={[i % 3 === 1 ? '#eec78f' : i % 3 === 2 ? '#e3b678' : '#e9be83', '#c99a5e', '#b38347']} d={0.4 + i * 0.022} />
                  <path pathLength={1} d={grain} fill="none" stroke="#b98a50" strokeWidth=".7" style={{ '--d': `${0.55 + i * 0.022}s` } as React.CSSProperties} />
                </g>
              ))}
            </g>
          </g>

          {/* Oras ir vanduo */}
          <g fill="none" strokeLinecap="round" strokeWidth="3.5">
            <g className="layer" style={{ opacity: dim('vedinimas') }} stroke="#f3f4ef">
              {[108, 176].map((x) => (
                <g key={x}>
                  <path pathLength={1} d={line([x, WID + 62, -52], [x, WID + 6, -52])} />
                  <path pathLength={1} d={line([x - 9, WID + 18, -52], [x, WID + 6, -52], [x + 9, WID + 18, -52])} />
                </g>
              ))}
            </g>
            <g className="layer" style={{ opacity: dim('vanduo') }} stroke="#9fd0dc">
              <path pathLength={1} d={line([40, 40, 4], [40, WID + 5, 4], [40, WID + 5, -44])} />
              <path pathLength={1} d={line([31, WID + 5, -33], [40, WID + 5, -46], [49, WID + 5, -33])} />
            </g>
          </g>

          {/* Numeriai */}
          {deckLayers.map((l, i) => {
            const m = marks[l.id]
            const [tx, ty] = pt(m.to)
            const on = active === l.id
            return (
              <g key={l.id} className="layer cursor-pointer" style={{ opacity: dim(l.id) }} onPointerEnter={over(l.id)} onClick={() => pick(l.id)}>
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
      </figure>

      <ol className="lg:col-span-5">
        {deckLayers.map((l, i) => (
          <li key={l.id} className="border-t border-paper/25 last:border-b">
            <button
              type="button"
              aria-pressed={picked === l.id}
              onClick={() => pick(l.id)}
              onPointerEnter={over(l.id)}
              className={`grid w-full grid-cols-[2.25rem_1fr] py-3.5 text-left transition-colors duration-150 ${active === l.id ? 'bg-spruce-2' : ''}`}
            >
              <span aria-hidden="true" className="pl-1 font-semibold text-larch">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold">{l.title}</span>
                <span className="block text-paper/85">{l.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
