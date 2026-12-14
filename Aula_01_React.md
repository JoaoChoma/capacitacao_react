# Aula 1 — React: fundamentos, arquitetura e componentização

**Projeto prático:** catálogo de produtos com dados locais

---

## 1. Planejamento da aula

| Etapa | Conteúdo |
|---|---|
| 1 | Introdução ao React |
| 2 | Configuração do ambiente e criação do projeto |
| 3 | Arquitetura e organização do projeto
| 4 | JSX, componentes e props
| 5 | Estados, eventos e listas
| 6 | Construção e finalização da página

### Objetivos de aprendizagem

Ao final da aula, o aluno deverá ser capaz de:

- compreender o propósito do React no desenvolvimento web;
- configurar o ambiente de desenvolvimento;
- criar e executar uma aplicação React utilizando Vite;
- identificar a responsabilidade dos principais arquivos e diretórios;
- compreender a sintaxe JSX;
- criar, importar, reutilizar e compor componentes;
- transferir informações entre componentes utilizando props;
- manipular estados utilizando `useState`;
- implementar eventos e entradas controladas;
- renderizar listas dinamicamente;
- construir uma página web funcional.

---

# Etapa 1 — Introdução ao React

## 1.1 O que é React?

React é uma biblioteca JavaScript voltada à construção de interfaces de
usuário. Sua característica central é permitir que a interface seja dividida
em pequenas unidades independentes e reutilizáveis chamadas **componentes**.

React pode ser utilizado em sistemas administrativos, lojas virtuais,
dashboards, redes sociais, aplicações educacionais e interfaces de sistemas de
informação.

É importante esclarecer desde o início:

- React **não é uma linguagem de programação**;
- usamos JavaScript para implementar aplicações React;
- React cuida da camada de interface;
- nesta aula, Node.js executará as ferramentas de desenvolvimento, enquanto a
  aplicação React será executada no navegador.

## 1.2 Qual problema o React resolve?

Implementação tradicional em HTML e JavaScript:

```html
<h1 id="contador">0</h1>

<button onclick="incrementar()">
  Incrementar
</button>

<script>
  let contador = 0;

  function incrementar() {
    contador++;
    document.getElementById('contador').innerText = contador;
  }
</script>
```

Nesse exemplo, o programa localiza explicitamente um elemento do DOM e altera seu conteúdo. É uma abordagem **imperativa**: descrevemos como cada alteração deve acontecer.

Com React, podemos escrever:

```jsx
import { useState } from 'react';

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <>
      <h1>{contador}</h1>

      <button onClick={() => setContador(contador + 1)}>
        Incrementar
      </button>
    </>
  );
}

export default Contador;
```

Agora descrevemos como a interface deve aparecer para o valor atual de
`contador`. Quando o estado muda, o React solicita uma nova renderização.

| Programação imperativa | Programação declarativa |
|---|---|
| Define como realizar a alteração. | Descreve como a interface deve ser. |
| Manipula o DOM explicitamente. | O React coordena a atualização do DOM. |
| O desenvolvedor sincroniza dados e interface. | A interface é descrita em função dos dados. |
| Exemplo: `document.getElementById()` | Componentes, props e estados. |

### Desenho — estado, evento e interface

```mermaid
flowchart LR
    U[Usuário clica] --> E[Evento onClick]
    E --> S[setContador altera o estado]
    S --> R[React renderiza novamente]
    R --> I[Interface mostra o novo valor]
```

## 1.4 Desenvolvimento baseado em componentes

Uma aplicação React é construída pela composição de componentes. Para o nosso
catálogo, podemos dividir a tela assim:

```mermaid
flowchart TD
    App[App]
    App --> Header[Header]
    App --> Home[Home]
    App --> Footer[Footer]
    Home --> CounterDemo[CounterDemo]
    Home --> SearchBar[SearchBar]
    Home --> CategoryFilter[CategoryFilter]
    Home --> ProductList[ProductList]
    ProductList --> ProductCard1[ProductCard]
    ProductList --> ProductCard2[ProductCard]
    ProductList --> ProductCardN[ProductCard ...]
```

O componente `ProductCard` será implementado uma vez e reutilizado para vários produtos.


---

# Etapa 2 — Configuração do ambiente

## 2.1 Tecnologias e ferramentas

| Tecnologia | Responsabilidade |
|---|---|
| JavaScript | Linguagem de programação da aplicação. |
| React | Biblioteca para construção da interface. |
| Node.js | Ambiente que executa as ferramentas de desenvolvimento. |
| npm | Gerenciador de pacotes e dependências. |
| Vite | Cria, executa e prepara o projeto para distribuição. |
| Visual Studio Code | Editor de código-fonte. |
| Navegador | Executa, apresenta e depura a aplicação. |

Não implementaremos backend nesta aula. O projeto trabalhará com dados locais.

## 2.2 Instalação e verificação do Node.js

Instale uma versão LTS compatível com o Vite. O Vite 8 requer Node.js 20.19+
ou 22.12+.

- Node.js: <https://nodejs.org/en/download>
- Visual Studio Code: <https://code.visualstudio.com/download>

No terminal, verifique:

```bash
node -v
npm -v
```

