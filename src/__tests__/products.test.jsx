import { screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { mockFetch, renderApp } from "./helpers";

test("shows the shoes from the server", async () => {
  mockFetch();
  renderApp("/shop");

  expect(await screen.findByText("Street Runner")).toBeInTheDocument();
  expect(screen.getByText("Savanna Boot")).toBeInTheDocument();
});

test("shows an error when the server is down", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  renderApp("/shop");

  expect(await screen.findByText(/could not load shoes/i)).toBeInTheDocument();
});