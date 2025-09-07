# 02-css-modules

**Técnica:** CSS Modules (cada componente tem seu `.module.css`)

## Estrutura de arquivos

```tree
02-css-modules/
└── src/
├── assets/
├── components/
│ ├── Navbar.jsx
│ ├── Navbar.module.css
│ ├── ProductCard.jsx
│ ├── ProductCard.module.css
│ ├── Button.jsx
│ ├── Button.module.css
│ ├── Skeleton.jsx
│ └── Skeleton.module.css
├── context/
│ └── ThemeContext.jsx
├── data/
│ └── products.js
├── App.jsx
├── App.module.css
└── main.jsx
```


## Como usar

1. `npm install` / `yarn`
2. `npm run dev`
3. Visualize em `localhost:3000`

## Destaques dessa versão

- Estilização isolada por componente (sem conflitos de nomes).
- Tokens globais definidos via `:global(:root)` dentro de `App.module.css`, compartilhados entre módulos.

