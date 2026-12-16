# Aula 02 — React: integração com APIs REST

**Carga horária:** 120 minutos  
**Nível:** introdutório | **Modalidade:** teórico-prática  
**Projeto:** catálogo de produtos integrado ao DummyJSON.  
**Pré-requisitos:** JavaScript, JSX, componentes, props, eventos, `map()` e `useState`.

## 1. Planejamento da aula

| Etapa | Atividade |
|---|---|
| 1 | Revisão de componentes e arquitetura |
| 2 | API REST, HTTP, JSON e inspeção do retorno |
| 3 | Fetch no JavaScript e no React, com botão |
| 4 | Carregamento automático com useEffect |
| 5 | ProductList, ProductCard e passagem de props |
| 6 | Camada de serviço, tratamento básico, testes e exercícios |

### Objetivos

Ao final, o aluno deverá ser capaz de consultar uma API com GET, identificar a estrutura da resposta JSON, compreender `async/await`, armazenar os produtos em estado, carregar automaticamente os dados com `useEffect`, encaminhar a coleção por props e apresentar os dados em componentes reutilizáveis. Finalmente, deverá compreender a extração da comunicação HTTP para um módulo de serviço.

## 2. Revisão da Aula 01 — de onde vêm os dados?

Na primeira aula, o catálogo importava produtos locais de `src/data/products.js`. O componente pai encaminhava o array à lista; a lista transformava cada objeto em um cartão. O projeto original também incluía filtros e carrinho, mas vamos isolar somente o fluxo de apresentação de produtos para esta aula.

```mermaid
flowchart TD
 A[App] --> H[Header]
 A --> P[Home]
 A --> F[Footer]
 D[products.js] --> P
 P -->|products| L[ProductList]
 L -->|product| C1[ProductCard 1]
 L -->|product| C2[ProductCard 2]
```

```text
App
├── Header
├── Home ← array local
│   └── ProductList
│       ├── ProductCard
│       └── ProductCard
└── Footer
```

Exemplo reduzido do fluxo anterior (conceitual, usa o formato de dados da primeira aula):

```jsx
import ProductList from '../components/ProductList.jsx';
import products from '../data/products.js';

function Home() {
  return <ProductList products={products} />;
}
export default Home;
```

Um objeto local tinha propriedades como `id`, `name`, `category` e `price`. A API possui `title` em vez de `name`. Vamos ajustar o cartão para esse novo formato e deixar o restante do fluxo igual.

### 2.1. Preparação do ambiente

Extraia o ZIP simplificado, abra sua pasta no VS Code e execute:

```bash
node -v
npm -v
npm install
npm run dev
```

Abra a URL indicada pelo Vite, normalmente `http://localhost:5173`. O Node.js 22.16 ou versão LTS compatível é recomendado. O arquivo package.json já declara as versões do exemplo. Não é necessário instalar Axios ou outra biblioteca HTTP. 

Para estudo: https://axios.rest/pages/getting-started/first-steps

## 3. API REST, HTTP e JSON

### 3.1. O que é uma API?

API significa Application Programming Interface. É um contrato de interação entre sistemas. Uma API HTTP permite que um cliente solicite dados ou operações de um servidor. REST é um estilo arquitetural; uma API que utiliza JSON e HTTP não é necessariamente REST em todos os seus aspectos. Nesta aula utilizaremos a API pública DummyJSON como exemplo de consulta de produtos.

```mermaid
sequenceDiagram
 participant N as Navegador (React)
 participant A as API DummyJSON
 N->>A: GET /products?limit=6
 A-->>N: HTTP 200 + JSON
 Note over N: Ler JSON e apresentar produtos
```

```text
Navegador ─── GET /products?limit=6 ───▶ Servidor
Navegador ◀──────── HTTP 200 + JSON ─── Servidor
```

### 3.2. Métodos HTTP

| Método | Finalidade típica |
|---|---|
| GET | Consultar recursos |
| POST | Criar recursos |
| PUT | Substituir uma representação |
| PATCH | Atualizar parcialmente |
| DELETE | Excluir recursos |

Utilizaremos exclusivamente GET. As operações de escrita do DummyJSON são simuladas; não são necessárias para a aula.

### 3.3. Códigos de resposta

| Status | Significado |
|---|---|
| 200 | OK |
| 201 | Criado |
| 400 | Requisição inválida |
| 401 | Autenticação necessária |
| 403 | Acesso proibido |
| 404 | Recurso não encontrado |
| 500 | Erro interno |
| 503 | Serviço indisponível |

