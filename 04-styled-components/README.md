# 04-styled-components

**Técnica:** CSS-in-JS via styled-components com `ThemeProvider`

## Estrutura de arquivos

```tree
04-styled-components/
└── src/
├── assets/
├── components/
│ ├── Navbar.jsx
│ ├── ProductCard.jsx
│ ├── Button.jsx
│ └── Skeleton.jsx
├── context/
│ └── ThemeContext.jsx
├── data/
│ └── products.js
├── theme.js
├── GlobalStyles.jsx
├── App.jsx
└── main.jsx
```


## Como usar

1. `npm install styled-components`
2. `npm run dev`
3. Abra `localhost:3000`

## Destaques

- Temas light/dark definidos como objetos (`theme.js`) e facilmente trocáveis.
- `GlobalStyles` aplica reset, transições e respeita `theme`.
- Componentes estilizados com styled-components, mantendo estrutura HTML/JSX limpa.
- Media queries dentro do styled do `App.jsx` (`Grid`), com exatos breakpoints.
- Focus, skeleton sem layout shift, variantes de botão, dark persistence, acessibilidade, tokens integrados no tema.
