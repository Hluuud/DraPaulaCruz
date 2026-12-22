import { instagramHref, site, whatsappHref } from '../content/site'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { Reveal, RevealTitle } from './Reveal'
import './Contact.css'

const Pending = ({ children = 'A informar' }: { children?: string }) => <span className="placeholder">{children}</span>

export function Contact() {
  const { contact } = site
  const wa = whatsappHref()
  const ig = instagramHref()
  const waExternal = wa.startsWith('http')

  return (
    <section id="contato" className="contact" aria-labelledby="contato-title">
      <div className="contact__inner container">
        <div className="contact__head">
          <RevealTitle id="contato-title" className="h2" lines={['Agende sua', 'consulta.']} />
          <Reveal as="p" delay={0.12} className="lead contact__lead">
            Envie uma mensagem pelo WhatsApp e combinamos o melhor dia e horário para você.
          </Reveal>
          <Reveal delay={0.2}>
            <a className="btn contact__btn" href={wa} {...(waExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <WhatsAppIcon />
              Conversar no WhatsApp
            </a>
          </Reveal>
        </div>

        <Reveal as="dl" delay={0.1} className="contact__list">
          <div className="contact__item">
            <dt>WhatsApp</dt>
            <dd>
              {contact.whatsapp ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="contact__link">
                  <WhatsAppIcon className="contact__icon" />
                  {contact.whatsappLabel || contact.whatsapp}
                </a>
              ) : (
                <Pending />
              )}
            </dd>
          </div>
          <div className="contact__item">
            <dt>Instagram</dt>
            <dd>
              {ig ? (
                <a href={ig} target="_blank" rel="noopener noreferrer" className="contact__link">
                  <InstagramIcon className="contact__icon" />@{contact.instagram}
                </a>
              ) : (
                <Pending />
              )}
            </dd>
          </div>
          <div className="contact__item">
            <dt>Consultório</dt>
            <dd>
              {contact.address.length ? (
                <address>
                  {contact.address.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                  {contact.mapsUrl && (
                    <a className="text-link" href={contact.mapsUrl} target="_blank" rel="noopener noreferrer">
                      Ver no mapa
                    </a>
                  )}
                </address>
              ) : (
                <Pending>Endereço a informar</Pending>
              )}
            </dd>
          </div>
          <div className="contact__item">
            <dt>Horários</dt>
            <dd>
              {contact.hours.length ? (
                <ul className="contact__hours" role="list">
                  {contact.hours.map((h) => (
                    <li key={h.days}>
                      <span>{h.days}</span>
                      <span>{h.hours}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <Pending>Horários a informar</Pending>
              )}
            </dd>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
