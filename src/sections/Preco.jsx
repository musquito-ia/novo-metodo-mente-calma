import './Preco.css'

export default function Preco() {
  return (
    <section id="preco">
      <div className="container">
        <div className="inner">
          <div className="preco-left reveal">
            <span className="tag" style={{marginBottom:'16px'}}>Tudo por um valor simbólico</span>
            <h2>Invista na calma,<br />foco e sono do seu filho</h2>
            <p>Escolha o que faz mais sentido para você — o guia em PDF, o app interativo, ou os dois juntos para o resultado completo.</p>
          </div>

          <div className="combo-banner reveal" style={{transitionDelay:'.1s'}}>
            <h3>💛 Leve os dois e economize!</h3>
            <p>Guia PDF + App Mente Calma por apenas <strong>R$ 23</strong> — você tem o protocolo completo na palma da mão.</p>
          </div>

          <div className="produtos-grid reveal" style={{transitionDelay:'.2s'}}>
            <div className="produto-card ebook">
              <span className="prod-badge">📄 Mais vendido</span>
              <span className="prod-icon">📗</span>
              <div className="prod-title">Guia PDF<br />Método Mente Calma</div>
              <div className="prod-desc">5 módulos completos + 4 bônus exclusivos para transformar a alimentação do seu filho</div>
              <div className="prod-de">De R$ 57,00</div>
              <div className="prod-valor"><small>R$</small> 23</div>
              <div className="prod-parcel">ou 2x de R$ 11,50 sem juros</div>
              <div className="prod-features">
                <div className="prod-feat ebook-feat">5 Módulos completos sobre TDAH</div>
                <div className="prod-feat ebook-feat">Cardápio completo 30 dias</div>
                <div className="prod-feat ebook-feat">10 receitas anti-hiperatividade</div>
                <div className="prod-feat ebook-feat">Lancheira escolar do foco</div>
                <div className="prod-feat ebook-feat">Guia de suplementos naturais</div>
                <div className="prod-feat ebook-feat">Acesso imediato — PDF no celular</div>
              </div>
              <a href="https://pay.hotmart.com/R104707710H?checkoutMode=10" className="btn-compra-prod btn-ebook">
                🛒 Quero o Guia — R$ 23
              </a>
              <p className="prod-secure">🔒 Pagamento seguro • Acesso imediato</p>
            </div>

            <div className="produto-card app">
              <span className="prod-badge app-badge">📲 Novo!</span>
              <span className="prod-icon">🧠</span>
              <div className="prod-title">App Mente Calma<br />Protocolo Interativo</div>
              <div className="prod-desc">O protocolo de 30 dias em forma de app — com checklist diário, histórico e receitas na palma da mão</div>
              <div className="prod-de">&nbsp;</div>
              <div className="prod-valor"><small>R$</small> 11<small>,99</small></div>
              <div className="prod-parcel">pagamento único • acesso vitalício</div>
              <div className="prod-features">
                <div className="prod-feat">Checklist diário dos 30 dias</div>
                <div className="prod-feat">Histórico e calendário de progresso</div>
                <div className="prod-feat">Sequência de dias 🔥 e estatísticas</div>
                <div className="prod-feat">10 receitas com modo de preparo</div>
                <div className="prod-feat">Dados salvos na nuvem — nunca perde</div>
                <div className="prod-feat">Instala na tela inicial do celular</div>
              </div>
              <a href="https://pay.hotmart.com/W104787015N?checkoutMode=10" className="btn-compra-prod btn-app" target="_blank" rel="noreferrer">
                📲 Quero o App — R$ 11,99
              </a>
              <p className="prod-secure">☁️ Funciona no celular, tablet e PC</p>
            </div>
          </div>

          <div className="garantia-box reveal" style={{transitionDelay:'.3s'}}>
            <span className="garantia-icon">🛡️</span>
            <div className="garantia-text">
              <strong>Satisfação garantida</strong>
              <p>Se você não ficar satisfeita com o conteúdo, entre em contato e resolveremos. Seu filho merece o melhor.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
