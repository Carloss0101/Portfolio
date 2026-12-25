import SectionTitle from './SectionTitle'

function Contato() {
  return (
    <section className="track contato" data-track>
      <div className="stick">
        <div className="small" style={{ marginBottom: '1rem' }}>
          Próximo projeto?
        </div>
        <SectionTitle lines={['Vamos', 'Conversar']} />
        <div className="links">
          <a href="mailto:contato.carlosedu1@gmail.com">E-mail</a>
          <a href="https://github.com/Carloss0101/" target="_blank" rel="noopener">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/carlos0101/"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contato