### 3.4. Conhecendo o endpoint

Acesse [https://dummyjson.com/products?limit=6](https://dummyjson.com/products?limit=6).

| Parte | Valor | Significado |
|---|---|---|
| Protocolo | https | HTTP sobre conexão protegida |
| Domínio | dummyjson.com | Servidor |
| Caminho | /products | Coleção de produtos |
| Parâmetro | limit=6 | Solicita até seis produtos |

Experimente `?limit=2`, `?limit=1` e `/products/1`. A última URL consulta um único produto e sua estrutura de retorno é diferente da coleção.

### 3.5. Como descobrir data.products?

A resposta do endpoint de coleção é um objeto com uma propriedade `products` que contém um array. O exemplo é ilustrativo; os dados reais podem variar.

```json
{
  "products": [
    {"id": 1, "title": "Produto A", "category": "beauty", "price": 9.99, "thumbnail": "https://example.com/a.png"},
    {"id": 2, "title": "Produto B", "category": "beauty", "price": 19.99, "thumbnail": "https://example.com/b.png"}
  ],
  "total": 100,
  "skip": 0,
  "limit": 2
}
```

```text
data (objeto)
├── products (array)
│   ├── [0] → { id, title, category, price, thumbnail }
│   └── [1] → { id, title, category, price, thumbnail }
├── total (quantidade total disponível)
├── skip  (registros ignorados)
└── limit (limite da resposta)
```

`products` é o nome definido pela API, não pelo React. `data` é apenas o nome escolhido para a variável. Uma API que devolvesse diretamente um array exigiria `setProducts(data)` e não `setProducts(data.products)`.

### 3.6. JSON e objeto JavaScript

JSON é um formato textual de intercâmbio de dados. JavaScript pode interpretá-lo como objetos e arrays. Exemplo:

```javascript
const texto = '{"id":1,"title":"Mouse","price":10}';
const objeto = JSON.parse(texto);
console.log(objeto.title); // Mouse
console.log(JSON.stringify(objeto));
```

Na aplicação, `response.json()` faz a leitura e interpretação do corpo HTTP. Não precisamos chamar `JSON.parse()` novamente.

## 4. Fetch API no JavaScript

### 4.1. Por que uma operação de rede é assíncrona?

A resposta do servidor pode demorar. Uma Promise representa uma operação que poderá concluir com sucesso ou falha. Exemplo isolado, no console:

```javascript
console.log('1. Início');
const promise = new Promise(resolve => {
  setTimeout(() => resolve('3. Operação concluída'), 1000);
});
promise.then(result => console.log(result));
console.log('2. Continuação');
```

Saída: 1, 2 e, aproximadamente um segundo depois, 3. O temporizador apenas demonstra execução assíncrona, não uma comunicação HTTP.

### 4.2. Primeiro fetch no console do navegador

Abra DevTools → Console na aplicação local. Execute um comando por vez:

```javascript
const response = await fetch('https://dummyjson.com/products?limit=6');
console.log(response);
console.log(response.status);
console.log(response.ok);
```

`fetch()` é uma API disponível no navegador; não pertence ao React. GET é o método padrão. `response` é um objeto Response com informações HTTP; ainda não é o array de produtos.

```javascript
const data = await response.json();
console.log(data);
console.log(Object.keys(data));
console.table(data.products);
```

O segundo `await` é necessário porque ler e interpretar o corpo também é uma operação assíncrona. O corpo de uma mesma resposta geralmente só pode ser consumido uma vez; não repita `response.json()` sem refazer a requisição.

```javascript
console.log(data.products.length);
console.log(data.products[0].title); // se houver pelo menos um produto
```

```mermaid
flowchart TD
 F[fetch URL] --> R[Response HTTP]
 R -->|await response.json| D[Objeto data]
 D -->|data.products| P[Array de produtos]
```

| Expressão | Resultado |
|---|---|
| `fetch(url)` | Promise de Response |
| `await fetch(url)` | Response HTTP |
| `await response.json()` | Valor JavaScript interpretado do JSON |
| `data.products` | Array de produtos desta API |
| `data.products[0]` | Primeiro objeto do array, quando existente |
| `data.products[0].title` | Nome desse produto |

### 4.3. then versus async/await

Podemos encadear Promises com `then`:

```javascript
fetch('https://dummyjson.com/products?limit=6')
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(data => console.table(data.products))
  .catch(error => console.error(error));
```

Ou utilizar `async/await`, que adotaremos no projeto:

```javascript
async function consultarProdutos() {
  try {
    const response = await fetch('https://dummyjson.com/products?limit=6');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    console.table(data.products);
  } catch (error) {
    console.error(error);
  }
}
consultarProdutos();
```

`async` declara uma função que retorna uma Promise. `await` suspende a continuação dessa função até o resultado estar disponível, sem bloquear toda a interface. No console é possível usar `await` diretamente; em uma função JavaScript normal ele deve estar dentro de uma função `async` (ou no nível superior de um módulo compatível).

**Verificação:** altere `limit=6` para `limit=2`, faça a requisição novamente e observe a quantidade retornada.

## 5. Fetch dentro do React — evolução passo a passo

### 5.1. Passo 1 — consulta ao clicar no botão

Copie `etapas/01-fetch-clique/Home.jsx` para `src/pages/Home.jsx`. O objetivo é compreender o vínculo entre fetch e estado, antes de utilizar efeitos ou componentes de lista.

#### `etapas/01-fetch-clique/Home.jsx`

```jsx
import { useState } from 'react';

function Home() {
  const [products, setProducts] = useState([]);

  async function loadProducts() {
    const response = await fetch('https://dummyjson.com/products?limit=6');
    const data = await response.json();
    setProducts(data.products);
  }

  return (
    <main className="container main-content">
      <h2>Produtos disponíveis</h2>
      <button onClick={loadProducts}>Carregar produtos</button>
      <p>Produtos recebidos: {products.length}</p>
    </main>
  );
}

export default Home;
```

**Explicação linha a linha:**

- `useState([])` inicia um estado com array vazio. Inicialmente, nenhum dado foi recebido.
- `loadProducts()` é uma função assíncrona que realiza a consulta.
- `await fetch(...)` obtém a resposta HTTP.
- `await response.json()` interpreta o conteúdo.
- `setProducts(data.products)` entrega o array ao React e solicita uma nova renderização.
- `onClick={loadProducts}` passa a função ao botão. Não use `onClick={loadProducts()}`, pois isso a executaria durante a renderização.
- `{products.length}` mostra a quantidade de objetos armazenados.

```mermaid
flowchart TD
 A[Render inicial: products = array vazio] --> B[Clique no botão]
 B --> C[fetch e response.json]
 C --> D[setProducts data.products]
 D --> E[Nova renderização: contador atualizado]
```

```text
ANTES DO CLIQUE          DEPOIS DA RESPOSTA
Produtos disponíveis     Produtos disponíveis
[Carregar produtos]      [Carregar produtos]
Produtos recebidos: 0    Produtos recebidos: 6
```

O exemplo demonstra o caminho de sucesso; se a rede falhar, ainda não tratamos o erro. Isso será feito na versão final. Abra Network → Fetch/XHR, clique no botão e observe a requisição. Clique novamente: outra requisição é iniciada, porque o evento ocorreu de novo.

### 5.2. Passo 2 — renderizar os nomes com map()

Copie `etapas/02-lista-html/Home.jsx` para `src/pages/Home.jsx`.

#### `etapas/02-lista-html/Home.jsx`

```jsx
import { useState } from 'react';

function Home() {
  const [products, setProducts] = useState([]);

  async function loadProducts() {
    const response = await fetch('https://dummyjson.com/products?limit=6');
    const data = await response.json();
    setProducts(data.products);
  }

  return (
    <main className="container main-content">
      <h2>Produtos disponíveis</h2>
      <button onClick={loadProducts}>Carregar produtos</button>
      <p>Produtos recebidos: {products.length}</p>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </main>
  );
}

export default Home;
```

A única novidade é a lista HTML. `map()` transforma cada objeto do array em um elemento `<li>`. `product` representa um único objeto; `products` representa toda a coleção. A propriedade `key` identifica cada elemento de maneira estável.

```javascript
const products = [
  { id: 1, title: 'Teclado' },
  { id: 2, title: 'Mouse' }
];
const titles = products.map(product => product.title);
console.log(titles); // ['Teclado', 'Mouse']
```

Em React, podemos retornar JSX no lugar de uma string. Exemplo ilustrativo:

```text
Array de objetos       map()                    Interface
[{title: Teclado},  ───────────▶ <li>Teclado</li>   • Teclado
 {title: Mouse}]    ───────────▶ <li>Mouse</li>     • Mouse
```

Enquanto o array estiver vazio, `map()` retorna um array vazio, portanto nenhuma linha é apresentada. Quando o estado recebe os dados da API, a lista surge na nova renderização.

## 6. useEffect — consulta automática

### 6.1. Por que não chamar loadProducts() diretamente?

Exemplo incorreto, apenas para discussão (não execute):

```jsx
function Home() {
  const [products, setProducts] = useState([]);
  async function loadProducts() {
    const response = await fetch('https://dummyjson.com/products?limit=6');
    const data = await response.json();
    setProducts(data.products);
  }
  loadProducts(); // incorreto: efeito externo no corpo do componente
  return <p>{products.length}</p>;
}
```

O React pode executar o componente várias vezes. A requisição atualiza o estado, a atualização causa nova renderização e o corpo pode iniciar outra requisição. Assim, criamos um ciclo de chamadas.

```mermaid
flowchart LR
 R[Renderização] --> F[fetch] --> S[setProducts] --> R
```

### 6.2. O que é useEffect?

O hook sincroniza o componente com sistemas externos depois que a renderização é confirmada. Neste exemplo, ele inicia a consulta HTTP quando a página é montada.

```jsx
useEffect(() => {
  console.log('Efeito executado');
}, []);
```

| Dependências | Comportamento |
|---|---|
| Omitidas | Executa após cada renderização confirmada |
| `[]` | Executa na montagem (e novamente se remontar) |
| `[valor]` | Executa na montagem e quando o valor mudar |

Não inclua `products` nas dependências deste exemplo: o efeito modifica justamente `products`, o que poderia causar novas consultas. A requisição não depende desse estado.

### 6.3. Passo 3 — remover o botão e adicionar o efeito

Copie `etapas/03-useeffect/Home.jsx` para `src/pages/Home.jsx`.

#### `etapas/03-useeffect/Home.jsx`

```jsx
import { useEffect, useState } from 'react';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const response = await fetch('https://dummyjson.com/products?limit=6');
      const data = await response.json();
      setProducts(data.products);
    }

    loadProducts();
  }, []);

  return (
    <main className="container main-content">
      <h2>Produtos disponíveis</h2>
      <p>Produtos recebidos: {products.length}</p>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </main>
  );
}

export default Home;
```

Compare com o passo anterior: retiramos o botão, importamos `useEffect` e colocamos a função assíncrona dentro dele. A maneira de armazenar e renderizar os produtos permanece a mesma.

Não escreva `useEffect(async () => {...}, [])`. O callback do efeito deve retornar `undefined` ou uma função de limpeza, não uma Promise. A função interna `loadProducts()` pode ser assíncrona e é chamada pelo callback normal.

```mermaid
sequenceDiagram
 participant R as React
 participant H as Home
 participant A as API
 R->>H: Render inicial (products = [])
 R->>H: Executa useEffect
 H->>A: GET /products?limit=6
 A-->>H: JSON
 H->>R: setProducts(data.products)
 R->>H: Render com os dados
```

| Momento | Estado `products` | Interface |
|---|---|---|
| Inicial | `[]` | Contador zero e lista vazia |
| Requisição pendente | `[]` | A página continua disponível |
| Resposta recebida | Array de objetos | Atualização solicitada |
| Nova renderização | Array de objetos | Nomes visíveis |

**StrictMode:** mantivemos o StrictMode do projeto original. Em desenvolvimento, o React pode realizar um ciclo adicional do efeito; por isso Network pode mostrar duas consultas na montagem. Isso não significa que a aplicação ficará consultando indefinidamente. Uma implementação de produção deve considerar limpeza e cancelamento de efeitos; omitimos isso deliberadamente neste exemplo introdutório.

## 7. ProductList e ProductCard — como os dados chegam aos componentes?

### 7.1. Passo 4 — separar a apresentação em componentes

O `Home` do passo 3 ainda faz o `map()` da lista. Como já trabalhamos componentização na primeira aula, agora transferimos a responsabilidade de apresentação para `ProductList` e `ProductCard`. Não adicionaremos novos estados nem novos efeitos.

Copie `etapas/04-componentes/Home.jsx` para `src/pages/Home.jsx`. Os componentes seguintes já fazem parte da versão final.

#### `etapas/04-componentes/Home.jsx`

```jsx
import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList.jsx';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const response = await fetch('https://dummyjson.com/products?limit=6');
      const data = await response.json();
      setProducts(data.products);
    }

    loadProducts();
  }, []);

  return (
    <main className="container main-content">
      <h2>Produtos disponíveis</h2>
      <p>Produtos recebidos: {products.length}</p>
      <ProductList products={products} />
    </main>
  );
}

export default Home;
```

#### `src/components/ProductList.jsx`

```jsx
import ProductCard from './ProductCard.jsx';

function ProductList({ products }) {
  return (
    <section className="product-grid" aria-label="Lista de produtos">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}

export default ProductList;
```

#### `src/components/ProductCard.jsx`

```jsx
function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <div className="product-content">
        <span className="category-tag">{product.category}</span>
        <h3>{product.title}</h3>
        <strong>US$ {product.price.toFixed(2)}</strong>
      </div>
    </article>
  );
}

export default ProductCard;
```

### 7.2. Explicação da comunicação por props

```jsx
<ProductList products={products} />
```

O primeiro `products` é o nome da prop do filho; o segundo é a variável de estado da página. Poderíamos escrever `<ProductList products={apiProducts} />` se esse fosse o nome do estado, sem modificar a assinatura do filho.

```jsx
function ProductList({ products }) {
  // recebe o array por desestruturação da prop
}
```

O `ProductList` percorre o array e entrega um objeto a cada `ProductCard`:

```jsx
<ProductCard key={product.id} product={product} />
```

Nesse trecho, `product={product}` envia o objeto inteiro como prop. `key` é utilizada pelo React para identificar elementos da lista e não chega ao cartão como prop comum.

```jsx
function ProductCard({ product }) {
  return <h3>{product.title}</h3>;
}
```

No código completo, o cartão também exibe categoria, imagem e preço. O `src` da imagem recebe `thumbnail`, e `alt` recebe `title`. O `toFixed(2)` formata o número com duas casas decimais; não converte moeda. Usamos USD como convenção didática para os dados da API.

```mermaid
flowchart TD
 H[Home: products no estado] -->|prop products: array| L[ProductList]
 L -->|map: prop product| C1[ProductCard 1]
 L -->|map: prop product| C2[ProductCard 2]
 L -->|map: prop product| C3[ProductCard 3]
```

```text
Home.jsx
products = [ {id:1, title:'A'}, {id:2, title:'B'} ]
    │  <ProductList products={products} />
    ▼
ProductList.jsx
    │  products.map(...)
    ├── <ProductCard product={objeto A} />
    └── <ProductCard product={objeto B} />
```

**Pergunta:** o ProductList precisa conhecer o endereço da API? Não. Ele recebe um array e apresenta os dados. O cartão também não realiza requisições. Quando Home atualiza o estado, a lista recebe o array atualizado na próxima renderização.

### 7.3. Mudança em relação à primeira aula: title e thumbnail

| Formato original | DummyJSON | Uso nesta versão |
|---|---|---|
| `name` | `title` | `product.title` |
| `id` | `id` | `product.id` |
| `category` | `category` | `product.category` |
| `price` | `price` | `product.price` |
| `icon` (no catálogo anterior) | `thumbnail` | `product.thumbnail` |

Poderíamos normalizar os dados usando um segundo `map()`, mas isso criaria um passo extra. Como o objetivo é explicar fetch e props de forma direta, adotamos os campos da API no próprio cartão. Isso é uma escolha didática, não uma exigência do React. Em projetos maiores, normalizar pode reduzir o acoplamento com fornecedores externos.

## 8. Refatoração: camada de serviços

### 8.1. Por que criar um serviço?

Até agora Home conhece a URL, realiza a requisição, interpreta o JSON e gerencia o estado. Podemos separar a consulta em um módulo JavaScript comum, preservando o padrão da arquitetura anterior.

```mermaid
flowchart LR
 subgraph Antes
 A[API] --> H1[Home: fetch e estado] --> L1[ProductList]
 end
 subgraph Depois
 B[API] --> S[productService.js] --> H2[Home: estado e efeito] --> L2[ProductList]
 end
```

O serviço conhece a API. Home conhece o estado. ProductList conhece a coleção. ProductCard conhece o produto. Assim, o aluno consegue localizar cada responsabilidade em um arquivo.

### 8.2. Arquivo productService.js

#### `src/services/productService.js`

```javascript
const API_URL = 'https://dummyjson.com/products?limit=6';

export async function getProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Erro HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data.products;
}
```

A função `getProducts()` retorna uma Promise cujo valor de sucesso é o array `data.products`. Não retorna a resposta HTTP inteira e não retorna o objeto externo completo. `response.ok` indica status entre 200 e 299. Uma resposta HTTP 404 ou 503 normalmente não rejeita automaticamente a Promise de fetch; por isso verificamos o status e lançamos um erro. Falhas de rede também podem rejeitar a Promise.

Não há `useState`, `useEffect` ou JSX no serviço. Ele é apenas uma função JavaScript exportada. Se desejar demonstrar o serviço isoladamente, no console da aplicação Vite:

```javascript
const { getProducts } = await import('/src/services/productService.js');
console.table(await getProducts());
```

Essa URL de importação é própria do servidor de desenvolvimento Vite.

### 8.3. Home final — apenas um estado e um efeito

Restaure `src/pages/Home.jsx` da versão final do ZIP ou copie o código abaixo.

#### `src/pages/Home.jsx`

```jsx
import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../services/productService.js';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Erro ao carregar produtos:', error);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="container main-content">
      <h2>Produtos disponíveis</h2>
      <p>Produtos recebidos: {products.length}</p>
      <ProductList products={products} />
    </main>
  );
}

export default Home;
```

### 8.4. Entendendo a implementação final

| Trecho | Responsabilidade |
|---|---|
| `useState([])` | Armazena o array recebido |
| `useEffect(..., [])` | Inicia a consulta na montagem |
| `await getProducts()` | Aguarda o retorno do serviço |
| `setProducts(data)` | Armazena o array e solicita nova renderização |
| `console.error(...)` | Registra falhas para investigação |
| `<ProductList products={products} />` | Encaminha o array à lista |

**Por que aqui é `setProducts(data)` e não `setProducts(data.products)`?** Porque o serviço já retornou `data.products`. A variável `data` de Home é o array, não o objeto original. Os nomes de variáveis são locais à função e não determinam seu formato.

```text
API retorna:         { products: [...], total: ..., limit: ... }
Serviço retorna:      [...]
Home armazena:        [...]
ProductList recebe:  [...]
ProductCard recebe:  { id, title, category, price, thumbnail, ... }
```

A versão final registra falhas com `try/catch`, sem criar um estado `error`. Se a consulta falhar, a página continua com zero produtos e o erro aparece no console. Também não diferenciamos visualmente carregamento e resultado vazio. O contador representa produtos recebidos, não o total do servidor. Isso evita introduzir novas variáveis de estado; para produção, seriam necessários estados visuais explícitos, validação de dados e tratamento do ciclo de vida da requisição.

### 8.5. Arquitetura final

```mermaid
flowchart TD
 A[App] --> H[Header]
 A --> P[Home]
 A --> F[Footer]
 API[DummyJSON] <-->|GET e JSON| S[productService.js]
 P -->|chama getProducts| S
 S -->|retorna array| P
 P -->|products| L[ProductList]
 L -->|product| C[ProductCard]
```

```text
API REST ⇄ productService.js → Home.jsx (useState + useEffect)
                                   └── ProductList (map)
                                       └── ProductCard (props)
```

## 9. Testes, exercícios e revisão

### 9.1. Resultado esperado

```text
┌─────────────────────────────────────────────────┐
│ CAPACITAÇÃO REACT — AULA 02                     │
│ Catálogo de produtos                            │
│ Componentes React integrados a uma API REST.    │
├─────────────────────────────────────────────────┤
│ Produtos disponíveis                            │
│ Produtos recebidos: 6                           │
│ ┌───────────┐ ┌───────────┐ ┌───────────┐        │
│ │  imagem   │ │  imagem   │ │  imagem   │        │
│ │ categoria │ │ categoria │ │ categoria │        │
│ │ Produto A │ │ Produto B │ │ Produto C │        │
│ │ US$ 9.99  │ │ US$ 19.99 │ │ US$ 29.99 │        │
│ └───────────┘ └───────────┘ └───────────┘        │
│                ... demais cartões               │
├─────────────────────────────────────────────────┤
│ Catálogo de produtos — React / DummyJSON        │
└─────────────────────────────────────────────────┘
```


### 9.4. Questionário de fixação

| Pergunta | Resposta esperada |
|---|---|
| O fetch pertence ao React? | Não; é uma API disponível no navegador. |
| Qual método foi utilizado? | GET. |
| Por que dois awaits? | Para aguardar a resposta e a interpretação do corpo. |
| De onde vem data.products? | Do contrato JSON do endpoint de coleção. |
| Por que useState? | Para armazenar dados entre renderizações e solicitar atualização. |
| Por que useEffect? | Para iniciar a consulta ao montar a página, fora da renderização. |
| Por que dependências vazias? | A consulta não depende de nenhum valor reativo neste exemplo. |
| Onde fica o map? | Em ProductList. |
| O que ProductCard recebe? | Um objeto product. |
| Por que setProducts(data) após getProducts? | O serviço retorna o array diretamente. |
| HTTP 404 rejeita fetch automaticamente? | Normalmente não; verificamos response.ok. |
| Qual a vantagem do serviço? | Separar a comunicação externa da interface. |

### 9.5. Erros comuns

| Sintoma | Possível causa | Correção |
|---|---|---|
| `products.map is not a function` | Estado recebeu o objeto externo | Usar `data.products` ao extrair o array |
| Título vazio | Uso de `product.name` | Acessar `product.title` |
| Muitas requisições | fetch no corpo do componente ou dependência incorreta | Usar efeito com `[]` neste exemplo |
| Duas consultas ao montar em desenvolvimento | StrictMode | Compreender o ciclo extra; não remover apenas para ocultá-lo |
| `Failed to fetch` | Rede, CORS ou servidor | Verificar Network e conexão |
| `Failed to resolve import` | Caminho incorreto | Conferir nomes e diretórios |
| Lista vazia após falha | Erro registrado apenas no console | Verificar Console/Network; nesta versão não há estado visual de erro |

### 9.6. Testes e build (opcional)

```bash
npm test
npm run build
npm run preview
```

Os dois testes automatizados do serviço utilizam respostas simuladas, sem depender da API real. Verificam a extração do array e uma resposta HTTP de erro. O build produz `dist/`; preview permite verificar localmente a versão de distribuição, mas não é um servidor de produção. Não inclua chaves privadas no código do navegador.

## 10. Apêndice — projeto final completo

O projeto final tem a seguinte estrutura (os arquivos das etapas estão incluídos separadamente no ZIP e foram reproduzidos nas seções anteriores):

```text
catalogo-produtos-aula02-simples/
├── etapas/
│   ├── 01-fetch-clique/Home.jsx
│   ├── 02-lista-html/Home.jsx
│   ├── 03-useeffect/Home.jsx
│   ├── 04-componentes/Home.jsx
│   └── README.md
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductList.jsx
│   │   └── ProductCard.jsx
│   ├── pages/Home.jsx
│   ├── services/productService.js
│   ├── styles/global.css
│   ├── App.jsx
│   └── main.jsx
├── tests/productService.test.js
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── Aula_02_React_Simplificada.md
```

Os códigos abaixo são os arquivos finais completos, idênticos aos do ZIP. O material didático e o README das etapas são distribuídos junto com o projeto. Não existe pasta de dados locais ativa nem dependência de arquivos do projeto anterior.

#### `package.json`

```json
{
  "name": "catalogo-produtos-aula02-simples",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "node --test"
  },
  "dependencies": {
    "react": "19.1.0",
    "react-dom": "19.1.0"
  },
  "devDependencies": {
    "vite": "6.3.5",
    "@vitejs/plugin-react": "4.5.2"
  }
}
```

#### `vite.config.js`

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

#### `index.html`

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Catálogo de produtos — Aula 02</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

#### `src/main.jsx`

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

#### `src/App.jsx`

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

#### `src/components/Header.jsx`

```jsx
function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <p className="eyebrow">Capacitação React — Aula 02</p>
        <h1>Catálogo de produtos</h1>
        <p>Componentes React integrados a uma API REST.</p>
      </div>
    </header>
  );
}

export default Header;
```

#### `src/components/Footer.jsx`

```jsx
function Footer() {
  return (
    <footer className="site-footer">
      <p>Catálogo de produtos — React / DummyJSON</p>
    </footer>
  );
}

export default Footer;
```

#### `src/components/ProductList.jsx`

```jsx
import ProductCard from './ProductCard.jsx';

function ProductList({ products }) {
  return (
    <section className="product-grid" aria-label="Lista de produtos">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}

export default ProductList;
```

#### `src/components/ProductCard.jsx`

```jsx
function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <div className="product-content">
        <span className="category-tag">{product.category}</span>
        <h3>{product.title}</h3>
        <strong>US$ {product.price.toFixed(2)}</strong>
      </div>
    </article>
  );
}

export default ProductCard;
```

#### `src/services/productService.js`

```javascript
const API_URL = 'https://dummyjson.com/products?limit=6';

export async function getProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Erro HTTP: ${response.status}`);
  }

  const data = await response.json();
  return data.products;
}
```

#### `src/pages/Home.jsx`

```jsx
import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../services/productService.js';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Erro ao carregar produtos:', error);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="container main-content">
      <h2>Produtos disponíveis</h2>
      <p>Produtos recebidos: {products.length}</p>
      <ProductList products={products} />
    </main>
  );
}

