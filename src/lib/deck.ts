/*
 * Terasos konstrukcijos aksonometrija. Visi taškai apskaičiuojami iš matmenų (cm),
 * todėl proporcijos tikros. Dalis lentų nuimta, kad matytųsi karkasas.
 */
export type V = [number, number, number]
const C = Math.cos(Math.PI / 6)
export const pt = ([x, y, z]: V) => [(x - y) * C, (x + y) * 0.5 - z] as const
export const poly = (...v: V[]) => 'M' + v.map((p) => pt(p).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z'
export const line = (...v: V[]) => 'M' + v.map((p) => pt(p).map((n) => n.toFixed(1)).join(' ')).join('L')

/** Stačiakampis gretasienis: matomos trys briaunos – viršus, kairė (+y) ir dešinė (+x). */
export function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  return {
    top: poly([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
    left: poly([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]),
    right: poly([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]),
  }
}
export type Box = ReturnType<typeof box>

export const LEN = 460
export const WID = 330
const BOARD = 14.5
const GAP = 1.8
const n = Math.floor(WID / (BOARD + GAP))
/** Artimiausios lentos trumpesnės, kad matytųsi lagės ir sijos. */
export const boards = Array.from({ length: n }, (_, i) => {
  const y = i * (BOARD + GAP)
  const end = y < 130 ? LEN : y < 230 ? 300 : 150
  return { b: box(0, end, y, y + BOARD, 0, 3), grain: [0.32, 0.68].map((k) => line([4, y + BOARD * k, 3], [end - 4, y + BOARD * k, 3])).join('') }
})
export const joists = Array.from({ length: 11 }, (_, i) => {
  const x = 8 + i * 44
  const y1 = x > 380 ? 200 : x > 290 ? 268 : WID - 4
  return box(x, x + 6, 0, y1, -16, 0)
})
export const beams = [24, 164, 296].map((y) => box(0, LEN, y, y + 9, -36, -16))
export const posts = [24, 164, 296].flatMap((y) => [26, 222, 420].map((x) => ({ x, y: y + 4.5 })))
export const GROUND = -78
