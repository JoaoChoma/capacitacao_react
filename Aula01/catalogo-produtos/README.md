# Catálogo de produtos — projeto da Aula 1 de React

Projeto completo utilizado na aula de fundamentos de React. Ele demonstra JSX,
componentes, composição, props, `useState`, eventos, entradas controladas,
renderização de listas, chaves, filtragem e renderização condicional.

## Requisitos

- Node.js 20.19 ou superior (ou 22.12 ou superior).
- npm instalado com o Node.js.

## Como executar

```bash
npm install
npm run dev
```

Abra no navegador o endereço indicado no terminal, normalmente
`http://localhost:5173`.

## Gerar a versão de distribuição

```bash
npm run build
npm run preview
```

## Onde estão os códigos da aula

- `src/main.jsx`: monta o React no elemento `#root`.
- `src/App.jsx`: compõe a estrutura principal.
- `src/pages/Home.jsx`: mantém os estados e a lógica da página.
- `src/components/`: contém os componentes reutilizáveis.
- `src/data/products.js`: contém os dados locais da primeira aula.
- `src/styles/global.css`: concentra os estilos da interface.

Na Aula 2, `src/data/products.js` poderá ser substituído por um serviço que
consome uma API REST, preservando os componentes de apresentação.
