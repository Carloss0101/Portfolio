import SectionTitle from '../SectionTitle'

function Inicio() {
  return (
    <section className="track hero" data-track>
      <div className="stick">
        <SectionTitle as="h1" lines={['Carlos', 'Gonçalves']} />
        <div className="small">
          <b>●</b> Desenvolvedor Full Stack
        </div>
        <div className="small hint">Role ↓</div>
      </div>
    </section>
  )
}

export default Inicio
