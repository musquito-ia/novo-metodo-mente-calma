import './Modulos.css'

const modulos = [
  { num: '01', icon: '🧠', titulo: 'TDAH e Alimentação', desc: 'Entenda como a comida age diretamente no cérebro do seu filho e por que o eixo intestino-cérebro é a chave.', topics: ['Os 4 vilões da concentração', 'O que é o eixo intestino-cérebro', 'Por que o açúcar piora o TDAH'], delay: '0s' },
  { num: '02', icon: '🥗', titulo: 'Alimentos que Acalmam', desc: 'A lista completa de alimentos aliados do cérebro com TDAH — e como incluí-los na rotina sem drama.', topics: ['Ômega-3, ovos, aveia e banana', 'Magnésio para reduzir agitação', 'Probióticos e serotonina'], delay: '.1s' },
  { num: '03', icon: '🍱', titulo: 'Cardápio 30 Dias', desc: 'Semana a semana, refeição a refeição. Do café da manhã ao jantar, com opções práticas e adaptáveis.', topics: ['Semana 1 — Adaptação', 'Semana 2 — Consolidação', 'Semana 3 e 4 — Intensificação'], delay: '.2s' },
  { num: '04', icon: '🍭', titulo: 'Tirar o Açúcar Sem Trauma', desc: 'O plano de 4 semanas para substituição gradual — sem birra, sem sofrimento, com estratégias que realmente funcionam.', topics: ['Troca gradual semana a semana', 'Como conversar com seu filho', 'Substitutos naturais do açúcar'], delay: '.1s' },
  { num: '05', icon: '😴', titulo: 'Alimentação para Dormir Melhor', desc: 'Quebre o ciclo vicioso do sono ruim com os alimentos certos nas horas certas. Rotina noturna completa incluída.', topics: ['Alimentos que induzem o sono', 'O que evitar 2h antes de dormir', 'Ritual noturno dos 3 passos'], delay: '.2s' },
]

export default function Modulos() {
  return (
    <section id="oque">
      <div className="container">
        <div className="section-header reveal">
          <span className="tag">O que você vai receber</span>
          <h2>5 Módulos completos para<br />transformar a rotina do seu filho</h2>
          <p>Do entendimento científico às receitas práticas — tudo o que você precisa em um só lugar.</p>
        </div>
        <div className="modulos-grid">
          {modulos.map((m, i) => (
            <div key={i} className="modulo-card reveal" style={{transitionDelay: m.delay}}>
              <div className="modulo-num">{m.num}</div>
              <span className="modulo-icon">{m.icon}</span>
              <h3>{m.titulo}</h3>
              <p>{m.desc}</p>
              <div className="modulo-topics">
                {m.topics.map((t, j) => <div key={j} className="modulo-topic">{t}</div>)}
              </div>
            </div>
          ))}
          <div className="modulo-card reveal" style={{transitionDelay:'.3s', background:'linear-gradient(135deg,var(--verde-pale),#c7f0d4)'}}>
            <div className="modulo-num" style={{color:'rgba(45,106,79,0.2)'}}>+</div>
            <span className="modulo-icon">🎁</span>
            <h3>4 Bônus Exclusivos</h3>
            <p>Lancheira escolar ideal, 10 receitas anti-hiperatividade, guia de suplementos e rotina semanal completa.</p>
            <div className="modulo-topics">
              <div className="modulo-topic">Receitas que crianças adoram</div>
              <div className="modulo-topic">Guia de suplementos naturais</div>
              <div className="modulo-topic">Rotina matinal, tarde e noite</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
