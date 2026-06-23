import './ParaQuem.css'

export default function ParaQuem() {
  return (
    <section id="paraquem">
      <div className="container">
        <div className="inner">
          <div className="reveal">
            <h2>Este guia é para você se…</h2>
            <div className="check-list">
              <div className="check-item">
                <div className="check-circle">✔</div>
                <p><strong>Seu filho tem TDAH diagnosticado ou suspeita</strong>e você quer apoio natural além do tratamento</p>
              </div>
              <div className="check-item">
                <div className="check-circle">✔</div>
                <p><strong>Está exausta com a agitação e a falta de foco</strong>e quer ver resultado real em 30 dias</p>
              </div>
              <div className="check-item">
                <div className="check-circle">✔</div>
                <p><strong>Quer tirar o açúcar sem birra e sem trauma</strong>com um método gentil e progressivo</p>
              </div>
              <div className="check-item">
                <div className="check-circle">✔</div>
                <p><strong>Precisa de receitas práticas para a rotina real</strong>sem ingredientes caros ou tempo infinito</p>
              </div>
              <div className="check-item">
                <div className="check-circle">✔</div>
                <p><strong>Quer que toda a família coma melhor</strong>sem separar refeições ou gerar conflito</p>
              </div>
            </div>
          </div>
          <div className="reveal" style={{transitionDelay:'.15s'}}>
            <div style={{background:'var(--branco)',borderRadius:'24px',padding:'36px',boxShadow:'var(--sombra)'}}>
              <h3 style={{color:'var(--verde)',fontSize:'1.4rem',marginBottom:'8px'}}>Este guia <span style={{color:'var(--laranja)'}}>não é</span> para você se…</h3>
              <div className="nao-list" style={{marginTop:0}}>
                <div className="nao-item">Quer solução mágica sem nenhum esforço</div>
                <div className="nao-item">Não está disposta a fazer nenhuma mudança</div>
                <div className="nao-item">Espera substituir o acompanhamento médico</div>
              </div>
              <div style={{marginTop:'28px',background:'var(--verde-pale)',borderRadius:'16px',padding:'20px'}}>
                <p style={{color:'var(--verde)',fontSize:'14px',fontWeight:600,marginBottom:'6px'}}>💚 Importante:</p>
                <p style={{color:'var(--texto2)',fontSize:'14px',lineHeight:'1.65'}}>Este guia tem caráter educativo e não substitui médico ou nutricionista. É um apoio prático para complementar o tratamento do seu filho.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