Se ambos os comandos retornarem versões, o ambiente está disponível.

## 2.3 Entendendo o npm

O npm instala bibliotecas e ferramentas utilizadas pelo projeto. Por exemplo:

```bash
npm install react
```

Neste curso, o Vite criará a estrutura inicial e declarará as dependências
necessárias no `package.json`.

## 2.4 Criando a aplicação React

Abra o terminal no diretório em que deseja armazenar o projeto e execute:

```bash
npm create vite@latest catalogo-produtos -- --template react
```

| Trecho | Significado |
|---|---|
| `npm create` | Executa uma ferramenta de criação de projetos. |
| `vite@latest` | Usa a versão atual do criador de projetos Vite. |
| `catalogo-produtos` | Define o nome do diretório e do projeto. |
| `--` | Encaminha as opções seguintes ao Vite. |
| `--template react` | Seleciona o modelo React com JavaScript. |

Entre no diretório, instale as dependências e execute o projeto:

```bash
cd catalogo-produtos
npm install
npm run dev
```

O terminal apresentará um endereço local, normalmente:

```text
http://localhost:5173
```

Abra o endereço no navegador. A aparência do modelo inicial pode variar de
acordo com a versão do Vite.

Para abrir a pasta no Visual Studio Code:

```bash
code .
```

Se o comando `code` não estiver configurado, use **Arquivo → Abrir pasta** no
Visual Studio Code.

## 2.5 Comandos fundamentais

| Comando | Finalidade |
|---|---|
| `npm install` | Instalar as dependências declaradas. |
| `npm run dev` | Iniciar o servidor de desenvolvimento. |
| `npm run build` | Gerar a versão otimizada em `dist/`. |
| `npm run preview` | Servir localmente a versão gerada. |
| `Ctrl + C` | Encerrar o servidor no terminal. |


Todos os alunos devem executar o projeto e abrir
a aplicação no navegador antes de avançar.

---

# Etapa 3 — Arquitetura e organização do projeto

## 3.1 Estrutura inicial

Uma aplicação criada pelo Vite contém uma estrutura semelhante a esta:

```text
catalogo-produtos/
├── node_modules/          # dependências instaladas; não editar manualmente
├── public/                # arquivos públicos opcionais
├── src/                   # código-fonte da aplicação
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

O diretório mais importante será `src`, pois nele implementaremos componentes,
páginas, dados, estilos e regras da interface.

## 3.2 O arquivo package.json

O `package.json` contém informações, scripts e dependências do projeto:

```json
{
  "name": "catalogo-produtos",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.3.1",
    "vite": "^8.4.2"
  }
}
```

| Propriedade | Responsabilidade |
|---|---|
| `name` | Nome da aplicação. |
| `version` | Versão do projeto. |
| `type: module` | Habilita módulos JavaScript com `import` e `export`. |
| `scripts` | Comandos executáveis pelo npm. |
| `dependencies` | Bibliotecas necessárias para a aplicação. |
| `devDependencies` | Ferramentas usadas no desenvolvimento e no build. |

Se o Vite gerar versões diferentes, não é necessário substituir o arquivo
apenas para igualar este exemplo.

## 3.3 Como a aplicação é inicializada?

### index.html

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Catálogo de produtos</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

O elemento `<div id="root"></div>` começa vazio. O React renderizará a
interface dentro dele.

### src/main.jsx

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

| Instrução | Responsabilidade |
|---|---|
| `import` | Importa recursos de outros módulos. |
| `document.getElementById('root')` | Localiza o ponto de montagem no HTML. |
| `createRoot()` | Cria uma raiz React associada ao elemento. |
| `render()` | Solicita a renderização da aplicação. |
| `StrictMode` | Ativa verificações adicionais no desenvolvimento. |
| `<App />` | Representa o componente principal. |

### Primeira versão de src/App.jsx

```jsx
function App() {
  return (
    <div>
      <h1>Catálogo de produtos</h1>
      <p>Minha primeira aplicação React.</p>
    </div>
  );
}

export default App;
```

Salve o arquivo e observe o HMR atualizar o navegador.

## 3.4 Arquitetura adotada

React não impõe uma única estrutura de diretórios. Nesta capacitação,
utilizaremos uma organização simples baseada em separação de responsabilidades:

```text
src/
├── components/
│   ├── CategoryFilter.jsx
│   ├── CounterDemo.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── ProductCard.jsx
│   ├── ProductList.jsx
│   └── SearchBar.jsx
├── data/
│   └── products.js
├── pages/
│   └── Home.jsx
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

| Diretório | Responsabilidade | Exemplo |
|---|---|---|
| `components` | Elementos reutilizáveis da interface. | Cabeçalho, cartão, campo de busca. |
| `pages` | Composição de componentes e lógica da página. | `Home`. |
| `data` | Dados locais para desenvolvimento. | Lista de produtos. |
| `services` | Comunicação com serviços externos; será usado na Aula 2. | Requisição HTTP. |
| `styles` | Regras de apresentação visual. | CSS global. |
| `assets` | Imagens, ícones e outros recursos estáticos. | Logotipos e ilustrações. |

### Desenho — fluxo de inicialização

