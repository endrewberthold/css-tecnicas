Este repositório monorepo agrupa quatro versões da mesma tela implementadas com técnicas diferentes de estilização em React + Vite (JavaScript puro):

CSS Global (01-css-global/)

CSS Modules (02-css-modules/)

Tailwind CSS (03-tailwind/)

styled-components (04-styled-components/)

```tree
css-tecnicas/
├── 01-css-global/
├── 02-css-modules/
├── 03-tailwind/
├── 04-styled-components/
└── README.md 
```

Cada subpasta contém um mini-projeto React + Vite com:

components/ (Navbar, ProductCard, Button, Skeleton)

context/ThemeContext.jsx para dark/light com persistência

data/products.js com 6 produtos e imagens importadas

App.jsx, main.jsx, e demais estilos ou configurações específicas da técnica

README.md explicando uso específico daquela versão
