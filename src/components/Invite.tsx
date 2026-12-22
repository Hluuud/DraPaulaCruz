import { whatsappHref } from '../content/site'
import { useInView } from '../hooks/useInView'
import { ToothStage } from '../three/ToothStage'
import { WhatsAppIcon } from './Icons'
import { Reveal, RevealTitle } from './Reveal'
import './Invite.css'

export function Invite() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.05, rootMargin: '0px 0px -8% 0px' })
  const external = whatsappHref().startsWith('http')

  return (
    <section className="invite" aria-labelledby="convite-title">
      <div ref={ref} className={`invite__panel ${inView ? 'is-open' : ''}`}>
        <div className="invite__inner container">
          <div className="invite__copy">
            <RevealTitle id="convite-title" className="h2 invite__title" lines={['Seu próximo sorriso', 'começa com', 'uma conversa.']} />
            <Reveal as="p" delay={0.15} className="lead invite__text">
              Será um prazer receber você e entender como podemos cuidar da sua saúde bucal.
            </Reveal>
            <Reveal delay={0.25}>
              <a className="btn invite__btn" href={whatsappHref()} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <WhatsAppIcon />
                Agendar pelo WhatsApp
              </a>
            </Reveal>
          </div>
          <div className="invite__stage">
            <ToothStage variant="invite" />
          </div>
        </div>
      </div>
    </section>
  )
}
