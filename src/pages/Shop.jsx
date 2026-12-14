import ProductList from "../components/ProductList";
import useProducts from "../hooks/useProducts";

function Shop() {
  const { products, error } = useProducts();

  return (
    <section>
      <h2>Shop</h2>
      {error && <p className="message">{error}</p>}
      <ProductList products={products} />
    </section>
  );
}

export default Shop;