```mermaid
sequenceDiagram
    participant Browser as Navegador
    participant HTML as index.html
    participant Main as main.jsx
    participant App as App.jsx
    participant Home as Home.jsx
    Browser->>HTML: carrega o documento
    HTML->>Main: importa /src/main.jsx
    Main->>HTML: localiza #root
    Main->>App: renderiza <App />
    App->>Home: compõe <Home />
    Home-->>Browser: interface resultante
```

### Evolução entre as aulas

```mermaid
flowchart LR
    subgraph Aula1[Aula 1]
      D1[products.js] --> H1[Home]
      H1 --> C1[Componentes]
    end
    subgraph Aula2[Aula 2]
      API[API REST] --> S[ProductService]
      S --> H2[Home]
      H2 --> C2[Mesmos componentes]
    end
```

Na Aula 2, a origem dos dados será modificada, mas os componentes responsáveis
pela apresentação poderão permanecer. Esse é um benefício importante da
separação de responsabilidades.

---

# Etapa 4 — JSX, componentes e props

## 4.1 O que é JSX?

JSX é uma extensão de sintaxe do JavaScript que permite escrever estruturas
semelhantes ao HTML dentro do código JavaScript.

```jsx
function App() {
  return <h1>Olá, React!</h1>;
}
```

As ferramentas de desenvolvimento transformam JSX em JavaScript compreendido
pelo React.

### Expressões JavaScript no JSX

Usamos chaves para incorporar expressões:

```jsx
function App() {
  const nome = 'Maria';
  const idade = 20;

  return (
    <div>
      <h1>Olá, {nome}!</h1>
      <p>Idade: {idade} anos</p>
      <p>Próxima idade: {idade + 1}</p>
    </div>
  );
}

export default App;
```

Resultado:

```text
Olá, Maria!
Idade: 20 anos
Próxima idade: 21
```

Podemos usar variáveis, operações, operadores condicionais, chamadas de função
e outras expressões válidas. Não colocamos instruções como `if`, `for` ou
declarações de variável diretamente dentro das chaves.

## 4.2 Regras principais do JSX

### Regra 1 — retornar uma única raiz

Incorreto:

```jsx
return (
  <h1>Título</h1>
  <p>Descrição</p>
);
```

Correto com um elemento:

```jsx
return (
  <div>
    <h1>Título</h1>
    <p>Descrição</p>
  </div>
);
```

Correto com Fragment:

```jsx
return (
  <>
    <h1>Título</h1>
    <p>Descrição</p>
  </>
);
```

### Regra 2 — fechar todas as tags

```jsx
<img src="/produto.png" alt="Produto" />
<input type="text" />
<hr />
```

### Regra 3 — usar className em vez de class

```jsx
<div className="produto">Conteúdo</div>
```

### Regra 4 — usar camelCase em propriedades específicas

```jsx
<button onClick={executar}>Executar</button>
```

### Regra 5 — iniciar componentes com letra maiúscula

```jsx
function ProductCard() {
  return <p>Produto</p>;
}
```

Isso permite ao React distinguir `ProductCard` de elementos HTML como `div` e
`button`.

## 4.3 Primeiro componente: Header

Crie `src/components/Header.jsx`:

```jsx
function Header() {
  return (
    <header>
      <h1>Catálogo de produtos</h1>
      <p>Encontre os melhores produtos.</p>
    </header>
  );
}

export default Header;
```

Um componente funcional é uma função JavaScript que retorna JSX.

- `function Header()` declara o componente;
- `return (...)` define sua estrutura visual;
- `export default Header` permite importá-lo em outro arquivo.

Use o componente em `App.jsx`:

```jsx
import Header from './components/Header.jsx';

function App() {
  return <Header />;
}

export default App;
```

## 4.4 Composição com Footer

Crie `src/components/Footer.jsx`:

```jsx
function Footer() {
  return (
    <footer>
      <p>Catálogo de produtos — React</p>
    </footer>
  );
}

export default Footer;
```

Atualize `App.jsx`:

```jsx
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';

function App() {
  return (
    <>
      <Header />
      <main>Espaço reservado para o conteúdo</main>
      <Footer />
    </>
  );
}

export default App;
```

Acabamos de aplicar **composição de componentes**: `App` organiza outros
componentes para formar a página.

## 4.5 Props

Um cartão com dados fixos sempre apresentaria o mesmo produto:

```jsx
function ProductCard() {
  return (
    <article>
      <h2>Teclado</h2>
      <p>R$ 199,90</p>
    </article>
  );
}
```

**Props** são informações fornecidas por um componente pai a um componente
filho. Elas se parecem com parâmetros de função.

Analogia com JavaScript:

```javascript
function apresentarProduto(nome, preco) {
  return `${nome} - R$ ${preco}`;
}

apresentarProduto('Teclado', 199.9);
apresentarProduto('Mouse', 89.9);
```

Crie `src/components/ProductCard.jsx`:

```jsx
function ProductCard(props) {
  return (
    <article className="product-card">
      <h2>{props.name}</h2>
      <p>Categoria: {props.category}</p>
      <strong>R$ {props.price.toFixed(2)}</strong>
    </article>
  );
}

export default ProductCard;
```

