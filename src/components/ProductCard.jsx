function ProductCard({ product }) {
  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Made in {product.origin}</p>
      <p>KES {product.price}</p>
    </article>
  );
}

export default ProductCard;