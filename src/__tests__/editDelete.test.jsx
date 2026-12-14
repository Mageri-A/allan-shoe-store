import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { mockFetch, renderApp } from "./helpers";

async function getCard(name) {
  return (await screen.findByText(name)).closest("article");
}

test("edits a shoe's price", async () => {
  mockFetch();
  const user = userEvent.setup();
  renderApp("/shop");

  const card = await getCard("Street Runner");
  await user.click(within(card).getByRole("button", { name: "Edit" }));

  const price = screen.getByLabelText("Price (KES)");
  await user.clear(price);
  await user.type(price, "5000");
  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(await screen.findByText("KES 5000")).toBeInTheDocument();
});

test("deletes a shoe", async () => {
  mockFetch();
  vi.spyOn(window, "confirm").mockReturnValue(true);
  const user = userEvent.setup();
  renderApp("/shop");

  const card = await getCard("Street Runner");
  await user.click(within(card).getByRole("button", { name: "Delete" }));

  await waitFor(() =>
    expect(screen.queryByText("Street Runner")).not.toBeInTheDocument()
  );
});