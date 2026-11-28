import { describe, expect, it } from "vitest";
import { eligibleForAssignment, money, paidTotal } from "@dumpiit/domain";
import { bookings } from "../data/fixtures";
import { dashboard, filterBookings, getFilters } from "../data/selectors";
describe("accepted synthetic business relationships", () => {
  it("keeps payment received distinct from a confirmed collection and assignment eligibility", () => {
    const unresolved = bookings.find((b) => b.id === "PAY-B01-06")!;
    expect(unresolved.paidPesewas).toBe(2000);
    expect(unresolved.booking).toBe("Needs resolution");
    expect(eligibleForAssignment(unresolved)).toBe(false);
    expect(dashboard(bookings).scheduled).toBe(5);
  });
  it("uses the accepted itemised snapshot and Ghana cedi display", () => {
    const adjoa = bookings.find((b) => b.id === "COL-B01-03")!;
    expect(adjoa.charges.map((c) => c.pesewas)).toEqual([2000, 1500, 700]);
    expect(paidTotal(adjoa)).toBe(adjoa.paidPesewas);
    expect(money(paidTotal(adjoa))).toBe("GH₵42.00");
  });
  it("derives the financial snapshot from matched payments independently of service confirmation", () => {
    expect(dashboard(bookings).received).toBe(8200);
    expect(dashboard(bookings).receipts).toHaveLength(3);
    expect(
      dashboard(bookings).receipts.map((r) =>
        "bookingId" in r ? r.bookingId : r.id,
      ),
    ).toContain("PAY-B01-06");
    expect(bookings.find((b) => b.id === "COL-M5-01")?.paidPesewas).toBeNull();
    expect(dashboard(bookings).ready.map((b) => b.customer)).toEqual([
      "Adjoa Asare",
      "Abena Addo",
    ]);
  });
  it("combines search, payment and eligibility without mutating the source", () => {
    const filters = getFilters(
      new URLSearchParams("q=Adjoa&payment=Paid&assignment=eligible&sort=asc"),
    );
    expect(filterBookings(bookings, filters).map((b) => b.id)).toEqual([
      "COL-B01-03",
    ]);
    expect(bookings).toHaveLength(6);
    expect(
      filterBookings(bookings, { ...filters, q: "not a customer" }),
    ).toHaveLength(0);
  });
});

