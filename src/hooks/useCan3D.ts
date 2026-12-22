import { useState } from 'react'

type NavigatorExtras = Navigator & {
  connection?: { saveData?: boolean }
  deviceMemory?: number
}

/** Decide se vale renderizar WebGL: precisa de suporte e evita aparelhos muito modestos ou modo economia de dados. */
export function detect3D(): boolean {
  if (typeof window === 'undefined') return false
  const nav = navigator as NavigatorExtras
  if (nav.connection?.saveData) return false
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 2) return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    return !!gl
  } catch {
    return false
  }
}

export function useCan3D() {
  const [can] = useState(detect3D)
  return can
}
