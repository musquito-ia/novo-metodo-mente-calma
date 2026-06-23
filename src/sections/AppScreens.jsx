import './AppScreens.css'
import ScreenHoje from './ScreenHoje'
import ScreenHistorico from './ScreenHistorico'
import ScreenReceitas from './ScreenReceitas'

export default function AppScreens() {
  return (
    <section id="app-screens">
      <div className="container">
        <div className="section-header reveal">
          <span className="tag" style={{marginBottom:'16px'}}>📲 Veja como funciona</span>
          <h2>O protocolo completo<br />na palma da sua mão</h2>
          <p>Simples de usar, bonito de ver — acompanhe cada dia dos 30 dias direto pelo celular, sem papel, sem complicação.</p>
        </div>
        <div className="screens-grid">
          <div className="screen-item reveal">
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <ScreenHoje />
              </div>
            </div>
            <div className="screen-label">Checklist do Dia <span>Marque as tarefas em tempo real</span></div>
          </div>

          <div className="screen-item reveal" style={{transitionDelay:'.15s'}}>
            <div className="phone-frame" style={{boxShadow:'0 32px 80px rgba(45,106,79,.35), 0 0 0 2px rgba(82,183,136,.3)'}}>
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <ScreenHistorico />
              </div>
            </div>
            <div className="screen-label">Histórico & Calendário <span>Veja sua evolução mês a mês</span></div>
          </div>

          <div className="screen-item reveal" style={{transitionDelay:'.3s'}}>
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <ScreenReceitas />
              </div>
            </div>
            <div className="screen-label">10 Receitas Práticas <span>Com ingredientes e modo de preparo</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
