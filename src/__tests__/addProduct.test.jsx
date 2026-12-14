import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { mockFetch, renderApp } from "./helpers";

test("adds a new shoe", async () => {
  const fetchMock = mockFetch();
  const user = userEvent.setup();
  renderApp("/admin");

  await user.type(screen.getByLabelText("Shoe name"), "City Loafer");
  await user.type(screen.getByLabelText("Description"), "Smart loafer");
  await user.type(screen.getByLabelText("Origin"), "Kenya");
  await user.type(screen.getByLabelText("Price (KES)"), "3000");
  await user.click(screen.getByRole("button", { name: "Submit" }));

  expect(await screen.findByText("Saved!")).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3001/shoes",
    expect.objectContaining({ method: "POST" })
  );

  await user.click(screen.getByRole("link", { name: "Shop" }));
  expect(screen.getByText("City Loafer")).toBeInTheDocument();
});

test("rejects an empty form", async () => {
  const fetchMock = mockFetch();
  const user = userEvent.setup();
  renderApp("/admin");

  await user.click(screen.getByRole("button", { name: "Submit" }));

  expect(screen.getByText(/fill in every field/i)).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1); // only the first GET
});