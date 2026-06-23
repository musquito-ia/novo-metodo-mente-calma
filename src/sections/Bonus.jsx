import './Bonus.css'

const bonus = [
  { num: 1, icon: '🍱', titulo: 'Lancheira Escolar do Foco', desc: 'Fórmula completa: 1 proteína + 1 fruta + 1 carboidrato complexo + água. Inclui opções práticas e o que nunca colocar.', delay: '0s' },
  { num: 2, icon: '🍳', titulo: '10 Receitas Anti-Hiperatividade', desc: 'Panqueca de banana, bolinho de aveia, vitamina do foco, mousse de cacau, frango crocante e muito mais.', delay: '.1s' },
  { num: 3, icon: '💊', titulo: 'Guia de Suplementos Naturais', desc: 'Ômega-3, magnésio, zinco, ferro, vitamina D e probióticos — o que a ciência diz sobre cada nutriente no TDAH.', delay: '.1s' },
  { num: 4, icon: '📋', titulo: 'Rotina Semanal Completa', desc: 'Manhã, tarde e noite estruturadas para o cérebro com TDAH — porque rotina é tão importante quanto a alimentação.', delay: '.2s' },
]

export default function Bonus() {
  return (
    <section id="bonus">
      <div className="container">
        <div className="section-header reveal">
          <span className="tag">Bônus inclusos</span>
          <h2>Tudo isso vem junto<br />sem custo adicional</h2>
        </div>
        <div className="bonus-grid">
          {bonus.map((b) => (
            <div key={b.num} className="bonus-card reveal" style={{transitionDelay: b.delay}}>
              <div className="bonus-badge">{b.icon}</div>
              <div className="bonus-info">
                <span className="bonus-tag">Bônus {b.num}</span>
                <h4>{b.titulo}</h4>
                <p>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
