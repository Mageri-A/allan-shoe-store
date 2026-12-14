import { useState } from "react";
import LocationFilter from "../components/LocationFilter";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import useProducts from "../hooks/useProducts";

function Shop() {
  const { products, error } = useProducts();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);

  // Each origin appears only once in the filter list
  const locations = [...new Set(products.map((product) => product.origin))];

  function toggleLocation(location) {
    setSelected((current) =>
      current.includes(location)
        ? current.filter((item) => item !== location)
        : [...current, location]
    );
  }

  // A shoe must match the search AND the ticked locations
  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesLocation =
      selected.length === 0 || selected.includes(product.origin);
    return matchesSearch && matchesLocation;
  });

  return (
    <section>
      <h2>Shop</h2>
      {error && <p className="message">{error}</p>}
      <div className="shop">
        <aside className="sidebar">
          <SearchBar search={search} onSearch={setSearch} />
          <LocationFilter
            locations={locations}
            selected={selected}
            onToggle={toggleLocation}
          />
        </aside>
        <ProductList products={visibleProducts} />
      </div>
    </section>
  );
}

export default Shop;