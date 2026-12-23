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
              <img
                src="/img/clinica-jaleco-900.webp"
                srcSet="/img/clinica-jaleco-480.webp 480w, /img/clinica-jaleco-900.webp 900w"
                sizes="(max-width: 760px) 86vw, 40vw"
                width={900}
                height={1231}
                alt="Dra. Paula Cruz, de jaleco branco, ao lado do Dr. Leonardo Félix, de jaleco preto"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          <div ref={floatRef} className="about__float">
            <Reveal delay={0.25} className="about__float-inner">
              <img
                src="/img/clinica-sofa-900.webp"
                srcSet="/img/clinica-sofa-480.webp 480w, /img/clinica-sofa-900.webp 900w"
                sizes="(max-width: 760px) 62vw, 28vw"
                width={900}
                height={600}
                alt="Dr. Leonardo e Dra. Paula sorrindo, sentados em um sofá de couro"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
        </div>

        <div className="about__copy">
          <RevealTitle id="sobre-title" className="h2 about__title" lines={['Prazer, somos', 'Paula e Leonardo.']} />

          <Reveal delay={0.15} className="about__text">
            <p className="about__first">
              Acreditamos que cuidar do sorriso vai muito além da estética. É sobre saúde, autoestima, confiança e qualidade de vida.
            </p>
            <p>
              Nosso compromisso é oferecer um atendimento humanizado, com atenção a cada detalhe e respeito às necessidades
              individuais de cada paciente.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="about__doctors">
            {site.doctors.map((d) => (
              <div className="about__sign" key={d.title}>
                <h3 className="about__sign-name">{d.title}</h3>
                <p className="about__sign-role">
                  Cirurgi{d.title.startsWith('Dra') ? 'ã' : 'ão'}-Dentista{d.cro && `, ${d.cro}`}
                </p>
                <p className="about__sign-focus">{d.focus}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
