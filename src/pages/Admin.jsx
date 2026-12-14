import ProductForm from "../components/ProductForm";
import useProducts from "../hooks/useProducts";

function Admin() {
  const { addProduct } = useProducts();

  return (
    <section>
      <h2>Admin Portal</h2>
      <div className="panel">
        <ProductForm buttonText="Submit" onSubmit={addProduct} />
      </div>
    </section>
  );
}

export default Admin;