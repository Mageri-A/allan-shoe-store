import { useId, useState } from "react";

const emptyProduct = { name: "", description: "", origin: "", price: "" };

function ProductForm({ initialValues = emptyProduct, buttonText, onSubmit }) {
  const id = useId();
  const [form, setForm] = useState(initialValues);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const product = {
      name: form.name.trim(),
      description: form.description.trim(),
      origin: form.origin.trim(),
      price: Number(form.price),
    };

    if (!product.name || !product.description || !product.origin || product.price <= 0) {
      setMessage("Fill in every field, with a price above 0.");
      return;
    }

    try {
      await onSubmit(product);
      setForm(initialValues);
      setMessage("Saved!");
    } catch {
      setMessage("Could not save. Is the server running?");
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label htmlFor={`${id}-name`}>Shoe name</label>
      <input id={`${id}-name`} name="name" value={form.name} onChange={handleChange} />

      <label htmlFor={`${id}-description`}>Description</label>
      <input id={`${id}-description`} name="description" value={form.description} onChange={handleChange} />

      <label htmlFor={`${id}-origin`}>Origin</label>
      <input id={`${id}-origin`} name="origin" value={form.origin} onChange={handleChange} />

      <label htmlFor={`${id}-price`}>Price (KES)</label>
      <input id={`${id}-price`} name="price" type="number" value={form.price} onChange={handleChange} />

      <button type="submit">{buttonText}</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default ProductForm;