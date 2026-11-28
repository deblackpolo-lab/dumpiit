import { eligibleForAssignment, type Booking } from "@dumpiit/domain";
import { operationalIssues, type BusinessState } from "@dumpiit/domain";
import { financialSnapshot, paymentView } from "@dumpiit/domain";
import { workspace } from "./fixtures";
export interface BookingFilters {
  q: string;
  collection: string;
  payment: string;
  assignment: string;
  status: string;
  sort: string;
  area?: string;
  date?: string;
}
export const getFilters = (params: URLSearchParams): BookingFilters => ({
  q: params.get("q") ?? "",
  collection: params.get("collection") ?? "",
  payment: params.get("payment") ?? "",
  assignment: params.get("assignment") ?? "",
  status: params.get("status") ?? "",
  sort: params.get("sort") ?? "",
  area: params.get("area") ?? "",
  date: params.get("date") ?? workspace.date,
});
export function filterBookings(
  records: readonly Booking[],
  filters: BookingFilters,
) {
  const query = filters.q.trim().toLocaleLowerCase();
  const result = records.filter(
    (b) =>
      (!filters.date || filters.date === "all" || b.date === filters.date) &&
      (!filters.area || b.areaId === filters.area) &&
      (!query ||
        `${b.customer} ${b.id} ${b.location.address} ${b.location.community} ${b.location.subarea}`
          .toLocaleLowerCase()
          .includes(query)) &&
      (!filters.collection || b.collection === filters.collection) &&
      (!filters.payment || b.payment === filters.payment) &&
      (!filters.status || b.booking === filters.status) &&
      (!filters.assignment ||
        (filters.assignment === "eligible"
          ? eligibleForAssignment(b)
          : filters.assignment === "assigned"
            ? !!b.assignment
            : !b.assignment)),
  );
  if (filters.sort === "asc" || filters.sort === "desc")
    result.sort(
      (a, b) =>
        a.customer.localeCompare(b.customer) *
        (filters.sort === "asc" ? 1 : -1),
    );
  return result;
}
export function dashboard(
  records: readonly Booking[],
  business?: BusinessState,
) {
  const selected = records.filter((b) => b.date === workspace.date);
  const confirmed = selected.filter((b) => b.booking === "Confirmed");
  return {
    scheduled: confirmed.length,
    completed: confirmed.filter((b) => b.collection === "Completed").length,
    inProgress: confirmed.filter((b) => b.collection === "In progress").length,
    notStarted: confirmed.filter((b) => b.collection === "Not started").length,
    needsAttention: confirmed.filter((b) => b.collection === "Needs attention")
      .length,
    ready: selected.filter(eligibleForAssignment),
    exceptions: selected.filter((b) => b.booking === "Needs resolution"),
    criticalCount: business
      ? operationalIssues(business).filter((i) => i.critical).length
      : records.filter((b) => b.booking === "Needs resolution").length,
    receipts: business
      ? business.financialPayments.filter(
          (p) =>
            p.scope === "Operational source" &&
            paymentView(business, p.id)?.receipt,
        )
      : records.filter((b) => b.receiptId && b.paidPesewas !== null),
    received: business
      ? financialSnapshot(business, "Operational source").gross
      : records
          .filter((b) => b.receiptId)
          .reduce((n, b) => n + (b.paidPesewas ?? 0), 0),
  };
}
