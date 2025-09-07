# 03-tailwind

**Técnica:** Tailwind CSS (utilitários e configuração customizada)

## Estrutura de arquivos

```tree
03-tailwind/
├── tailwind.config.js
└── src/
├── index.css
├── context/
│ └── ThemeContext.jsx
├── components/
│ ├── Navbar.jsx
│ ├── Button.jsx
│ ├── Skeleton.jsx
│ └── ProductCard.jsx
├── data/
│ └── products.js
├── App.jsx
└── main.jsx
```


## Como usar

1. Instale Tailwind: `npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init -p`
2. Substitua `tailwind.config.js` e `index.css` conforme fornecido.
3. `npm run dev`

## Destaques

- Breakpoints exatos configurados em `tailwind.config.js` (`sm: 481px`, `md: 769px`, `lg: 1025px`).
- Dark mode estratégia: `class`; `ThemeContext` adiciona/remova `.dark` no `<html>`.
- Uso extensivo de utilitários Tailwind para layout, responsividade, dark mode, botões e cartões.