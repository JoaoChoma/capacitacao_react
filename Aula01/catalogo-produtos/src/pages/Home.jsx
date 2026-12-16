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
