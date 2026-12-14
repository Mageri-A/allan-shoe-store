import { useEffect, useState } from "react";
import { ProductContext } from "./ProductContext";

const API = "http://localhost:3001/shoes";

function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  // GET the shoes once, when the app first loads
  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then(setProducts)
      .catch(() => setError("Could not load shoes. Is the server running?"));
  }, []);

  // POST a new shoe
  async function addProduct(product) {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error("Request failed");
    const saved = await res.json();
    setProducts((current) => [...current, saved]);
  }

  return (
    <ProductContext.Provider value={{ products, error, addProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;