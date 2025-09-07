# 01-css-global

**Técnica:** CSS Global (estilos incluídos diretamente via `index.css`)

## Estrutura de arquivos

```tree
01-css-global/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── ProductCard.jsx
│ │ ├── Button.jsx
│ │ └── Skeleton.jsx
│ ├── context/
│ │ └── ThemeContext.jsx
│ ├── data/
│ │ └── products.js
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
└── README.md
```


## Como usar

1. `npm install` ou `yarn` para instalar dependências (React + Vite).
2. `npm run dev` para iniciar o servidor.
3. Acesse `localhost:5174`

## O que a versão entrega

- Tema claro/escuro com persistência via `localStorage`.
- Navbar fixa com toggle de tema e badge de carrinho.
- Grid responsivo com os breakpoints exatos (≤480, 481–768, 769–1024, ≥1025).
- ProductCard com imagem 1:1, título truncado, preço, avaliação, tag (“New”/“Promo”), botão com variantes `solid`, `outline`, `ghost`, estado hover/focus/disabled.
- Skeleton sem layout shift (mesmo tamanho do card).
- Transições suaves (200ms).
- Acessibilidade via `tabIndex`, `aria-label`, contraste ≥4.5:1.

---

