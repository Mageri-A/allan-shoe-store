import { useEffect, useId, useRef } from "react";

function SearchBar({ search, onSearch }) {
  const id = useId();
  const inputRef = useRef(null);

  // Put the cursor in the search box when the page opens
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <label htmlFor={id}>Search shoes</label>
      <input
        id={id}
        ref={inputRef}
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;