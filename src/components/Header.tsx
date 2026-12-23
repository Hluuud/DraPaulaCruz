import { useEffect, useState } from 'react'
import { site } from '../content/site'
import './Header.css'

const nav = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#contato', label: 'Contato' },
]

export function Logo() {
  return (
    <span className="logo">
      <img className="logo__mark" src="/img/monograma.webp" width={160} height={232} alt="" />
      <span className="logo__names">
        {site.doctors.map((d) => (
          <span key={d.title}>{d.title}</span>
        ))}
      </span>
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

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header__inner container">
        <a href="#inicio" className="header__logo" aria-label={`${site.title}, voltar ao início`} onClick={() => setOpen(false)}>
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

        <a className="btn btn--outline btn--small header__cta" href="#contato">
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
        <a className="btn" href="#contato" onClick={() => setOpen(false)}>
          Agendar consulta
        </a>
      </div>
    </header>
  )
}
