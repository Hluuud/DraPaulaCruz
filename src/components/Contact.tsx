import { instagramHref, site, whatsappHref } from '../content/site'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { Reveal, RevealTitle } from './Reveal'
import './Contact.css'

export function Contact() {
  const { contact } = site

  return (
    <section id="contato" className="contact" aria-labelledby="contato-title">
      <div className="contact__inner container">
        <div className="contact__head">
          <RevealTitle id="contato-title" className="h2" lines={['Agende sua', 'consulta.']} />
          <Reveal as="p" delay={0.12} className="lead contact__lead">
            Escolha com quem quer falar e envie uma mensagem pelo WhatsApp. O consultório é o mesmo.
          </Reveal>
        </div>

        <div className="contact__body">
          <Reveal delay={0.1} className="contact__doctors">
            {site.doctors.map((d) => (
              <div className="contact__doctor" key={d.title}>
                <h3 className="contact__name">{d.title}</h3>
                <p className="contact__cro">{d.cro || 'CRO a informar'}</p>
                {d.whatsapp ? (
                  <>
                    <a
                      className="btn contact__btn"
                      href={whatsappHref(d)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon />
                      WhatsApp {d.title.split(' ')[0]} {d.firstName}
                    </a>
                    <p className="contact__phone">{d.whatsappLabel}</p>
                  </>
                ) : (
                  <p className="contact__pending">
                    <WhatsAppIcon />
                    WhatsApp a informar
                  </p>
                )}
                <a className="contact__link" href={instagramHref(d)} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon className="contact__icon" />@{d.instagram}
                </a>
              </div>
            ))}
          </Reveal>

          <Reveal as="dl" delay={0.15} className="contact__list">
            <div className="contact__item">
              <dt>Consultório</dt>
              <dd>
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
              </dd>
            </div>
            <div className="contact__item">
              <dt>Horários</dt>
              <dd>
                <ul className="contact__hours" role="list">
                  {contact.hours.map((h) => (
                    <li key={h.days}>
                      <span>{h.days}</span>
                      <span>{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
