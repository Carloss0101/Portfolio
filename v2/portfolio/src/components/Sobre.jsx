import SectionTitle from './SectionTitle'

function Sobre() {
  return (
    <section className="track sobre" data-track>
      <div className="stick">
        <p className="fade">
          Sou estudante de Engenharia de Software na UTFPR – Cornélio Procópio.
          <br />
          <br />
          Tenho experiência com Java (Spring Boot), Go (Golang), JavaScript,
          React, HTML e CSS, atuando no desenvolvimento e manutenção de
          aplicações web. Busco sempre aplicar boas práticas de programação,
          organização de código e criar soluções eficientes para os problemas
          do dia a dia.
          <br />
          <br />
          Atualmente, estou focado em aprofundar meus conhecimentos em
          desenvolvimento back-end, estudando arquitetura de software, APIs e
          banco de dados, além de desenvolver projetos práticos que ampliem
          minha experiência técnica.
        </p>
        <SectionTitle lines={['Sobre', 'Mim']} />
      </div>
    </section>
  )
}

export default Sobre
