import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { mockFetch, renderApp } from "./helpers";

test("navigates between all three pages", async () => {
  mockFetch();
  const user = userEvent.setup();
  renderApp();

  expect(screen.getByRole("heading", { name: "Allan's Shoe Store" })).toBeInTheDocument();

  await user.click(screen.getByRole("link", { name: "Shop" }));
  expect(screen.getByRole("heading", { name: "Shop" })).toBeInTheDocument();

  await user.click(screen.getByRole("link", { name: "Admin Portal" }));
  expect(screen.getByRole("heading", { name: "Admin Portal" })).toBeInTheDocument();
});