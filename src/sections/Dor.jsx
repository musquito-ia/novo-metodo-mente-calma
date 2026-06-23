import './Dor.css'

export default function Dor() {
  return (
    <section id="dor">
      <div className="container">
        <div className="inner">
          <div className="dor-text reveal">
            <span className="tag tag-laranja">Para você, mãe</span>
            <h2 style={{marginTop:'16px'}}>Eu sei o quanto<br /><span>é difícil…</span></h2>
            <p>Você não está sozinha. Milhões de mães passam exatamente pelo que você vive todos os dias — e a maioria não sabe que a <strong>alimentação pode mudar tudo isso.</strong></p>
            <div className="dor-list">
              <div className="dor-item">
                <span className="dor-emoji">😩</span>
                <div className="dor-item-text"><strong>Filho que não para quieto</strong>A agitação constante que esgota você e a família inteira</div>
              </div>
              <div className="dor-item">
                <span className="dor-emoji">😴</span>
                <div className="dor-item-text"><strong>Noites sem dormir</strong>Criança que leva horas para dormir e acorda agitada</div>
              </div>
              <div className="dor-item">
                <span className="dor-emoji">📚</span>
                <div className="dor-item-text"><strong>Dificuldade na escola</strong>Falta de foco, reclamações de professores, queda no rendimento</div>
              </div>
              <div className="dor-item">
                <span className="dor-emoji">🍬</span>
                <div className="dor-item-text"><strong>Dependência do açúcar</strong>Birra quando tenta tirar doces e ultraprocessados</div>
              </div>
            </div>
          </div>
          <div className="reveal" style={{transitionDelay:'.15s'}}>
            <div className="dor-quote">
              <p>"Você chegou até aqui porque seu filho importa mais do que tudo. E porque você sabe que algo pode melhorar — que aquela criança agitada pode ter uma versão mais calma e feliz de si mesma."</p>
              <div className="author">
                <div className="author-avatar">💚</div>
                <div className="author-info">
                  <strong>Método Mente Calma</strong>
                  <span>Protocolo Alimentar para TDAH</span>
                </div>
              </div>
            </div>
            <div className="stats-row">
              <div className="stat-box">
                <div className="stat-num">30%</div>
                <div className="stat-label">Menos hiperatividade em 5 semanas*</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">95%</div>
                <div className="stat-label">Da serotonina vem do intestino</div>
              </div>
            </div>
            <p style={{fontSize:'11px',color:'rgba(255,255,255,0.4)',marginTop:'10px',padding:'0 8px'}}>*Fonte: Journal of Child Psychology — estudo sobre dieta modificada e sintomas do TDAH.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
