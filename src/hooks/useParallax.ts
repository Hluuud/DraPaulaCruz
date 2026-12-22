import { useEffect, useRef } from 'react'

/**
 * Desloca o elemento verticalmente conforme ele atravessa a tela.
 * `strength` em px: deslocamento máximo para cima/baixo. Desativado com movimento reduzido.
 */
export function useParallax<T extends HTMLElement>(strength = 40) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let visible = false
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const progress = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)
      el.style.transform = `translate3d(0, ${(-progress * strength).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) onScroll()
    })
    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [strength])
  return ref
}
