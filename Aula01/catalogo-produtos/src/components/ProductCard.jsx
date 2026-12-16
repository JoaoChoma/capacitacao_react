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
