import { useState } from 'react'
import './FAQ.css'

const perguntas = [
  { q: 'Como recebo o guia depois da compra?', a: 'Imediatamente após a confirmação do pagamento, você recebe o link de acesso no e-mail cadastrado. O PDF pode ser salvo no celular, tablet ou computador e consultado a qualquer momento, sem internet.' },
  { q: 'Este guia substitui o acompanhamento médico?', a: 'Não. O Método Mente Calma é um material educativo de apoio. Ele não substitui médico, nutricionista ou psicólogo. Recomendamos sempre manter o acompanhamento profissional e compartilhar as mudanças alimentares com o especialista do seu filho.' },
  { q: 'Funciona mesmo que meu filho seja muito seletivo?', a: 'Sim! O guia foi criado pensando em crianças com dificuldades alimentares. O método da substituição gradual — e não da proibição — ajuda a introduzir alimentos novos de forma gentil, sem criar resistência. E as receitas do bônus foram testadas com crianças seletivas.' },
  { q: 'Em quanto tempo verei resultado?', a: 'As primeiras mudanças no sono e na agitação podem aparecer em 1 a 2 semanas. Resultados mais consistentes no foco e comportamento são percebidos ao longo dos 30 dias. Lembre: consistência importa mais do que perfeição.' },
  { q: 'A família toda precisa seguir o cardápio?', a: 'Não é obrigatório, mas é altamente recomendado. As refeições do guia são saudáveis para qualquer pessoa. Quanto menos diferença houver entre o prato do seu filho e o do restante da família, mais fácil será a adaptação dele.' },
  { q: 'E se eu não gostar do conteúdo?', a: 'Entre em contato conosco pelo chat ou inbox. Vamos resolver. Sua satisfação é nossa prioridade — e seu filho merece o melhor.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const toggle = (i) => setOpen(open === i ? null : i)

  return (
    <section id="faq">
      <div className="container">
        <div className="section-header reveal">
          <h2>Perguntas Frequentes</h2>
          <p style={{color:'var(--texto2)',fontSize:'16px'}}>Tire suas dúvidas antes de comprar</p>
        </div>
        <div className="faq-list">
          {perguntas.map((item, i) => (
            <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
              <div className="faq-q" onClick={() => toggle(i)}>
                {item.q}
                <div className="faq-icon">+</div>
              </div>
              <div className="faq-a"><p>{item.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
