import './Prova.css'

const depoimentos = [
  { texto: 'Em duas semanas já notei diferença no sono do meu filho. Ele passou a dormir sem ficar virando na cama por horas. Nunca imaginei que a alimentação fazia tanta diferença.', nome: 'Fernanda R.', sub: 'Mãe do Miguel, 8 anos — TDAH', avatarBg: 'rgba(82,183,136,0.2)', avatar: '👩', delay: '0s' },
  { texto: 'O cardápio é muito prático. Consigo fazer tudo mesmo com a correria do dia a dia. O que me surpreendeu foi como meu filho aceitou as trocas — a estratégia de substituição funciona de verdade.', nome: 'Camila S.', sub: 'Mãe da Sofia, 6 anos — TDAH + ansiedade', avatarBg: 'rgba(231,111,81,0.2)', avatar: '👩\u200d🦱', delay: '.1s' },
  { texto: 'A professora me ligou no final do primeiro mês perguntando o que eu tinha feito diferente. O foco do Pedro em sala melhorou muito. Esse guia é um presente para mães como eu.', nome: 'Juliana M.', sub: 'Mãe do Pedro, 10 anos — TDAH combinado', avatarBg: 'rgba(149,213,178,0.2)', avatar: '👩\u200d🦳', delay: '.2s' },
]

export default function Prova() {
  return (
    <section id="prova">
      <div className="container">
        <div className="section-header reveal">
          <span className="tag" style={{background:'rgba(255,255,255,0.1)',color:'var(--verde-light)'}}>O que as mães dizem</span>
          <h2>Mães que já mudaram<br />a rotina do filho</h2>
        </div>
        <div className="depoimentos-grid">
          {depoimentos.map((d, i) => (
            <div key={i} className="depo-card reveal" style={{transitionDelay: d.delay}}>
              <div className="depo-stars">★★★★★</div>
              <p className="depo-text">"{d.texto}"</p>
              <div className="depo-author">
                <div className="depo-avatar" style={{background: d.avatarBg}}>{d.avatar}</div>
                <div className="depo-name">
                  <strong>{d.nome}</strong>
                  <span>{d.sub}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