| Prop | Tipo esperado | Finalidade |
|---|---|---|
| `name` | string | Nome do produto. |
| `category` | string | Categoria do produto. |
| `price` | number | Preço do produto. |

Use o mesmo componente com dados diferentes:

```jsx
<ProductCard
  name="Teclado"
  category="Periféricos"
  price={199.9}
/>

<ProductCard
  name="Mouse"
  category="Periféricos"
  price={89.9}
/>
```

Strings podem ser passadas entre aspas. Valores JavaScript, como números,
variáveis e objetos, usam chaves.

### Desestruturação de props

Uma forma mais direta de escrever o componente:

```jsx
function ProductCard({ name, category, price }) {
  return (
    <article className="product-card">
      <h2>{name}</h2>
      <p>Categoria: {category}</p>
      <strong>R$ {price.toFixed(2)}</strong>
    </article>
  );
}
```

### Fluxo de dados

```mermaid
flowchart LR
    Home[Home: possui os dados] -->|products| ProductList
    ProductList -->|product| ProductCard
    ProductCard -->|onAddToCart produto| Home
```

As props entram no componente. O componente filho não deve modificar
diretamente as props recebidas. Quando precisa comunicar um evento, recebe uma
função do pai e a executa.

**Pergunta aos alunos:** qual é a diferença entre `price="199.90"` e
`price={199.90}`?

**Resposta esperada:** o primeiro valor é string; o segundo é number.

---

# Etapa 5 — Estados, eventos e listas


## 5.1 Estado com useState

Props chegam de fora. Estado representa informações que pertencem ao componente
e podem mudar ao longo do tempo.

Crie `src/components/CounterDemo.jsx`:

```jsx
import { useState } from 'react';

function CounterDemo() {
  const [counter, setCounter] = useState(0);

  return (
    <section>
      <h2>Contador interativo</h2>
      <p>{counter}</p>

      <button onClick={() => setCounter(counter - 1)}>
        Diminuir
      </button>

      <button onClick={() => setCounter(0)}>
        Reiniciar
      </button>

      <button onClick={() => setCounter(counter + 1)}>
        Incrementar
      </button>
    </section>
  );
}

export default CounterDemo;
```

Análise:

```jsx
const [counter, setCounter] = useState(0);
```

- `counter`: valor atual;
- `setCounter`: função que solicita a atualização;
- `0`: valor inicial;
- `useState`: Hook do React.

Não alteramos `counter` diretamente. Usamos `setCounter`.

## 5.2 Eventos

Em JSX, passamos uma função ao evento:

```jsx
<button onClick={incrementar}>Incrementar</button>
```

ou uma arrow function:

```jsx
<button onClick={() => setCounter(counter + 1)}>
  Incrementar
</button>
```

Evite chamar a função durante a renderização:

```jsx
// Incorreto: executar agora
<button onClick={incrementar()}>Incrementar</button>

// Correto: entregar a função ao React
<button onClick={incrementar}>Incrementar</button>
```

## 5.3 Entrada controlada e busca

Crie `src/components/SearchBar.jsx`:

```jsx
function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <label>
      <span>Buscar produtos</span>
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Buscar por nome ou categoria..."
      />
    </label>
  );
}

export default SearchBar;
```

O valor do campo vem do estado. O evento `onChange` envia o novo texto ao
componente pai. Por isso, o campo é chamado de **entrada controlada**.

```mermaid
sequenceDiagram
    participant U as Usuário
    participant I as input
    participant H as Home
    U->>I: digita "mouse"
    I->>H: onSearchChange("mouse")
    H->>H: setSearchTerm("mouse")
    H-->>I: value="mouse"
    H-->>U: lista filtrada
```

## 5.4 Dados locais

Crie `src/data/products.js`:

```javascript
const products = [
  {
    id: 1,
    name: 'Teclado mecânico',
    category: 'Periféricos',
    price: 249.9,
    icon: '⌨️',
    description: 'Teclas precisas e iluminação ajustável para estudo e trabalho.',
  },
  {
    id: 2,
    name: 'Mouse sem fio',
    category: 'Periféricos',
    price: 89.9,
    icon: '🖱️',
    description: 'Conexão estável, formato confortável e bateria de longa duração.',
  },
  {
    id: 3,
    name: 'Monitor 24 polegadas',
    category: 'Monitores',
    price: 899.9,
    icon: '🖥️',
    description: 'Tela Full HD com bom espaço para programar e organizar janelas.',
  },
];

export default products;
```

O projeto completo entregue com a aula contém seis produtos.

## 5.5 Renderização de listas

Crie `src/components/ProductList.jsx`:

```jsx
import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p>Nenhum produto encontrado.</p>;
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}

export default ProductList;
```

O método `map` transforma cada objeto produto em um elemento `ProductCard`.

### Por que key é necessária?

`key` identifica cada item entre renderizações e ajuda o React a perceber quais
itens foram adicionados, removidos ou movidos. Use um identificador estável e
único, como `product.id`. Evite o índice do array quando a lista puder mudar de
ordem.

## 5.6 Evento do filho para o pai

Versão do `ProductCard` usada no projeto:

