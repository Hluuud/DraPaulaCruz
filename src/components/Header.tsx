import { useEffect, useState } from 'react'
import { whatsappHref, site } from '../content/site'
import './Header.css'

const nav = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#contato', label: 'Contato' },
]

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <span className="logo__name">{site.name.toUpperCase()}</span>
      <span className="logo__sub">Odontologia</span>
    </span>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const external = whatsappHref().startsWith('http')

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header__inner container">
        <a href="#inicio" className="header__logo" aria-label="Paula Cruz Odontologia, voltar ao início" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Principal">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="btn btn--outline btn--small header__cta"
          href={whatsappHref()}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          Agendar consulta
        </a>

        <button
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className="header__burger" aria-hidden="true" />
        </button>
      </div>

      <div id="menu-mobile" className="header__sheet" hidden={!open}>
        <nav aria-label="Menu">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn" href={whatsappHref()} onClick={() => setOpen(false)} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          Agendar consulta
        </a>
      </div>
    </header>
  )
}
