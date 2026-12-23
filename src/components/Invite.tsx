import { useInView } from '../hooks/useInView'
import { Reveal, RevealTitle } from './Reveal'
import './Invite.css'

export function Invite() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.05, rootMargin: '0px 0px -8% 0px' })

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
              <a className="btn invite__btn" href="#contato">
                Agendar consulta
              </a>
            </Reveal>
          </div>
          <div className="invite__stage">
            <div className="smile">
              <div className="smile__bite" role="img" aria-label="Arcada dentária completa, abrindo e fechando a mordida">
                <img className="smile__upper" src="/img/arcada-superior.webp" width={975} height={531} alt="" loading="lazy" decoding="async" />
                <img className="smile__lower" src="/img/arcada-inferior.webp" width={975} height={531} alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
