# Catálogo de produtos — Aula 02 (versão simplificada)

Um `useState` e um `useEffect` no projeto inteiro. Consulta GET ao DummyJSON e renderização de até seis produtos. A interface preserva a organização por páginas, componentes, serviços e estilos do projeto da Aula 01, bem como o padrão `ProductCard({ product })`. Usa diretamente `title`, `thumbnail`, `category` e `price` da API. Valores apresentados em USD para fins didáticos, sem conversão.

## Executar

Recomendado Node.js 22.16 ou uma versão LTS compatível com as dependências.

```bash
npm install
npm run dev
```

Abra a URL que aparecer no terminal. É necessária conexão à internet para consultar a API e carregar imagens. As versões de dependências são fixadas para o exemplo, não representam necessariamente as mais recentes. O ZIP não contém node_modules nem package-lock.json; npm install gerará o lockfile.

## Testar

```bash
npm test
npm run build
npm run preview
```

Os testes usam respostas HTTP simuladas. Veja o roteiro no Markdown. Para programação ao vivo, siga `etapas/README.md`.

## Escopo

Sem filtros, carrinho, contador de cliques, estados de carregamento/erro ou cancelamento de requisição. Falhas são registradas no console. O contador indica o número de produtos recebidos e começa em zero. A aplicação é didática, não uma implementação de produção. StrictMode permanece ativo e pode iniciar um ciclo extra do efeito em desenvolvimento.
