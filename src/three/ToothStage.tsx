import { lazy, Suspense, useState } from 'react'
import { useCan3D } from '../hooks/useCan3D'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SceneBoundary } from './SceneBoundary'
import { ToothFallback } from './ToothFallback'
import './ToothStage.css'

const HeroScene = lazy(() => import('./Scenes').then((m) => ({ default: m.HeroScene })))

const mobileQuery = '(max-width: 760px)'

type Props = { className?: string }

/**
 * Palco do elemento 3D: carrega a cena sob demanda, pausa fora da tela
 * e mantém a ilustração estática como substituta.
 */
export function ToothStage({ className = '' }: Props) {
  const can3D = useCan3D()
  const reduced = useReducedMotion()
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: '200px 0px', threshold: 0 })
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(mobileQuery).matches)
  const [ready, setReady] = useState(false)

  return (
    <div ref={ref} className={`tooth-stage ${ready ? 'is-ready' : ''} ${className}`.trim()}>
      <ToothFallback className="tooth-stage__fallback" />
      {can3D && (
        <div className="tooth-stage__canvas">
          <SceneBoundary>
            <Suspense fallback={null}>
              <HeroScene active={inView} reduced={reduced} mobile={mobile} onReady={() => setTimeout(() => { performance.mark('3d-ready'); setReady(true) }, 60)} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
