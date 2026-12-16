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
