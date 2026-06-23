import './Footer.css'

export default function Footer() {
  return (
    <>
      <section id="footer-cta" style={{position:'relative',overflow:'hidden'}}>
        <span className="leaf-bg" style={{top:'-20px',left:'-60px'}}>🌿</span>
        <span className="leaf-bg" style={{bottom:'-40px',right:'-40px'}}>🍃</span>
        <div className="container" style={{position:'relative',zIndex:1}}>
          <div className="reveal">
            <h2>Comece hoje os 30 dias<br />que vão mudar tudo</h2>
            <p>Uma criança que come melhor dorme melhor. Uma criança que dorme melhor foca melhor. E uma mãe que vê isso acontecer… respira.</p>
            <a href="#preco" className="btn-main" style={{margin:'0 auto'}}>
              💚 Quero o Guia — R$ 23
            </a>
          </div>
        </div>
      </section>
      <footer>
        <div className="container">
          <p>© 2025 Método Mente Calma — Todos os direitos reservados &nbsp;•&nbsp; Material educativo, não substitui acompanhamento médico</p>
        </div>
      </footer>
    </>
  )
}
