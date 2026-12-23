import { useEffect, useState } from 'react'
import { WhatsAppIcon } from './Icons'
import './WhatsAppFab.css'

/**
 * Atalho fixo de agendamento no celular: leva à seção de contato, onde se escolhe
 * o profissional. Some quando o convite ou o contato já estão na tela.
 */
export function WhatsAppFab() {
  const [pastHero, setPastHero] = useState(false)
  const [ctaVisible, setCtaVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const targets = document.querySelectorAll('.invite__btn, #contato')
    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      setCtaVisible(visible.size > 0)
    })
    targets.forEach((t) => io.observe(t))

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const show = pastHero && !ctaVisible
  return (
    <a className={`fab ${show ? 'is-shown' : ''}`} href="#contato" tabIndex={show ? 0 : -1} aria-hidden={!show}>
      <WhatsAppIcon />
      <span>Agendar</span>
    </a>
  )
}
