import { MeshBasicMaterial } from 'three'
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js'
import { gridSDF, GRID_OFFSET_Y, GRID_SCALE } from './toothSDF'

export type ToothBuffers = { positions: Float32Array; normals: Float32Array; indices: Uint32Array }

/**
 * Poligoniza o SDF do dente e refina o resultado:
 * 1. cada vértice é projetado de volta na superfície exata (some o aspecto "facetado");
 * 2. as normais vêm do gradiente do SDF, então o sombreado é liso como porcelana polida.
 * Roda num Web Worker (ver toothWorker.ts) para não travar a página.
 */
export function buildTooth(resolution: number): ToothBuffers {
  const K = 400
  const mc = new MarchingCubes(resolution, new MeshBasicMaterial(), false, false, 400000)
  const size = mc.size
  const field = mc.field
  const delta = 2 / size
  const iso = mc.isolation

  // Caixa que contém o dente (em coordenadas da grade): fora dela não vale calcular o SDF.
  const bx = 0.62 / GRID_SCALE
  const bz = 0.56 / GRID_SCALE
  const by0 = (-1.16 - GRID_OFFSET_Y) / GRID_SCALE
  const by1 = (0.92 - GRID_OFFSET_Y) / GRID_SCALE
  const outside = iso - 0.08 * K

  for (let zi = 0; zi < size; zi++) {
    const z = zi * delta - 1
    const zOut = Math.abs(z) > bz
    for (let yi = 0; yi < size; yi++) {
      const y = yi * delta - 1
      const row = zi * size * size + yi * size
      const yOut = zOut || y < by0 || y > by1
      for (let xi = 0; xi < size; xi++) {
        const x = xi * delta - 1
        field[row + xi] = yOut || Math.abs(x) > bx ? outside : iso - gridSDF(x, y, z) * K
      }
    }
  }
  mc.update()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const internal = mc as any
  const vCount: number = internal._vertexCount
  const iCount: number = internal._indexCount
  const positions = mc.positionArray.slice(0, vCount * 3)
  const normals = new Float32Array(vCount * 3)
  const indices = new Uint32Array(internal.indexArray.subarray(0, iCount))

  const e = delta * 0.25
  for (let i = 0; i < vCount; i++) {
    let x = positions[i * 3], y = positions[i * 3 + 1], z = positions[i * 3 + 2]
    for (let step = 0; step < 2; step++) {
      const d = gridSDF(x, y, z)
      const gx = (gridSDF(x + e, y, z) - gridSDF(x - e, y, z)) / (2 * e)
      const gy = (gridSDF(x, y + e, z) - gridSDF(x, y - e, z)) / (2 * e)
      const gz = (gridSDF(x, y, z + e) - gridSDF(x, y, z - e)) / (2 * e)
      const g2 = gx * gx + gy * gy + gz * gz || 1
      if (step === 0) {
        // Newton: leva o vértice até a superfície d = 0.
        x -= (d * gx) / g2
        y -= (d * gy) / g2
        z -= (d * gz) / g2
      } else {
        const gl = Math.sqrt(g2)
        normals[i * 3] = gx / gl
        normals[i * 3 + 1] = gy / gl
        normals[i * 3 + 2] = gz / gl
      }
    }
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
  }

  mc.geometry.dispose()
  ;(mc.material as MeshBasicMaterial).dispose()
  return { positions, normals, indices }
}