```jsx
function ProductCard({ product, onAddToCart }) {
  const formattedPrice = product.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return (
    <article className="product-card">
      <div aria-hidden="true">{product.icon}</div>
      <span>{product.category}</span>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <strong>{formattedPrice}</strong>

      <button type="button" onClick={() => onAddToCart(product)}>
        Adicionar
      </button>
    </article>
  );
}

export default ProductCard;
```

O cartão não mantém o total do carrinho. Ele comunica ao `Home` qual produto
foi clicado. O estado compartilhado fica no ancestral comum que precisa dele.

---

# Etapa 6 — Construção e finalização da página (20 minutos)

## 6.1 Página Home

Crie `src/pages/Home.jsx`. Esta página mantém os estados, filtra os dados e
compõe os componentes:

```jsx
import { useMemo, useState } from 'react';
import CategoryFilter from '../components/CategoryFilter.jsx';
import CounterDemo from '../components/CounterDemo.jsx';
import ProductList from '../components/ProductList.jsx';
import SearchBar from '../components/SearchBar.jsx';
import products from '../data/products.js';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [cartCount, setCartCount] = useState(0);
  const [feedback, setFeedback] = useState('');

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('pt-BR');

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch) ||
        product.category.toLocaleLowerCase('pt-BR').includes(normalizedSearch);
      const matchesCategory =
        selectedCategory === 'Todas' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  function handleAddToCart(product) {
    setCartCount((currentCount) => currentCount + 1);
    setFeedback(`${product.name} foi adicionado ao carrinho.`);
  }

  function handleClearFilters() {
    setSearchTerm('');
    setSelectedCategory('Todas');
    setFeedback('Filtros removidos.');
  }

  return (
    <main className="container main-content">
      <CounterDemo />

      <section aria-labelledby="catalog-title">
        <div className="section-heading">
          <h2 id="catalog-title">Produtos disponíveis</h2>
          <p>🛒 {cartCount} {cartCount === 1 ? 'item' : 'itens'}</p>
        </div>

        <div className="filters">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <button type="button" onClick={handleClearFilters}>
            Limpar filtros
          </button>
        </div>

        <p>{filteredProducts.length} produtos encontrados</p>
        <p aria-live="polite">{feedback}</p>

        <ProductList
          products={filteredProducts}
          onAddToCart={handleAddToCart}
        />
      </section>
    </main>
  );
}

export default Home;
```

> `useMemo` evita recalcular a filtragem quando `searchTerm` e
> `selectedCategory` não mudaram. Para uma lista tão pequena, ele não é
> obrigatório; foi incluído para explicitar de quais estados o resultado
> derivado depende. A lista filtrada não precisa de um estado próprio.

## 6.2 Filtro de categorias

Crie `src/components/CategoryFilter.jsx`:

```jsx
function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <label>
      <span>Categoria</span>
      <select
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="Todas">Todas</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}

export default CategoryFilter;
```

## 6.3 App final

Atualize `src/App.jsx`:

```jsx
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
```

O CSS completo está em `src/styles/global.css` no projeto entregue. Durante a
aula, o professor pode colar o arquivo pronto depois de concluir a lógica, para
que a estilização não consuma o tempo reservado aos fundamentos de React.

## 6.4 Leitura do fluxo final

```mermaid
flowchart TD
    DATA[products.js: dados locais]
    HOME[Home: estados e regras]
    SEARCH[SearchBar]
    FILTER[CategoryFilter]
    LIST[ProductList]
    CARD[ProductCard]
    CART[Contagem do carrinho]

    DATA --> HOME
    HOME -->|searchTerm + função| SEARCH
    SEARCH -->|novo texto| HOME
    HOME -->|categoria + função| FILTER
    FILTER -->|nova categoria| HOME
    HOME -->|produtos filtrados| LIST
    LIST -->|um produto por vez| CARD
    CARD -->|produto clicado| HOME
    HOME --> CART
```

## 6.5 Checklist de verificação em sala

- [ ] A página é aberta sem erros no console.
- [ ] O contador diminui, reinicia e incrementa.
- [ ] A busca filtra por nome e categoria.
- [ ] O filtro de categoria funciona junto com a busca.
- [ ] Uma busca sem resultados apresenta a mensagem apropriada.
- [ ] O botão **Limpar filtros** restaura a lista.
- [ ] O botão **Adicionar** incrementa o carrinho.
- [ ] O mesmo `ProductCard` apresenta produtos diferentes.
- [ ] Cada item da lista possui uma `key` estável.
- [ ] `npm run build` termina sem erros.

---

# Atividade prática dos alunos

## Parte A — obrigatória

1. Adicione um novo produto em `products.js`.
2. Confirme que ele aparece sem criar outro componente.
3. Pesquise pelo nome desse produto.
4. Filtre por sua categoria.
5. Clique em **Adicionar** e observe o estado do carrinho.

## Parte B — desafio

Acrescente um botão **Remover** ao contador do carrinho sem permitir valores
negativos.

Uma solução possível:

```jsx
function handleRemoveFromCart() {
  setCartCount((currentCount) => Math.max(0, currentCount - 1));
}
```

## Parte C — reflexão

Responda:

