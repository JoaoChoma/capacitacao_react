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
