import './Hero.css'

export default function Hero() {
  return (
    <section id="hero">
      <span className="leaf-deco" style={{top:'10%',left:'-2%'}}>🌿</span>
      <span className="leaf-deco" style={{bottom:'8%',right:'2%'}}>🍃</span>
      <div className="hero-blob"></div>
      <div className="container">
        <div className="hero-left reveal">
          <p className="hero-eyebrow">✦ Método Mente Calma ✦</p>
          <h1 className="hero-title">
            Seu filho com TDAH pode ser<br />
            <em>mais calmo, focado<br />e dormir bem</em>
          </h1>
          <p className="hero-subtitle">
            Protocolo alimentar de 30 dias criado especialmente para mães que querem transformar o comportamento do filho — sem dieta radical, sem sofrimento, sem complicação.
          </p>
          <div className="hero-proof">
            <div className="proof-item"><span className="proof-dot"></span>Cardápio completo 30 dias</div>
            <div className="proof-item"><span className="proof-dot"></span>Receitas práticas</div>
            <div className="proof-item"><span className="proof-dot"></span>Entrega imediata PDF</div>
            <div className="proof-item"><span className="proof-dot"></span>App interativo disponível</div>
            <div className="proof-item"><span className="proof-dot"></span>Lancheira escolar</div>
          </div>
          <div className="hero-cta-area">
            <a href="#combo" className="btn-main">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              Ver Planos e Preços
            </a>
            <span className="hero-guarantee">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Pagamento seguro &nbsp;•&nbsp; Acesso imediato
            </span>
          </div>
        </div>
        <div className="book-wrap reveal" style={{transitionDelay:'.2s'}}>
          <div className="book-card">
            <span className="book-badge">📲 PDF Imediato</span>
            <span className="book-icon">📗</span>
            <h3>Método Mente Calma</h3>
            <p>Protocolo Alimentar 30 Dias</p>
            <div className="book-items">
              <div className="book-item">5 Módulos completos</div>
              <div className="book-item">Cardápio semana a semana</div>
              <div className="book-item">10 Receitas anti-hiperatividade</div>
              <div className="book-item">4 Bônus exclusivos</div>
              <div className="book-item">Guia de suplementos</div>
            </div>
            <div className="book-glow"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
