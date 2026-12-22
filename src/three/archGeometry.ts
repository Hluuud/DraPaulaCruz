import { useEffect, useState } from 'react'
import { BufferAttribute, BufferGeometry, Color } from 'three'

/**
 * Lê a arcada dentária pré-processada (scripts/process-arch.py).
 * Formato: ver o cabeçalho do script. Posições e normais vêm quantizadas.
 */

const TOOTH = new Color('#f9f6f0')
const GUM = new Color('#d3c3b2')

let cached: Promise<BufferGeometry> | null = null

async function load(): Promise<BufferGeometry> {
  const res = await fetch('/models/arcada.bin')
  if (!res.ok) throw new Error(`arcada.bin: ${res.status}`)
  const buf = await res.arrayBuffer()
  const dv = new DataView(buf)
  if (dv.getUint32(0, true) !== 0x48435241) throw new Error('arcada.bin inválido') // 'ARCH'

  const nVerts = dv.getUint32(4, true)
  const nIdx = dv.getUint32(8, true)
  const bmin = [dv.getFloat32(12, true), dv.getFloat32(16, true), dv.getFloat32(20, true)]
  const size = [dv.getFloat32(24, true), dv.getFloat32(28, true), dv.getFloat32(32, true)]

  const pad4 = (n: number) => n + ((4 - (n % 4)) % 4)
  let off = 48
  const qPos = new Int16Array(buf, off, nVerts * 3)
  off += pad4(nVerts * 3 * 2)
  const qNrm = new Int8Array(buf, off, nVerts * 3)
  off += pad4(nVerts * 3)
  const qCol = new Uint8Array(buf, off, nVerts * 3)
  off += pad4(nVerts * 3)
  const index = new Uint16Array(buf.slice(off, off + nIdx * 2))

  const position = new Float32Array(nVerts * 3)
  const normal = new Float32Array(nVerts * 3)
  const color = new Float32Array(nVerts * 3)
  const c = new Color()
  for (let i = 0; i < nVerts; i++) {
    for (let k = 0; k < 3; k++) {
      position[i * 3 + k] = bmin[k] + ((qPos[i * 3 + k] + 32767) / 65534) * size[k]
      normal[i * 3 + k] = qNrm[i * 3 + k] / 127
    }
    c.copy(TOOTH).lerp(GUM, qCol[i * 3] / 255)
    color[i * 3] = c.r
    color[i * 3 + 1] = c.g
    color[i * 3 + 2] = c.b
  }

  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(position, 3))
  geo.setAttribute('normal', new BufferAttribute(normal, 3))
  geo.setAttribute('color', new BufferAttribute(color, 3))
  geo.setIndex(new BufferAttribute(index, 1))
  // Centraliza no eixo horizontal; a base fica em y = 0.
  geo.translate(-(bmin[0] + size[0] / 2), 0, -(bmin[2] + size[2] / 2))
  geo.computeBoundingSphere()
  return geo
}

export function useArchGeometry() {
  const [geo, setGeo] = useState<BufferGeometry | null>(null)
  useEffect(() => {
    let alive = true
    cached ??= load()
    cached.then((g) => alive && setGeo(g)).catch((e) => console.warn('[3D] arcada indisponível:', e))
    return () => {
      alive = false
    }
  }, [])
  return geo
}