1. Por que `ProductCard` recebe dados por props?
2. Por que `cartCount` fica em `Home` e não em cada cartão?
3. Qual é a função da `key` na lista?
4. Qual parte precisará mudar quando os produtos vierem de uma API?

### Respostas esperadas

1. Para reutilizar a mesma estrutura visual com dados diferentes.
2. Porque a contagem é compartilhada pela página e deve ter uma única fonte de
   verdade.
3. Para identificar cada item de forma estável entre renderizações.
4. Principalmente a origem e o carregamento dos dados em `Home` ou em um
   serviço; os componentes de apresentação podem ser preservados.

---

# Erros comuns e como explicar

| Sintoma | Causa provável | Correção |
|---|---|---|
| Tela em branco | Erro de sintaxe ou import incorreto. | Ler o terminal e o console do navegador. |
| `X is not defined` | Variável ou componente não importado. | Conferir nome, export e import. |
| `does not provide an export named default` | Diferença entre export nomeado e default. | Alinhar a forma de exportação e importação. |
| `Objects are not valid as a React child` | Um objeto inteiro foi colocado no JSX. | Exibir uma propriedade, como `product.name`. |
| Aviso sobre `key` | Elementos gerados por `map` não têm chave. | Adicionar `key={product.id}`. |
| Botão executa ao renderizar | Foi usado `onClick={funcao()}`. | Usar `onClick={funcao}` ou arrow function. |
| Campo não pode ser digitado | Há `value`, mas não há atualização no `onChange`. | Atualizar o estado no evento. |
| Preço falha em `toFixed` | O preço foi passado como string. | Passar número com chaves: `price={199.9}`. |
| Componente não aparece | Nome iniciado com minúscula. | Iniciar componentes com letra maiúscula. |

---

# Encerramento da aula

Retome a sequência conceitual:

```text
Interface grande
      ↓ dividir
Componentes
      ↓ configurar
Props
      ↓ reagir a mudanças
Estado + eventos
      ↓ repetir dados
Listas + key
      ↓ organizar
Página composta e funcional
```

Explique a ponte para a Aula 2: hoje, `products.js` fornece os dados
imediatamente. No próximo encontro, a página precisará iniciar uma requisição,
aguardar a resposta, tratar carregamento e erro e então entregar os produtos aos
mesmos componentes.

## Referências

- React — Learn: <https://react.dev/learn>
- React — Describing the UI: <https://react.dev/learn/describing-the-ui>
- React — Adding Interactivity: <https://react.dev/learn/adding-interactivity>
- React — Rendering Lists: <https://react.dev/learn/rendering-lists>
- Vite — Getting Started: <https://vite.dev/guide/>
- Node.js — Download: <https://nodejs.org/en/download>


---

# Apêndice — código-fonte final completo

Os arquivos abaixo reproduzem integralmente a versão final validada do projeto. Assim, o professor pode copiar qualquer arquivo diretamente deste roteiro, mesmo sem abrir o ZIP.

## `package.json`

```json
{
  "name": "catalogo-produtos",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.3.1",
    "vite": "^8.4.2"
  },
  "engines": {
    "node": ">=20.19.0"
  }
}
```

## `vite.config.js`

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

## `index.html`

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="Catálogo de produtos desenvolvido na primeira aula de React."
    />
    <title>Catálogo de produtos</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## `src/main.jsx`

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

## `src/App.jsx`

```jsx
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
```

## `src/data/products.js`

```javascript
const products = [
  {
    id: 1,
    name: 'Teclado mecânico',
    category: 'Periféricos',
    price: 249.9,
    icon: '⌨️',
    description: 'Teclas precisas e iluminação ajustável para estudo e trabalho.',
  },
  {
    id: 2,
    name: 'Mouse sem fio',
    category: 'Periféricos',
    price: 89.9,
    icon: '🖱️',
    description: 'Conexão estável, formato confortável e bateria de longa duração.',
  },
  {
    id: 3,
    name: 'Monitor 24 polegadas',
    category: 'Monitores',
    price: 899.9,
    icon: '🖥️',
    description: 'Tela Full HD com bom espaço para programar e organizar janelas.',
  },
  {
    id: 4,
    name: 'Headset USB',
    category: 'Áudio',
    price: 179.9,
    icon: '🎧',
    description: 'Som nítido e microfone integrado para aulas e reuniões.',
  },
  {
    id: 5,
    name: 'Webcam Full HD',
    category: 'Vídeo',
    price: 229.9,
    icon: '📷',
    description: 'Imagem em alta definição e ajuste simples sobre o monitor.',
  },
  {
    id: 6,
    name: 'Suporte para notebook',
    category: 'Acessórios',
    price: 119.9,
    icon: '💻',
    description: 'Ajuste de altura para uma postura mais confortável.',
  },
];

export default products;
```

## `src/components/Header.jsx`

```jsx
function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <div>
          <p className="eyebrow">Primeira aplicação React</p>
          <h1>Catálogo de produtos</h1>
          <p className="header-description">
            Componentes reutilizáveis, props, estados, eventos e listas em um
            único projeto.
          </p>
        </div>

        <span className="react-badge" aria-label="Projeto desenvolvido com React">
          ⚛ React
        </span>
      </div>
    </header>
  );
}

export default Header;
```

