/*
 * Forma do dente descrita como campo de distância (SDF).
 * Molar estilizado: coroa com cúspides suaves, colo delicado e duas raízes longas e afuniladas.
 * Coordenadas da "grade" vão de -1 a 1; `gridSDF` já aplica escala e deslocamento.
 */

type V3 = [number, number, number]

const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * h * k * (1 / 6)
}
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k)



/**
 * Raiz: tubo ao longo de uma curva de Bézier quadrática, afinando continuamente até a ponta.
 * Sem emendas, então o reflexo corre limpo de ponta a ponta.
 */
function sdRoot(x: number, y: number, z: number, p0: V3, p1: V3, p2: V3, r0: number, r1: number) {
  const at = (t: number, k: number) => {
    const u = 1 - t
    return u * u * p0[k] + 2 * u * t * p1[k] + t * t * p2[k]
  }
  const dist2 = (t: number) => {
    const dx = x - at(t, 0), dy = y - at(t, 1), dz = z - at(t, 2)
    return dx * dx + dy * dy + dz * dz
  }
  // Busca grossa + refinamento ternário do ponto mais próximo da curva.
  let best = 0
  let bestD = Infinity
  const N = 12
  for (let i = 0; i <= N; i++) {
    const d = dist2(i / N)
    if (d < bestD) (bestD = d), (best = i / N)
  }
  let lo = Math.max(best - 1 / N, 0)
  let hi = Math.min(best + 1 / N, 1)
  for (let i = 0; i < 14; i++) {
    const m1 = lo + (hi - lo) / 3
    const m2 = hi - (hi - lo) / 3
    if (dist2(m1) < dist2(m2)) hi = m2
    else lo = m1
  }
  const t = (lo + hi) / 2
  const r = r1 + (r0 - r1) * Math.pow(1 - t, 1.1)
  return Math.sqrt(dist2(t)) - r
}

/*
 * Perfil do corpo (coroa + tronco), de baixo para cima: [altura, meia-largura x, meia-largura z].
 * Interpolado com Catmull-Rom: a largura varia sem degraus, então a superfície não ondula.
 */
const PROFILE: V3[] = [
  [-0.3, 0.34, 0.28],
  [-0.1, 0.4, 0.325],
  [0.05, 0.47, 0.375], // colo
  [0.25, 0.56, 0.45],
  [0.5, 0.61, 0.485], // maior contorno da coroa: larga e roliça
  [0.75, 0.585, 0.46],
  [0.98, 0.5, 0.4],
]

function profileAt(y: number): [number, number] {
  const P = PROFILE
  const last = P.length - 1
  if (y <= P[0][0]) return [P[0][1], P[0][2]]
  if (y >= P[last][0]) return [P[last][1], P[last][2]]
  let i = 0
  while (y > P[i + 1][0]) i++
  // Hermite cúbico com tangentes por unidade de altura (Catmull-Rom não uniforme):
  // a inclinação do perfil é contínua, então não aparece vinco na superfície.
  const tangent = (k: number, c: 1 | 2) => {
    const a = P[Math.max(k - 1, 0)], b = P[Math.min(k + 1, last)]
    return (b[c] - a[c]) / (b[0] - a[0])
  }
  const p1 = P[i], p2 = P[i + 1]
  const h = p2[0] - p1[0]
  const t = (y - p1[0]) / h
  const t2 = t * t, t3 = t2 * t
  const h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2
  const at = (c: 1 | 2) => h00 * p1[c] + h10 * h * tangent(i, c) + h01 * p2[c] + h11 * h * tangent(i + 1, c)
  return [at(1), at(2)]
}

/** Cúspides: [x, z, altura extra, abertura]. Duas altas à esquerda e uma ombreira à direita, como na referência. */
const CUSPS: [number, number, number, number][] = [
  [-0.3, 0.14, 0.095, 0.07],
  [0.3, 0.15, 0.05, 0.065],
  [-0.28, -0.2, 0.075, 0.065],
  [0.3, -0.2, 0.045, 0.06],
]

/** Altura da face de mastigação: relevo largo e macio, com uma sela rasa no meio. */
function occlusalHeight(x: number, z: number) {
  let h = 0.86 - 0.04 * x
  for (const [cx, cz, a, w] of CUSPS) h += a * Math.exp(-((x - cx) * (x - cx) + (z - cz) * (z - cz)) / w)
  h -= 0.045 * Math.exp(-(x * x * 6 + z * z * 3.5) / 0.05)
  return h
}

/** Dente em coordenadas do modelo (altura total ~1,95, largura ~1). */
export function toothSDF(x: number, y: number, z: number) {
  // Corpo: seção "superelíptica" com largura dada pelo perfil.
  const [rx, rz] = profileAt(y)
  const n = 2.15
  const q = Math.pow(Math.pow(Math.abs(x) / rx, n) + Math.pow(Math.abs(z) / rz, n), 1 / n)
  let d = (q - 1) * Math.min(rx, rz)

  // Topo esculpido e base, com bordas bem arredondadas.
  d = smax(d, y - occlusalHeight(x, z), 0.3)
  d = smax(d, -0.26 - y, 0.26)

  // Duas raízes grossas que afinam até uma ponta arredondada; a direita é mais longa e se fecha para o centro.
  // Abaixo de y = 0,45 elas já não interferem na coroa, então o cálculo é pulado.
  if (y < 0.45) {
    const zr = z * 1.1
    const left = sdRoot(x, y, zr, [-0.24, -0.02, 0], [-0.43, -0.42, 0.01], [-0.5, -0.82, 0.03], 0.27, 0.04)
    const right = sdRoot(x, y, zr, [0.21, -0.02, 0], [0.3, -0.5, 0.01], [0.04, -0.94, 0.04], 0.27, 0.04)
    d = smin(d, smin(left, right, 0.1), 0.24)
  }
  return d
}

/* Ajuste para caber na grade [-1, 1] com margem. */
export const GRID_SCALE = 1.2
export const GRID_OFFSET_Y = 0.02

export const gridSDF = (x: number, y: number, z: number) =>
  toothSDF(x * GRID_SCALE, y * GRID_SCALE + GRID_OFFSET_Y, z * GRID_SCALE) / GRID_SCALE
