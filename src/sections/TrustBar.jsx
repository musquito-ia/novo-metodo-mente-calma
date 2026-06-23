import './TrustBar.css'

export default function TrustBar() {
  return (
    <div id="trust">
      <div className="container">
        <div className="trust-item"><span className="trust-icon">📲</span> Entrega imediata no celular</div>
        <div className="trust-sep"></div>
        <div className="trust-item"><span className="trust-icon">🔒</span> Pagamento 100% seguro</div>
        <div className="trust-sep"></div>
        <div className="trust-item"><span className="trust-icon">📄</span> PDF simples e direto</div>
        <div className="trust-sep"></div>
        <div className="trust-item"><span className="trust-icon">💚</span> Criado com amor para mães</div>
      </div>
    </div>
  )
}