## `src/components/Footer.jsx`

```jsx
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>Catálogo de produtos — aula de fundamentos de React.</p>
      </div>
    </footer>
  );
}

export default Footer;
```

## `src/components/SearchBar.jsx`

```jsx
function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <label className="search-field">
      <span className="sr-only">Buscar produtos</span>
      <span aria-hidden="true">🔎</span>
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Buscar por nome ou categoria..."
      />
    </label>
  );
}

export default SearchBar;
```

## `src/components/CategoryFilter.jsx`

```jsx
function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <label className="category-field">
      <span>Categoria</span>
      <select
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="Todas">Todas</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}

export default CategoryFilter;
```

## `src/components/ProductCard.jsx`

```jsx
function ProductCard({ product, onAddToCart }) {
  const formattedPrice = product.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return (
    <article className="product-card">
      <div className="product-icon" aria-hidden="true">
        {product.icon}
      </div>

      <div className="product-content">
        <span className="category-tag">{product.category}</span>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
      </div>

      <div className="product-footer">
        <strong>{formattedPrice}</strong>
        <button type="button" onClick={() => onAddToCart(product)}>
          Adicionar
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
```

## `src/components/ProductList.jsx`

```jsx
import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="empty-state" role="status">
        <span aria-hidden="true">📦</span>
        <h2>Nenhum produto encontrado</h2>
        <p>Altere o texto da busca ou escolha outra categoria.</p>
      </div>
    );
  }

  return (
    <section className="product-grid" aria-label="Lista de produtos">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}

export default ProductList;
```

## `src/components/CounterDemo.jsx`

```jsx
import { useState } from 'react';

function CounterDemo() {
  const [counter, setCounter] = useState(0);

  return (
    <section className="counter-demo" aria-labelledby="counter-title">
      <div>
        <p className="eyebrow">Demonstração de estado</p>
        <h2 id="counter-title">Contador interativo</h2>
        <p>
          O valor está no estado do componente. Cada evento solicita uma nova
          renderização da interface.
        </p>
      </div>

      <div className="counter-controls">
        <output aria-live="polite">{counter}</output>
        <div>
          <button type="button" onClick={() => setCounter(counter - 1)}>
            Diminuir
          </button>
          <button type="button" onClick={() => setCounter(0)}>
            Reiniciar
          </button>
          <button type="button" onClick={() => setCounter(counter + 1)}>
            Incrementar
          </button>
        </div>
      </div>
    </section>
  );
}

export default CounterDemo;
```

## `src/pages/Home.jsx`

```jsx
import { useMemo, useState } from 'react';
import CategoryFilter from '../components/CategoryFilter.jsx';
import CounterDemo from '../components/CounterDemo.jsx';
import ProductList from '../components/ProductList.jsx';
import SearchBar from '../components/SearchBar.jsx';
import products from '../data/products.js';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [cartCount, setCartCount] = useState(0);
  const [feedback, setFeedback] = useState('');

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('pt-BR');

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLocaleLowerCase('pt-BR').includes(normalizedSearch) ||
        product.category.toLocaleLowerCase('pt-BR').includes(normalizedSearch);
      const matchesCategory =
        selectedCategory === 'Todas' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  function handleAddToCart(product) {
    setCartCount((currentCount) => currentCount + 1);
    setFeedback(`${product.name} foi adicionado ao carrinho.`);
  }

  function handleClearFilters() {
    setSearchTerm('');
    setSelectedCategory('Todas');
    setFeedback('Filtros removidos.');
  }

  return (
    <main className="container main-content">
      <CounterDemo />

      <section className="catalog-section" aria-labelledby="catalog-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Projeto da aula</p>
            <h2 id="catalog-title">Produtos disponíveis</h2>
          </div>

          <div className="cart-summary" aria-label={`${cartCount} itens no carrinho`}>
            🛒 <strong>{cartCount}</strong>
            <span>{cartCount === 1 ? 'item' : 'itens'}</span>
          </div>
        </div>

        <div className="filters">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          <button className="secondary-button" type="button" onClick={handleClearFilters}>
            Limpar filtros
          </button>
        </div>

        <div className="results-summary">
          <p>
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
          </p>
          <p className="feedback" aria-live="polite">
            {feedback}
          </p>
        </div>

        <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
      </section>
    </main>
  );
}

export default Home;
```

## `src/styles/global.css`

