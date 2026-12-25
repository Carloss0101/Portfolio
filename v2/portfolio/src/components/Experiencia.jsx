import SectionTitle from './SectionTitle'

const experiences = [
  {
    period: '02 / Set de 2025 — Atual',
    title: 'Desenvolvedor Full Stack',
    role: 'Estágio · Lojas Quero-Quero S.A.',
    description:
      'Atuo no time web da VerdeCard, contribuindo para a manutenção e evolução dos sistemas relacionados ao cartão de crédito da empresa. No dia a dia, trabalho na correção de bugs e no desenvolvimento de novas funcionalidades em aplicações utilizadas pela operação, lidando com código legado e novas implementações, sempre focado na estabilidade dos sistemas, qualidade do código e aderência às regras de negócio.',
  },
]

function Experiencia() {
  return (
    <section className="exp" data-track>
      <div className="stick">
        <SectionTitle lines={['Exper', 'iênc', 'ia']} />
      </div>
      <div className="items">
        {experiences.map((experience) => (
          <article className="item fade" key={experience.period}>
            <div className="meta">{experience.period}</div>
            <h3 className="A">{experience.title}</h3>
            <div className="role">{experience.role}</div>
            <p>{experience.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experiencia
