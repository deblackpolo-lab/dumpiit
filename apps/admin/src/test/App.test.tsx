import { render, screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router";
import { describe, it, expect, vi } from "vitest";
import App from "../App";
function Path() {
  const path = useLocation();
  return (
    <output aria-label="Current path">{path.pathname + path.search}</output>
  );
}
function start(path = "/") {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <Path />
    </MemoryRouter>,
  );
  return userEvent.setup();
}
async function account(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getAllByRole("button", { name: "Super Admin" })[0]);
  return screen.getByRole("dialog");
}
describe("A01–A03 connected frontend", () => {
  it("opens the selected booking and returns with filters, sorting and selection retained", async () => {
    const user = start();
    await screen.findByRole("heading", { name: "Dashboard", level: 1 });
    await user.click(screen.getByRole("link", { name: "Bookings" }));
    await user.type(
      screen.getByRole("textbox", { name: "Search name or reference" }),
      "Adjoa",
    );
    await user.click(screen.getByRole("button", { name: "Sort A–Z" }));
    await user.click(
      screen.getByRole("link", { name: "Open Adjoa Asare booking" }),
    );
    expect(
      await screen.findByRole("heading", { name: "Booking details", level: 1 }),
    ).toBeVisible();
    expect(screen.getByText("COL-B01-03 · Adjoa Asare")).toBeVisible();
    expect(screen.getByText("GH₵42.00")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Back to bookings" }));
    expect(
      screen.getByRole("textbox", { name: "Search name or reference" }),
    ).toHaveValue("Adjoa");
    expect(screen.getByRole("button", { name: "Sort Z–A" })).toBeVisible();
    expect(screen.getByLabelText("Current path")).toHaveTextContent(
      "selected=COL-B01-03",
    );
    await waitFor(() =>
      expect(
        screen.getByRole("link", { name: "Open Adjoa Asare booking" }),
      ).toHaveFocus(),
    );
  });
  it("filters eligible bookings, then exposes recoverable empty search", async () => {
    const user = start("/bookings");
    await screen.findByRole("list", { name: "Bookings worklist" });
    await user.click(
      screen.getByRole("button", { name: "Review eligible work" }),
    );
    expect(
      within(
        screen.getByRole("list", { name: "Bookings worklist" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(2);
    expect(
      screen.queryByRole("link", { name: "Open Kojo Addy booking" }),
    ).not.toBeInTheDocument();
    await user.type(
      screen.getByRole("textbox", { name: "Search name or reference" }),
      "unknown",
    );
    expect(
      screen.getByRole("heading", { name: "No bookings found" }),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(
      within(
        screen.getByRole("list", { name: "Bookings worklist" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(6);
  });
  it("resumes the exact detail route and original list context after session expiry", async () => {
    const user = start("/bookings?q=Adjoa");
    await screen.findByRole("list", { name: "Bookings worklist" });
    await user.click(
      screen.getByRole("link", { name: "Open Adjoa Asare booking" }),
    );
    const before = screen.getByLabelText("Current path").textContent;
    const dialog = await account(user);
    await user.click(
      within(dialog).getByRole("button", { name: "Expire sample session" }),
    );
    expect(
      screen.getByRole("heading", { name: "Session expired" }),
    ).toBeVisible();
    expect(screen.queryByText("16 Community Road")).not.toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Resume sample session" }),
    );
    await user.click(screen.getByRole("button", { name: "Continue" }));
    await user.type(screen.getByLabelText("Email code"), "246810");
    await user.click(
      screen.getByRole("button", { name: "Verify and sign in" }),
    );
    expect(screen.getByLabelText("Current path")).toHaveTextContent(before!);
    await user.click(screen.getByRole("button", { name: "Back to bookings" }));
    expect(
      screen.getByRole("textbox", { name: "Search name or reference" }),
    ).toHaveValue("Adjoa");
  });
  it("shows refresh errors without losing accepted rows; retry restores them", async () => {
    const user = start("/bookings");
    await screen.findByRole("list", { name: "Bookings worklist" });
    const dialog = await account(user);
    await user.selectOptions(
      within(dialog).getByLabelText("Preview state"),
      "error",
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Close dialog" }),
    );
    expect(screen.getByRole("alert")).toHaveTextContent(
      "last loaded sample records",
    );
    expect(
      within(
        screen.getByRole("list", { name: "Bookings worklist" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(6);
    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(
      screen.getByRole("status", { name: "Loading sample records" }),
    ).toBeVisible();
    expect(
      await screen.findByRole("list", { name: "Bookings worklist" }),
    ).toBeVisible();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
  it("denies simulated booking access and restores the same route", async () => {
    const user = start("/bookings/COL-B01-03");
    await screen.findByRole("heading", { name: "Booking details" });
    const dialog = await account(user);
    await user.click(
      within(dialog).getByRole("button", { name: "Remove sample permission" }),
    );
    expect(
      screen.getByRole("heading", { name: "Access unavailable" }),
    ).toBeVisible();
    expect(screen.queryByText("16 Community Road")).not.toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Restore sample permission" }),
    );
    expect(
      screen.getByRole("heading", { name: "Booking details" }),
    ).toBeVisible();
  });
  it("contains render failures and retains the fixture on recovery", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const user = start("/bookings");
    await screen.findByRole("list", { name: "Bookings worklist" });
    const dialog = await account(user);
    await user.selectOptions(
      within(dialog).getByLabelText("Preview state"),
      "crash",
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Close dialog" }),
    );
    expect(
      screen.getByRole("heading", { name: "This view could not be displayed" }),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Reload view" }));
    expect(
      await screen.findByRole("list", { name: "Bookings worklist" }),
    ).toBeVisible();
    expect(
      within(
        screen.getByRole("list", { name: "Bookings worklist" }),
      ).getAllByRole("listitem"),
    ).toHaveLength(6);
  });
  it("switches details tabs with the keyboard and preserves real selected values", async () => {
    const user = start("/bookings/COL-B01-04");
    await screen.findByRole("heading", { name: "Booking details" });
    screen.getByRole("tab", { name: "Service" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Payment" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Payment" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tabpanel")).toHaveTextContent("PAY-B01-04");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("GH₵20.00");
  });
});
