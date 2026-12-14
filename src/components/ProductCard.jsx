import { useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductForm from "./ProductForm";

function ProductCard({ product }) {
  const { updateProduct, deleteProduct } = useProducts();
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSave(changes) {
    await updateProduct(product.id, changes);
    setIsEditing(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    try {
      await deleteProduct(product.id);
    } catch {
      setMessage("Could not delete.");
    }
  }

  if (isEditing) {
    return (
      <article className="card">
        <ProductForm initialValues={product} buttonText="Save" onSubmit={handleSave} />
        <button onClick={() => setIsEditing(false)}>Cancel</button>
      </article>
    );
  }

  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Made in {product.origin}</p>
      <p>KES {product.price}</p>
      <div className="actions">
        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
      {message && <p>{message}</p>}
    </article>
  );
}

export default ProductCard;