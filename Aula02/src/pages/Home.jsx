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
