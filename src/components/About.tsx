import { site } from '../content/site'
import { useParallax } from '../hooks/useParallax'
import { Reveal, RevealTitle } from './Reveal'
import './About.css'

export function About() {
  const floatRef = useParallax<HTMLDivElement>(46)
  const mainRef = useParallax<HTMLDivElement>(14)

  return (
    <section id="sobre" className="about" aria-labelledby="sobre-title">
      <div className="about__inner container">
        <div className="about__media">
          <Reveal className="about__photo-wrap">
            <div ref={mainRef} className="about__photo">
              {/* Foto provisória: substituir pelo ensaio profissional definitivo em public/img */}
              <picture>
                <source type="image/webp" srcSet="/img/paula-retrato-480.webp 480w, /img/paula-retrato-731.webp 731w" sizes="(max-width: 760px) 86vw, 34vw" />
                <img
                  src="/img/paula-retrato-731.jpg"
                  srcSet="/img/paula-retrato-480.jpg 480w, /img/paula-retrato-731.jpg 731w"
                  sizes="(max-width: 760px) 86vw, 34vw"
                  width={731}
                  height={1130}
                  alt="Retrato em preto e branco da Dra. Paula Cruz"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </Reveal>

          <div ref={floatRef} className="about__float">
            <Reveal delay={0.25} className="about__float-inner">
              <picture>
                <source type="image/webp" srcSet="/img/paula-blazer-384.webp" />
                <img
                  src="/img/paula-blazer-384.jpg"
                  width={384}
                  height={776}
                  alt="Dra. Paula Cruz de blazer branco, sentada no consultório"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </Reveal>
          </div>

          <div className="about__ring" aria-hidden="true" />
        </div>

        <div className="about__copy">
          <RevealTitle id="sobre-title" className="h2 about__title" lines={['Prazer, sou', 'a Dra. Paula.']} />

          <Reveal delay={0.15} className="about__text">
            <p className="about__first">
              Acredito que cuidar do sorriso vai muito além da estética. É sobre saúde, autoestima, confiança e qualidade de vida.
            </p>
            <p>
              Meu compromisso é oferecer um atendimento humanizado, com atenção a cada detalhe e respeito às necessidades
              individuais de cada paciente.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="about__sign">
            <span className="about__sign-name">{site.title}</span>
            <span className="about__sign-role">
              {site.role}
              {site.cro && <> &nbsp;|&nbsp; {site.cro}</>}
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
