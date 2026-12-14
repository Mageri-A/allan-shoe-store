import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { mockFetch, renderApp } from "./helpers";

test("focuses the search box and filters by name", async () => {
  mockFetch();
  const user = userEvent.setup();
  renderApp("/shop");
  await screen.findByText("Street Runner");

  const search = screen.getByLabelText("Search shoes");
  expect(search).toHaveFocus();

  await user.type(search, "boot");
  expect(screen.getByText("Savanna Boot")).toBeInTheDocument();
  expect(screen.queryByText("Street Runner")).not.toBeInTheDocument();
});

test("filters by location", async () => {
  mockFetch();
  const user = userEvent.setup();
  renderApp("/shop");
  await screen.findByText("Street Runner");

  await user.click(screen.getByRole("checkbox", { name: "Kenya" }));
  expect(screen.getByText("Savanna Boot")).toBeInTheDocument();
  expect(screen.queryByText("Street Runner")).not.toBeInTheDocument();
});