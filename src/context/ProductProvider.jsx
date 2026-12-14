import { useEffect, useState } from "react";
import { ProductContext } from "./ProductContext";

// Uses the live server on Vercel, and localhost on your computer
const BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";
const API = `${BASE}/shoes`;

// Shared fetch helper that fails loudly on a bad response
async function request(url, method, body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}

function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  // GET the shoes once, when the app first loads
  useEffect(() => {
    request(API, "GET")
      .then(setProducts)
      .catch(() => setError("Could not load shoes. Is the server running?"));
  }, []);

  async function addProduct(product) {
    const saved = await request(API, "POST", product);
    setProducts((current) => [...current, saved]);
  }

  async function updateProduct(id, changes) {
    const saved = await request(`${API}/${id}`, "PATCH", changes);
    setProducts((current) =>
      current.map((item) => (item.id === id ? saved : item))
    );
  }

  async function deleteProduct(id) {
    await request(`${API}/${id}`, "DELETE");
    setProducts((current) => current.filter((item) => item.id !== id));
  }

  return (
    <ProductContext.Provider
      value={{ products, error, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;