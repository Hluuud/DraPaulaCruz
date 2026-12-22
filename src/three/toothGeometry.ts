import { useEffect, useState } from 'react'
import { BufferAttribute, BufferGeometry } from 'three'
import type { ToothBuffers } from './buildTooth'

const cache = new Map<number, Promise<BufferGeometry>>()

function toGeometry({ positions, normals, indices }: ToothBuffers) {
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(positions, 3))
  geo.setAttribute('normal', new BufferAttribute(normals, 3))
  geo.setIndex(new BufferAttribute(indices, 1))
  geo.computeBoundingSphere()
  geo.computeBoundingBox()
  return geo
}

async function buildOnMainThread(resolution: number) {
  const { buildTooth } = await import('./buildTooth')
  return toGeometry(buildTooth(resolution))
}

/** Gera a geometria do dente fora da thread principal (com cache por resolução). */
export function loadToothGeometry(resolution: number): Promise<BufferGeometry> {
  let p = cache.get(resolution)
  if (p) return p
  p = new Promise<BufferGeometry>((resolve) => {
    let worker: Worker
    try {
      worker = new Worker(new URL('./toothWorker.ts', import.meta.url), { type: 'module' })
    } catch {
      buildOnMainThread(resolution).then(resolve)
      return
    }
    worker.onmessage = (e: MessageEvent<ToothBuffers>) => {
      resolve(toGeometry(e.data))
      worker.terminate()
    }
    worker.onerror = () => {
      worker.terminate()
      buildOnMainThread(resolution).then(resolve)
    }
    worker.postMessage({ resolution })
  })
  cache.set(resolution, p)
  return p
}

export function useToothGeometry(resolution: number) {
  const [geo, setGeo] = useState<BufferGeometry | null>(null)
  useEffect(() => {
    let alive = true
    loadToothGeometry(resolution).then((g) => alive && setGeo(g))
    return () => {
      alive = false
    }
  }, [resolution])
  return geo
}
