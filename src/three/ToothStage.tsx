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

  // O topo da página monta o 3D na hora; o convite só quando está perto da tela.
  useEffect(() => {
    if (can3D && !mount && (variant === 'hero' || inView)) setMount(true)
  }, [can3D, inView, mount, variant])

  const Scene = variant === 'hero' ? HeroScene : InviteScene

  return (
    <div ref={ref} className={`tooth-stage tooth-stage--${variant} ${ready ? 'is-ready' : ''} ${className}`.trim()}>
      <ToothFallback className="tooth-stage__fallback" />
      {mount && (
        <div className="tooth-stage__canvas">
          <SceneBoundary>
            <Suspense fallback={null}>
              <Scene active={inView} reduced={reduced} mobile={mobile} onReady={() => setTimeout(() => { performance.mark(`3d-ready-${variant}`); setReady(true) }, 60)} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
