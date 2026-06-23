import './Combo.css'

export default function Combo() {
  return (
    <section id="combo">
      <span className="combo-leaf" style={{top:'-10px',left:'-40px'}}>🌿</span>
      <span className="combo-leaf" style={{bottom:'-20px',right:'-30px'}}>🍃</span>
      <div className="container">
        <div className="combo-inner">

          <div className="reveal">
            <p className="combo-eyebrow">✦ Melhor escolha ✦</p>
            <h2 className="combo-title">Guia PDF + App juntos<br />por <em>R$ 35</em></h2>
            <p className="combo-sub">Leia o protocolo no PDF e acompanhe cada dia no app — a combinação perfeita para resultados reais nos 30 dias.</p>
          </div>

          <div className="combo-card reveal" style={{transitionDelay:'.15s'}}>

            <div className="combo-products">
              <div className="combo-prod-pill">
                <span className="pill-icon">📗</span>
                <div className="pill-text">
                  <strong>Guia PDF Completo</strong>
                  <span>R$ 23,00</span>
                </div>
                <div className="pill-price">✔</div>
              </div>
              <div className="combo-plus">+</div>
              <div className="combo-prod-pill">
                <span className="pill-icon">🧠</span>
                <div className="pill-text">
                  <strong>App Mente Calma</strong>
                  <span>R$ 11,99</span>
                </div>
                <div className="pill-price">✔</div>
              </div>
            </div>

            <div className="combo-divider"></div>

            <div className="combo-saving">
              🏷️ Você economiza R$ 2,99 levando os dois
            </div>

            <div className="combo-preco-area">
              <p className="combo-de">De R$ 57,00</p>
              <div className="combo-valor"><small>R$</small> 35</div>
              <p className="combo-parcel">ou 2x de R$ 17,50 sem juros</p>
            </div>

            <a href="https://pay.hotmart.com/R104707710H?checkoutMode=10" className="btn-combo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              Quero o Combo Completo
            </a>
            <div className="combo-guarantee">
              🔒 Pagamento seguro &nbsp;•&nbsp; Acesso imediato ao PDF &nbsp;•&nbsp; App liberado na hora
            </div>

            <div className="combo-includes">
              <div className="combo-inc">5 módulos sobre TDAH e alimentação</div>
              <div className="combo-inc">Cardápio completo 30 dias</div>
              <div className="combo-inc">Checklist diário interativo no app</div>
              <div className="combo-inc">Histórico e calendário de progresso</div>
              <div className="combo-inc">10 receitas anti-hiperatividade</div>
              <div className="combo-inc">Lancheira escolar do foco</div>
              <div className="combo-inc">Guia de suplementos naturais</div>
              <div className="combo-inc">Dados salvos na nuvem — nunca perde</div>
              <div className="combo-inc">Rotina semanal completa</div>
              <div className="combo-inc">Instala na tela inicial do celular</div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
