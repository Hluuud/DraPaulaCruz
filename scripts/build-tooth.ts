/**
 * Gera public/models/dente.bin a partir do SDF do dente (src/three/toothSDF.ts).
 * Rode depois de mexer nas proporções do dente:  npm run tooth
 *
 * Formato (little endian):
 *   header 48 bytes: 'TOOT' | nVerts u32 | nIdx u32 | bbox min f32[3] | bbox size f32[3] | reservado
 *   posições Int16[nVerts*3] (normalizadas sobre a caixa) + padding p/ 4 bytes
 *   normais  Int16[nVerts*3] (-32767..32767)               + padding
 *   índices  Uint16[nIdx]
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { buildTooth } from '../src/three/buildTooth'

const RESOLUTION = 132
const { positions, normals, indices } = buildTooth(RESOLUTION)
const nVerts = positions.length / 3
if (nVerts >= 65535) throw new Error(`vértices demais para Uint16: ${nVerts}`)

const min = [Infinity, Infinity, Infinity]
const max = [-Infinity, -Infinity, -Infinity]
for (let i = 0; i < positions.length; i++) {
  const k = i % 3
  min[k] = Math.min(min[k], positions[i])
  max[k] = Math.max(max[k], positions[i])
}
const size = max.map((v, k) => v - min[k])

const qPos = new Int16Array(positions.length)
for (let i = 0; i < positions.length; i++) {
  const k = i % 3
  qPos[i] = Math.round(((positions[i] - min[k]) / size[k]) * 65534 - 32767)
}
const qNrm = new Int16Array(normals.length)
for (let i = 0; i < normals.length; i++) qNrm[i] = Math.round(Math.max(-1, Math.min(1, normals[i])) * 32767)
const qIdx = new Uint16Array(indices)

const pad4 = (n: number) => n + ((4 - (n % 4)) % 4)
const header = Buffer.alloc(48)
header.write('TOOT', 0, 'ascii')
header.writeUInt32LE(nVerts, 4)
header.writeUInt32LE(qIdx.length, 8)
min.forEach((v, k) => header.writeFloatLE(v, 12 + k * 4))
size.forEach((v, k) => header.writeFloatLE(v, 24 + k * 4))

const body = (a: ArrayBufferView) => {
  const b = Buffer.alloc(pad4(a.byteLength))
  Buffer.from(a.buffer, a.byteOffset, a.byteLength).copy(b)
  return b
}
const out = Buffer.concat([header, body(qPos), body(qNrm), body(qIdx)])
mkdirSync('public/models', { recursive: true })
writeFileSync('public/models/dente.bin', out)
console.log(`dente.bin: ${nVerts} vértices, ${qIdx.length / 3} triângulos, ${(out.length / 1024).toFixed(0)} KB`)
