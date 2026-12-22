import { useEffect, useState } from 'react'
import { BufferAttribute, BufferGeometry } from 'three'

/**
 * Lê o dente pré-gerado (public/models/dente.bin, criado por scripts/build-tooth.ts).
 * Formato: ver o cabeçalho do script. Nada é calculado no navegador.
 */

let cached: Promise<BufferGeometry> | null = null

async function load(): Promise<BufferGeometry> {
  const res = await fetch('/models/dente.bin')
  if (!res.ok) throw new Error(`dente.bin: ${res.status}`)
  const buf = await res.arrayBuffer()
  const dv = new DataView(buf)
  if (dv.getUint32(0, true) !== 0x544f4f54) throw new Error('dente.bin inválido') // 'TOOT'

  const nVerts = dv.getUint32(4, true)
  const nIdx = dv.getUint32(8, true)
  const bmin = [dv.getFloat32(12, true), dv.getFloat32(16, true), dv.getFloat32(20, true)]
  const size = [dv.getFloat32(24, true), dv.getFloat32(28, true), dv.getFloat32(32, true)]

  const pad4 = (n: number) => n + ((4 - (n % 4)) % 4)
  let off = 48
  const qPos = new Int16Array(buf, off, nVerts * 3)
  off += pad4(nVerts * 3 * 2)
  const qNrm = new Int16Array(buf, off, nVerts * 3)
  off += pad4(nVerts * 3 * 2)
  const index = new Uint16Array(buf.slice(off, off + nIdx * 2))

  const position = new Float32Array(nVerts * 3)
  const normal = new Float32Array(nVerts * 3)
  for (let i = 0; i < nVerts * 3; i++) {
    position[i] = bmin[i % 3] + ((qPos[i] + 32767) / 65534) * size[i % 3]
    normal[i] = qNrm[i] / 32767
  }

  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(position, 3))
  geo.setAttribute('normal', new BufferAttribute(normal, 3))
  geo.setIndex(new BufferAttribute(index, 1))
  geo.computeBoundingSphere()
  geo.computeBoundingBox()
  return geo
}

/** Começa o download do dente (idempotente): pode ser chamado antes de o 3D montar. */
export const loadToothGeometry = () => (cached ??= load())

export function useToothGeometry() {
  const [geo, setGeo] = useState<BufferGeometry | null>(null)
  useEffect(() => {
    let alive = true
    loadToothGeometry()
      .then((g) => alive && setGeo(g))
      .catch((e) => console.warn('[3D] dente indisponível:', e))
    return () => {
      alive = false
    }
  }, [])
  return geo
}
