import Inicio from './components/Inicio/Inicio'
import Sobre from './components/Sobre'
import FaixaTecnologias from './components/FaixaTecnologias'
import Experiencia from './components/Experiencia'
import Projetos from './components/Projetos'
import Contato from './components/Contato'
import usePortfolioAnimations from './hooks/usePortfolioAnimations'

function App() {
  usePortfolioAnimations()

  return (
    <main>
      <Inicio />
      <Sobre />
      <FaixaTecnologias />
      <Experiencia />
      <Projetos />
      <Contato />
    </main>
  )
}

export default App