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