```css
:root {
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  color: #172033;
  background: #f4f7fb;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

body {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  width: min(1120px, calc(100% - 2rem));
  margin-inline: auto;
}

.site-header {
  color: white;
  background:
    radial-gradient(circle at 85% 20%, rgba(97, 218, 251, 0.28), transparent 28%),
    linear-gradient(135deg, #111827, #20365c);
  padding: 3.25rem 0;
}

.header-content,
.section-heading,
.results-summary,
.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.site-header h1 {
  margin: 0.3rem 0 0.6rem;
  font-size: clamp(2rem, 6vw, 3.7rem);
  line-height: 1.05;
}

.header-description {
  max-width: 650px;
  margin: 0;
  color: #dbeafe;
  font-size: 1.05rem;
}

.eyebrow {
  margin: 0;
  color: #0f7996;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.site-header .eyebrow {
  color: #61dafb;
}

.react-badge {
  flex: 0 0 auto;
  padding: 0.85rem 1.15rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  font-weight: 750;
}

.main-content {
  flex: 1;
  padding-block: 2rem 4rem;
}

.counter-demo {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 2rem;
  align-items: center;
  margin-bottom: 2rem;
  padding: 1.5rem;
  border: 1px solid #dce5f2;
  border-radius: 1rem;
  background: white;
  box-shadow: 0 14px 35px rgba(31, 47, 76, 0.08);
}

.counter-demo h2,
.catalog-section h2 {
  margin: 0.35rem 0;
  font-size: 1.65rem;
}

.counter-demo p:not(.eyebrow) {
  margin: 0;
  color: #526079;
}

.counter-controls {
  text-align: center;
}

.counter-controls output {
  display: block;
  margin-bottom: 0.75rem;
  color: #163964;
  font-size: 3rem;
  font-weight: 800;
}

.counter-controls div {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.counter-controls button,
.product-footer button,
.secondary-button {
  border: 0;
  border-radius: 0.65rem;
  padding: 0.65rem 0.9rem;
  color: white;
  background: #176b87;
  font-weight: 700;
}

.counter-controls button:hover,
.product-footer button:hover {
  background: #0e5269;
}

.catalog-section {
  padding-top: 0.5rem;
}

.section-heading {
  margin-bottom: 1rem;
}

.cart-summary {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.7rem 0.9rem;
  border-radius: 0.7rem;
  color: #20365c;
  background: #e8eff9;
}

.filters {
  display: grid;
  grid-template-columns: minmax(240px, 1fr) minmax(180px, 0.35fr) auto;
  gap: 0.75rem;
  align-items: end;
  margin-bottom: 0.75rem;
}

.search-field {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-height: 45px;
  padding: 0 0.9rem;
  border: 1px solid #cdd7e5;
  border-radius: 0.7rem;
  background: white;
}

.search-field:focus-within {
  outline: 3px solid rgba(23, 107, 135, 0.16);
  border-color: #176b87;
}

.search-field input {
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
}

.category-field {
  display: grid;
  gap: 0.3rem;
  color: #44526a;
  font-size: 0.85rem;
  font-weight: 750;
}

.category-field select {
  min-height: 45px;
  padding: 0 0.75rem;
  border: 1px solid #cdd7e5;
  border-radius: 0.7rem;
  background: white;
}

.secondary-button {
  min-height: 45px;
  color: #20365c;
  background: #dfe8f5;
}

.secondary-button:hover {
  background: #d0dced;
}

.results-summary {
  min-height: 2rem;
  color: #647087;
  font-size: 0.9rem;
}

.results-summary p {
  margin: 0;
}

.feedback {
  color: #176b87;
  font-weight: 700;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  min-height: 340px;
  overflow: hidden;
  border: 1px solid #dce5f2;
  border-radius: 1rem;
  background: white;
  box-shadow: 0 10px 25px rgba(31, 47, 76, 0.06);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 35px rgba(31, 47, 76, 0.12);
}

.product-icon {
  display: grid;
  min-height: 115px;
  place-items: center;
  background: linear-gradient(135deg, #e8f7fb, #edf1fb);
  font-size: 3.5rem;
}

.product-content {
  flex: 1;
  padding: 1.1rem 1.1rem 0.6rem;
}

.category-tag {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
  color: #0e607a;
  background: #e1f3f8;
  font-size: 0.72rem;
  font-weight: 800;
}

.product-content h2 {
  margin: 0.7rem 0 0.45rem;
  font-size: 1.18rem;
}

.product-content p {
  margin: 0;
  color: #647087;
  line-height: 1.55;
}

.product-footer {
  padding: 1rem 1.1rem 1.15rem;
}

.product-footer strong {
  color: #132f53;
  font-size: 1.08rem;
}

.empty-state {
  margin-top: 1rem;
  padding: 3rem 1rem;
  border: 2px dashed #cdd7e5;
  border-radius: 1rem;
  text-align: center;
  background: rgba(255, 255, 255, 0.6);
}

.empty-state span {
  font-size: 3rem;
}

.empty-state h2 {
  margin: 0.8rem 0 0.3rem;
}

.empty-state p {
  margin: 0;
  color: #647087;
}

.site-footer {
  padding: 1.5rem 0;
  color: #cdd8ea;
  background: #111827;
  text-align: center;
}

.site-footer p {
  margin: 0;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 820px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .filters {
    grid-template-columns: 1fr 1fr;
  }

  .search-field {
    grid-column: 1 / -1;
  }
}

@media (max-width: 620px) {
  .header-content,
  .section-heading,
  .results-summary {
    align-items: flex-start;
    flex-direction: column;
  }

  .react-badge {
    align-self: flex-start;
  }

  .counter-demo,
  .filters,
  .product-grid {
    grid-template-columns: 1fr;
  }

  .search-field {
    grid-column: auto;
  }

  .secondary-button {
    width: 100%;
  }
}
```

