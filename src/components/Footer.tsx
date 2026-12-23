import { instagramHref, site, whatsappHref } from '../content/site'
import { useInView } from '../hooks/useInView'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import './Footer.css'

const nav = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#contato', label: 'Contato' },
]

export function Footer() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.25, rootMargin: '0px' })
  const { contact } = site
  const year = new Date().getFullYear()

  return (
    <footer ref={ref} className={`footer ${inView ? 'is-visible' : ''}`}>
      <div className="footer__arch" aria-hidden="true" />

      <div className="footer__inner container">
        <div className="footer__top">
          <p className="footer__tagline">
            <span className="line-mask">
              <span>Cuidar do seu sorriso</span>
            </span>
            <span className="line-mask">
              <span style={{ ['--delay' as string]: '0.12s' }}>é cuidar de você.</span>
            </span>
          </p>

          <div className="footer__cols">
            <nav className="footer__col" aria-label="Rodapé">
              <h2 className="footer__col-title">Navegar</h2>
              <ul role="list">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer__col">
              <h2 className="footer__col-title">Contato</h2>
              <ul role="list">
                {site.doctors.map((d) => (
                  <li key={d.title}>
                    {d.whatsapp ? (
                      <a href={whatsappHref(d)} target="_blank" rel="noopener noreferrer" className="footer__with-icon">
                        <WhatsAppIcon />
                        {d.firstName}: {d.whatsappLabel}
                      </a>
                    ) : (
                      <span className="footer__with-icon footer__text">
                        <WhatsAppIcon />
                        {d.firstName}: a informar
                      </span>
                    )}
                  </li>
                ))}
                {site.doctors.map((d) => (
                  <li key={d.instagram}>
                    <a href={instagramHref(d)} target="_blank" rel="noopener noreferrer" className="footer__with-icon">
                      <InstagramIcon />@{d.instagram}
                    </a>
                  </li>
                ))}
                {contact.address.map((line) => (
                  <li key={line} className="footer__text">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__brand">
          <img
            className="footer__mark"
            src="/img/logo-claro.webp"
            width={1400}
            height={764}
            alt={`${site.title}, ${site.role}, Clínica Geral e Implantodontia`}
            loading="lazy"
            decoding="async"
          />

          <div className="footer__bottom">
            <span>
              © {year}{' '}
              {site.doctors.map((d) => (d.cro ? `${d.title} (${d.cro})` : d.title)).join(' & ')}
            </span>
            <a href="#inicio">Voltar ao topo</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
