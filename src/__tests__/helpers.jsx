import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import App from "../App";
import ProductProvider from "../context/ProductProvider";

const shoes = [
  { id: 1, name: "Street Runner", description: "Light running sneaker", origin: "Vietnam", price: 4500 },
  { id: 2, name: "Savanna Boot", description: "Suede ankle boot", origin: "Kenya", price: 6200 },
];

// A fake server, so tests don't need json-server running
export function mockFetch() {
  const fetchMock = vi.fn(async (url, options = {}) => {
    const body = options.body ? JSON.parse(options.body) : {};
    let data = shoes;

    if (options.method === "POST") data = { id: 3, ...body };
    if (options.method === "PATCH") {
      const id = Number(url.split("/").pop());
      data = { ...shoes.find((shoe) => shoe.id === id), ...body };
    }
    if (options.method === "DELETE") data = {};

    return { ok: true, json: async () => data };
  });

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

export function renderApp(path = "/") {
  render(
    <MemoryRouter initialEntries={[path]}>
      <ProductProvider>
        <App />
      </ProductProvider>
    </MemoryRouter>
  );
}