export default Home;
```

#### `src/styles/global.css`

```css
:root {
  font-family: system-ui, sans-serif;
  color: #172033;
  background: #f4f7fb;
}

* { box-sizing: border-box; }
body { margin: 0; }
.app-shell { min-height: 100vh; display: flex; flex-direction: column; }
.container { width: min(1120px, calc(100% - 2rem)); margin-inline: auto; }
.site-header { padding: 2.5rem 0; color: white; background: linear-gradient(135deg, #111827, #20365c); }
.site-header h1 { margin: .3rem 0; font-size: clamp(2rem, 5vw, 3rem); }
.site-header p { margin: .5rem 0; color: #dbeafe; }
.site-header .eyebrow { color: #61dafb; font-size: .8rem; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; }
.main-content { flex: 1; padding-block: 2rem 3rem; }
.product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 1rem; }
.product-card { overflow: hidden; background: white; border: 1px solid #dce5f2; border-radius: 1rem; box-shadow: 0 8px 20px #1f2f4c0f; }
.product-card img { display: block; width: 100%; height: 180px; object-fit: contain; background: #e8eff9; }
.product-content { padding: 1rem; }
.product-content h3 { margin: .6rem 0; font-size: 1.15rem; }
.category-tag { display: inline-block; padding: .25rem .5rem; border-radius: 1rem; background: #e1f3f8; color: #0e607a; font-size: .8rem; }
.product-content strong { color: #132f53; }
.site-footer { padding: 1rem; background: #111827; color: #dbeafe; text-align: center; }
button { padding: .7rem 1rem; border: 0; border-radius: .6rem; background: #176b87; color: white; font: inherit; cursor: pointer; }
button:focus-visible { outline: 3px solid #176b87; outline-offset: 3px; }
```

#### `tests/productService.test.js`

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import { getProducts } from '../src/services/productService.js';

test('retorna o array products da resposta', async (t) => {
  const products = [{ id: 1, title: 'Produto', price: 10 }];
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url, 'https://dummyjson.com/products?limit=6');
    return new Response(JSON.stringify({ products, total: 100 }));
  });
  assert.deepEqual(await getProducts(), products);
});

test('rejeita uma resposta HTTP com erro', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 503 }));
  await assert.rejects(getProducts(), /HTTP: 503/);
});
```

#### `.gitignore`

```text
node_modules
dist
.DS_Store
*.local
```

#### `README.md`

````markdown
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
````

#### `etapas/README.md`

````markdown
# Roteiro de programação ao vivo

Cada pasta contém um Home.jsx completo. Copie o arquivo da etapa para `src/pages/Home.jsx`, substituindo seu conteúdo anterior. Mantenha `src/components`, CSS e os demais arquivos do projeto. As etapas não são projetos independentes.

1. `01-fetch-clique`: botão e contador de produtos.
2. `02-lista-html`: botão e lista de nomes.
3. `03-useeffect`: consulta automática e lista de nomes.
4. `04-componentes`: consulta automática e cartões via ProductList.
5. Versão final: restaure o Home.jsx original do ZIP (faça uma cópia antes de começar), com `getProducts` importado do serviço.

As versões 01–04 focam o caminho de sucesso. A versão final verifica o status HTTP e registra falhas no console. Nenhuma etapa depende de arquivos de outra etapa além dos componentes do projeto principal.
````

## 11. Referências e notas finais

- [React — useState](https://react.dev/reference/react/useState)
- [React — useEffect](https://react.dev/reference/react/useEffect)
- [React — Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)
- [React — Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- [React — Rendering Lists](https://react.dev/learn/rendering-lists)
- [MDN — Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [DummyJSON — Products](https://dummyjson.com/docs/products)
- [Vite — Getting Started](https://vite.dev/guide/)

