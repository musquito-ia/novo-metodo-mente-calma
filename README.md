# Método Mente Calma — Site v2 (Guia PDF + App)

Projeto React + Vite da landing page do Método Mente Calma (versão com produtos separados: Guia PDF + App, e oferta combo).

## Estrutura de pastas

```
mente-calma-v2/
├── index.html              # Entrada do Vite
├── package.json
├── vite.config.js
├── public/                 # Arquivos estáticos (favicon, imagens)
└── src/
    ├── main.jsx            # Ponto de entrada React
    ├── App.jsx             # Componente raiz — monta todas as seções
    ├── styles/
    │   └── global.css      # Variáveis CSS e estilos globais
    └── sections/           # Uma pasta por seção da página
        ├── Hero.jsx / Hero.css
        ├── TrustBar.jsx / TrustBar.css
        ├── Dor.jsx / Dor.css
        ├── Modulos.jsx / Modulos.css       (5 módulos do guia)
        ├── Bonus.jsx / Bonus.css            (4 bônus)
        ├── Prova.jsx / Prova.css            (depoimentos)
        ├── ParaQuem.jsx / ParaQuem.css
        ├── Preco.jsx / Preco.css            (cards Ebook + App)
        ├── AppScreens.jsx / AppScreens.css  (mockups das telas do app)
        ├── ScreenHoje.jsx                   (SVG: tela checklist)
        ├── ScreenHistorico.jsx              (SVG: tela calendário)
        ├── ScreenReceitas.jsx               (SVG: tela receitas)
        ├── Combo.jsx / Combo.css            (oferta PDF + App)
        ├── FAQ.jsx / FAQ.css
        └── Footer.jsx / Footer.css
```

## Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Gerar build de produção
npm run build

# Visualizar build
npm run preview
```

## Deploy

Pronto para **Netlify** ou **Vercel**.

- **Netlify**: conecte o repositório Git — ele detecta o Vite e configura automaticamente (`npm run build`, pasta `dist`).
- **Vercel**: conecte o repositório, detecção automática.

## Links de pagamento (Hotmart)

- Guia PDF: `https://pay.hotmart.com/R104707710H?checkoutMode=10`
- App: `https://pay.hotmart.com/W104787015N?checkoutMode=10`
- Combo (PDF + App): `https://pay.hotmart.com/R104707710H?checkoutMode=10`

Esses links estão em `Preco.jsx` e `Combo.jsx`.
