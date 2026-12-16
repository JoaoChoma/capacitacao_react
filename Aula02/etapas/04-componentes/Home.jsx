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
