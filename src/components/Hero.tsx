import { useEffect, useState, type CSSProperties } from 'react'
import { site, whatsappHref } from '../content/site'
import { ToothStage } from '../three/ToothStage'
import { ArrowDown } from './Icons'
import './Hero.css'

const headline = ['Seu sorriso', 'merece um cuidado', 'especial.']

export function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setLoaded(true))
    return () => cancelAnimationFrame(id)
  }, [])
  const external = whatsappHref().startsWith('http')

  return (
    <section id="inicio" className={`hero ${loaded ? 'is-loaded' : ''}`} aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__stage">
          <div className="hero__arch" aria-hidden="true" />
          <div className="hero__arch-line" aria-hidden="true" />
          <ToothStage variant="hero" />
        </div>

        <div className="hero__copy">
          <h1 id="hero-title" className={`hero__title ${loaded ? 'is-visible' : ''}`}>
            {headline.map((line, i) => (
              <span className="line-mask" key={line}>
                <span style={{ '--delay': `${0.15 + i * 0.12}s` } as CSSProperties}>{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero__lead lead">
            Odontologia com atenção aos detalhes, cuidado individualizado e compromisso com o seu bem-estar.
          </p>

          <div className="hero__actions">
            <a className="btn" href={whatsappHref()} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              Agende sua consulta
            </a>
            <a className="text-link" href="#sobre">
              Conheça meu trabalho
            </a>
          </div>

          <p className="hero__id">
            <span className="hero__id-name">{site.title}</span>
            <span className="hero__id-role">{site.role}</span>
          </p>
        </div>

        <a className="hero__scroll" href="#sobre" aria-label="Rolar para a próxima seção">
          <ArrowDown />
        </a>
      </div>
    </section>
  )
}
