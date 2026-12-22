import { Reveal, RevealTitle } from './Reveal'
import './Pillars.css'

const pillars = [
  { title: 'Atendimento humanizado', text: 'Cada consulta tem tempo para ouvir você, tirar dúvidas e seguir no seu ritmo.' },
  { title: 'Atenção individualizada', text: 'O plano de tratamento é pensado para a sua rotina, suas necessidades e seus objetivos.' },
  { title: 'Compromisso com a saúde bucal', text: 'Prevenção e acompanhamento para cuidar do seu sorriso hoje e nos próximos anos.' },
  { title: 'Cuidado em cada detalhe', text: 'Do primeiro contato às orientações finais, cada etapa recebe a mesma atenção.' },
]

export function Pillars() {
  return (
    <section className="pillars" aria-labelledby="pilares-title">
      <div className="pillars__inner container">
        <div className="pillars__head">
          <RevealTitle id="pilares-title" className="h2" lines={['Uma experiência', 'de cuidado pensada', 'para você.']} />
        </div>

        <ol className="pillars__list" role="list">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={0.05} className={`pillar pillar--${i + 1}`}>
              <span className="pillar__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
