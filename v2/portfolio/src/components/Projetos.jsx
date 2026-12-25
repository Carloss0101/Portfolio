import SectionTitle from './SectionTitle'

const projects = [
  {
    number: '01',
    name: 'Simulação de Fake News',
    url: 'https://github.com/Carloss0101/Trabalho-Sistema-distribuidos',
    tags: ['Python', 'Sistemas Distribuídos', 'Simulação'],
    description:
      'Simulação da propagação de notícias falsas em uma população, com versões sequencial, paralela e distribuída. Modela diferentes estados de pessoas e como a informação se espalha entre vizinhos ao longo das gerações.',
  },
  {
    number: '02',
    name: 'Chat Online',
    url: 'https://github.com/Carloss0101/chat-online',
    tags: ['JavaScript', 'Node.js', 'WebSocket', 'PostgreSQL'],
    description:
      'Aplicação de chat com autenticação de usuários, canais e troca de mensagens em tempo real. Usa WebSocket no servidor e PostgreSQL para armazenar usuários, conversas e mensagens.',
  },
  {
    number: '03',
    name: 'Sistema de Finanças',
    url: 'https://github.com/Carloss0101/sistema-financas',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT'],
    description:
      'Sistema de gestão financeira com lançamentos, categorias, recorrências, boletos, painel e relatórios. Inclui autenticação de usuários e recursos de notificação.',
  },
  {
    number: '04',
    name: 'Organizador de Faculdade',
    url: 'https://github.com/Carloss0101/Organizador-Faculdade',
    tags: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    description:
      'Aplicação web para organizar atividades acadêmicas, como trabalhos e provas. Permite acompanhar prazos, visualizar tarefas por mês, identificar atividades atrasadas e marcar tarefas como concluídas.',
  },
]

function Projetos() {
  return (
    <section className="pj" data-track>
      <div className="stick">
        <SectionTitle lines={['Proje', 'tos']} />
      </div>
      <div className="pitems">
        {projects.map((project) => (
          <article className="pitem fade" key={project.number}>
            <div className="n">{project.number}</div>
            <h3 className="A">{project.name}</h3>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <p>{project.description}</p>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              Ver projeto →
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projetos
