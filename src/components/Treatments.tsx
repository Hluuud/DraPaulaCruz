import { site } from '../content/site'
import { Reveal, RevealTitle } from './Reveal'
import './Treatments.css'

export function Treatments() {
  return (
    <section id="tratamentos" className="treatments" aria-labelledby="tratamentos-title">
      <div className="container">
        <header className="treatments__head">
          <RevealTitle id="tratamentos-title" className="h2" lines={['Cuidado em', 'cada detalhe.']} />
          <Reveal as="p" delay={0.15} className="lead treatments__intro">
            Cada tratamento começa com uma conversa: você entende o que será feito, por que e como, antes de qualquer etapa.
          </Reveal>
        </header>

        <ul className="treatments__grid" role="list">
          {site.treatments.map((t, i) => (
            <Reveal as="li" key={t.name} delay={0.08 * i} className="treat-card">
              <div className="treat-card__niche">
                <img className="treat-tooth" src="/img/dente.webp" width={320} height={400} alt="" loading="lazy" decoding="async" />
              </div>
              <h3 className="treat-card__name">{t.name}</h3>
              <p className="treat-card__desc">{t.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
