import { lazy, Suspense, useEffect, useState } from 'react'
import { useCan3D } from '../hooks/useCan3D'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SceneBoundary } from './SceneBoundary'
import { ToothFallback } from './ToothFallback'
import './ToothStage.css'

const HeroScene = lazy(() => import('./Scenes').then((m) => ({ default: m.HeroScene })))
const InviteScene = lazy(() => import('./Scenes').then((m) => ({ default: m.InviteScene })))

const mobileQuery = '(max-width: 760px)'

type Props = { variant: 'hero' | 'invite'; className?: string }

/**
 * Palco do elemento 3D: carrega a cena sob demanda, pausa fora da tela
 * e mantém a ilustração estática como substituta.
 */
export function ToothStage({ variant, className = '' }: Props) {
  const can3D = useCan3D()
  const reduced = useReducedMotion()
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: '200px 0px', threshold: 0 })
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(mobileQuery).matches)
  const [mount, setMount] = useState(false)
  const [ready, setReady] = useState(false)

  // Só começa a carregar o 3D quando o palco está perto da tela e o navegador está livre.
  useEffect(() => {
    if (!can3D || mount || !inView) return
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setMount(true), { timeout: 1200 })
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id)
    }
    const t = setTimeout(() => setMount(true), 300)
    return () => clearTimeout(t)
  }, [can3D, inView, mount])

  const Scene = variant === 'hero' ? HeroScene : InviteScene

  return (
    <div ref={ref} className={`tooth-stage tooth-stage--${variant} ${ready ? 'is-ready' : ''} ${className}`.trim()}>
      <ToothFallback className="tooth-stage__fallback" />
      {mount && (
        <div className="tooth-stage__canvas">
          <SceneBoundary>
            <Suspense fallback={null}>
              <Scene active={inView} reduced={reduced} mobile={mobile} onReady={() => setTimeout(() => setReady(true), 120)} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
