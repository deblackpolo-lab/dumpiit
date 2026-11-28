import {assignmentForBooking} from './routing';
import type { Actor, BusinessState, Permission } from "./business";
import { validDate } from "./areas";
import { paymentView, settlementTotals } from "./finance";
import { projectPurchasing, expenseView, payable } from "./purchasing";
import {
  treasuryRecords,
  salaryView,
  salaryPaymentState,
  periodState,
  fundView,
  moneySources,
  companyMoney,
} from "./treasury";
import {
  inventoryRecords,
  inventoryLedger,
  countState,
  companyAssets,
} from "./inventory";
import { fuelRecords, fuelLedger, fuelCountState, litres } from "./fuel";

export const reportKinds = [
  "Customer receipts",
  "Refunds",
  "Settlements",
  "Operating costs",
  "Supplier payables",
  "Payroll",
  "Staff funds",
  "Money movements",
  "Purchases",
  "Stock movements",
  "Stock counts",
  "Assets and incidents",
  "Fuel",
  "Bin obligations",
  "Collections",
] as const;
export type ReportKind = (typeof reportKinds)[number];
export interface ReportFilters {
  start: string;
  end: string;
  cohort: string;
  service: string;
  areaId: string;
  customerId: string;
  employeeId: string;
  driverId: string;
  vehicleId: string;
  supplierId: string;
  status: string;
  includeUndated: boolean;
}
export const defaultReportFilters = (): ReportFilters => ({
  start: "2027-02-01",
  end: "2027-02-28",
  cohort: "",
  service: "",
  areaId: "",
  customerId: "",
  employeeId: "",
  driverId: "",
  vehicleId: "",
  supplierId: "",
  status: "",
  includeUndated: false,
});
const plusDay = (d: string, n: number) =>
  new Date(Date.parse(d + "T12:00:00Z") + n * 86400000)
    .toISOString()
    .slice(0, 10);
export function reportingRange(preset: string, fixture: string, today: string) {
  const anchor = preset === "fixture" ? fixture : today;
  if (!validDate(anchor)) throw new Error("Choose a valid anchor date.");
  if (preset === "week") {
    const n = (new Date(anchor + "T12:00:00Z").getUTCDay() + 6) % 7;
    return { start: plusDay(anchor, -n), end: plusDay(anchor, 6 - n) };
  }
  if (preset === "month") {
    const start = anchor.slice(0, 7) + "-01";
    const next = new Date(start + "T12:00:00Z");
    next.setUTCMonth(next.getUTCMonth() + 1);
    return { start, end: plusDay(next.toISOString().slice(0, 10), -1) };
  }
  if (preset === "year")
    return {
      start: anchor.slice(0, 4) + "-01-01",
      end: anchor.slice(0, 4) + "-12-31",
    };
  return { start: anchor, end: anchor };
}
export function reportFilterProblems(f: ReportFilters) {
  return !validDate(f.start) || !validDate(f.end) || f.start > f.end
    ? ["Select a valid date range; start must not follow end."]
    : [];
}
const dateOf = (s: string | undefined | null) =>
  s && validDate(s.slice(0, 10)) ? s.slice(0, 10) : null;
const integer = (n: number) => Number.isSafeInteger(n);
export function sumReportPesewas(values: readonly number[]) {
  let total = 0;
  for (const v of values) {
    if (!integer(v) || !integer(total + v))
      throw new Error("Report amount exceeds safe integer pesewas.");
    total += v;
  }
  return total;
}
const text = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length > 0 && v.length <= 2000;
export interface ReportRow {
  key: string;
  kind: ReportKind;
  sourceId: string;
  cohort: string;
  date: string | null;
  dateBasis: string;
  periodStart: string | null;
  periodEnd: string | null;
  category: string;
  status: string;
  amountPesewas: number | null;
  amountState: string;
  quantity: number | null;
  unit: string;
  customerId: string;
  employeeId: string;
  driverId: string;
  vehicleId: string;
  supplierId: string;
  areaId: string;
  routeId: string;
  service: string;
  href: string;
  evidence: string;
  detail: string;
}
export function canReadReport(actor: Actor, kind: ReportKind) {
  return (
    actor.active &&
    actor.permissions.includes("report-read") &&
    (["Payroll", "Staff funds"].includes(kind)
      ? actor.permissions.includes("payroll-read")
      : kind === "Fuel"
        ? actor.permissions.includes("fuel-read")
        : kind === "Stock movements" ||
            kind === "Stock counts" ||
            kind === "Assets and incidents"
          ? actor.permissions.includes("inventory-read")
          : kind === "Collections" || kind === "Bin obligations"
            ? actor.permissions.includes("read")
            : kind === "Money movements"
              ? actor.permissions.includes("money-read")
              : actor.permissions.includes("finance-read"))
  );
}
export function filterReportRows(rows: readonly ReportRow[], f: ReportFilters) {
  if (reportFilterProblems(f).length) return [];
  return rows.filter((r) => {
    const inDate =
      r.periodStart && r.periodEnd
        ? r.periodStart <= f.end && r.periodEnd >= f.start
        : r.date
          ? r.date >= f.start && r.date <= f.end
          : f.includeUndated;
    return (
      inDate &&
      (!f.cohort || r.cohort === f.cohort) &&
      (!f.service ||
        r.service.toLowerCase().includes(f.service.toLowerCase())) &&
      (
        [
          "areaId",
          "customerId",
          "employeeId",
          "driverId",
          "vehicleId",
          "supplierId",
          "status",
        ] as const
      ).every((k) => !f[k] || r[k] === f[k])
    );
  });
}
export type AdjustmentSource =
  | "Expense"
  | "Supplier invoice"
  | "Cashbook"
  | "Stock count"
  | "Asset incident"
  | "Fuel count";
export const adjustmentSources: AdjustmentSource[] = [
  "Expense",
  "Supplier invoice",
  "Cashbook",
  "Stock count",
  "Asset incident",
  "Fuel count",
];
export interface FinancialAdjustment {
  id: string;
  sourceType: AdjustmentSource;
  sourceId: string;
  kind:
    | "Category mapping"
    | "Amount review"
    | "Allocation review"
    | "Financial loss review";
  category: string;
  proposedPesewas: number | null;
  fingerprint: string;
  evidence: string;
  reason: string;
}
export type ReportingChange =
  | { kind: "adjustment-propose"; record: FinancialAdjustment; note: string }
  | {
      kind: "adjustment-approve" | "adjustment-reject" | "adjustment-reverse";
      adjustmentId: string;
      authority: string;
      evidence: string;
      note: string;
    };
export interface ReportingEvent {
  id: string;
  time: string;
  actor: string;
  change: ReportingChange;
}
export interface ReportingState {
  reportingEvents: readonly ReportingEvent[];
}
export const reportingKeys = ["reportingEvents"] as const;
export function extendReportingState(
  s: Omit<BusinessState, keyof ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState>,
): Omit<BusinessState, keyof import("./support").SupportState | keyof import("./administration").AdministrationState> {
  return { ...s, reportingEvents: [] };
}
export function reportingAdjustments(s: ReportingState) {
  return (s.reportingEvents ?? []).flatMap((e) =>
    e.change.kind === "adjustment-propose" ? [e.change.record] : [],
  );
}
export function adjustmentState(s: ReportingState, id: string) {
  return (
    (s.reportingEvents ?? [])
      .filter((e) => "adjustmentId" in e.change && e.change.adjustmentId === id)
      .at(-1)
      ?.change.kind.replace("adjustment-", "") ?? "pending"
  );
}
export function reportingExpenseCategory(
  s: ReportingState,
  id: string,
  original: string,
) {
  const records = reportingAdjustments(s);
  const accepted = records
    .filter(
      (r) =>
        r.sourceType === "Expense" &&
        r.sourceId === id &&
        adjustmentState(s, r.id) === "approve",
    )
    .at(-1);
  return accepted?.category ?? original;
}
export function adjustmentSource(
  s: BusinessState,
  type: AdjustmentSource,
  id: string,
) {
  let original: unknown = null,
    amount: number | null = null,
    category = "",
    href = "";
  const p = projectPurchasing(s);
  if (type === "Expense") {
    const e = expenseView(s, id);
    if (e) {
      original = {
        ...e,
        events: s.purchasingEvents.filter(
          (x) => "expenseId" in x.change && x.change.expenseId === id,
        ),
        reporting: (s.reportingEvents ?? []).filter((x) => {
          const change = x.change;
          return (
            "adjustmentId" in change &&
            reportingAdjustments(s).some(
              (a) => a.id === change.adjustmentId && a.sourceId === id,
            )
          );
        }),
      };
      amount = e.current;
      category = reportingExpenseCategory(s, id, e.category);
      href = "/expenses/" + id;
    }
  }
  if (type === "Supplier invoice") {
    const i = p.invoices.find((x) => x.id === id);
    if (i) {
      original = { invoice: i, payable: payable(s, id) };
      amount = i.amountPesewas;
      category = "Supplier obligation";
      href = "/suppliers/" + i.supplierId;
    }
  }
  if (type === "Cashbook") {
    const row = moneySources(s).find((x) => x.key === id);
    if (row) {
      original = row;
      amount = row.amountPesewas;
      category = row.type;
      href = row.href;
    }
  }
  if (type === "Stock count") {
    const c = inventoryRecords(s).counts.find((x) => x.id === id);
    if (c) {
      original = { count: c, state: countState(s, id) };
      category = "Physical stock variance; financial treatment unresolved";
      href = "/stock-counts";
    }
  }
  if (type === "Asset incident") {
    const c = inventoryRecords(s).incidents.find((x) => x.id === id);
    if (c) {
      original = {
        incident: c,
        events: s.inventoryEvents.filter(
          (x) => "incidentId" in x.change && x.change.incidentId === id,
        ),
      };
      category = "Property investigation; estimate is not recognised loss";
      href = "/incidents?incident=" + id;
    }
  }
  if (type === "Fuel count") {
    const c = fuelRecords(s).counts.find((x) => x.id === id);
    if (c) {
      original = { count: c, state: fuelCountState(s, id) };
      category = "Fuel variance; consumption and financial loss unresolved";
      href = "/fuel-counts";
    }
  }
  return {
    exists: original !== null,
    amountPesewas: amount,
    category,
    href,
    fingerprint: JSON.stringify([type, id, original, category]),
  };
}
export function reportingPermission(c: ReportingChange): Permission {
  return c.kind === "adjustment-approve" || c.kind === "adjustment-reverse"
    ? "report-approve"
    : "report-adjust";
}
export function reportingSource(c: ReportingChange) {
  return "record" in c ? c.record.id : c.adjustmentId;
}
export function reportingProblems(s: BusinessState, c: ReportingChange) {
  const errors: string[] = [];
  const records = reportingAdjustments(s);
  if (!text(c.note)) errors.push("A review reason is required.");
  if (c.kind === "adjustment-propose") {
    const r = c.record,
      source = adjustmentSource(s, r.sourceType, r.sourceId);
    if (
      !text(r.id) ||
      records.some((x) => x.id.toUpperCase() === r.id.toUpperCase()) ||
      !adjustmentSources.includes(r.sourceType) ||
      ![
        "Category mapping",
        "Amount review",
        "Allocation review",
        "Financial loss review",
      ].includes(r.kind) ||
      !text(r.category) ||
      !text(r.reason) ||
      !text(r.evidence) ||
      !source.exists ||
      r.fingerprint !== source.fingerprint ||
      (r.proposedPesewas !== null &&
        (!integer(r.proposedPesewas) || r.proposedPesewas < 0))
    )
      errors.push(
        "Unique identity, current original source, valid amount/category, reason and supporting evidence are required.",
      );
  } else {
    const r = records.find((x) => x.id === c.adjustmentId),
      state = adjustmentState(s, c.adjustmentId);
    if (!r || !text(c.evidence))
      errors.push(
        "Select an existing proposal and supporting outcome evidence.",
      );
    if (c.kind === "adjustment-reject" && state !== "pending")
      errors.push("Only a pending proposal can be rejected once.");
    if (c.kind === "adjustment-approve") {
      if (
        !r ||
        state !== "pending" ||
        r.fingerprint !==
          adjustmentSource(s, r.sourceType, r.sourceId).fingerprint
      )
        errors.push(
          "Proposal is stale or no longer pending. Reopen its current source; accepted history is retained.",
        );
      if (
        !r ||
        r.sourceType !== "Expense" ||
        r.sourceId !== "EXP-NET-DEMO-01" ||
        r.kind !== "Category mapping" ||
        r.category !== "Software and communication" ||
        r.proposedPesewas !== 18000 ||
        c.authority !== "APP-B12-NET-CATEGORY" ||
        c.evidence !== "B12-NET-CATEGORY-EVIDENCE" ||
        adjustmentSource(s, "Expense", r.sourceId).amountPesewas !== 18000 ||
        (s.reportingEvents ?? []).some(
          (e) =>
            e.change.kind === "adjustment-approve" &&
            e.change.authority === c.authority,
        )
      )
        errors.push(
          "Only the explicit B12 internet180 category-mapping case has mock approval. Other amount/allocation/loss consequences remain review-only under O7.",
        );
    }
    if (
      c.kind === "adjustment-reverse" &&
      (!r ||
        state !== "approve" ||
        c.authority !== "APP-B12-NET-REVERSAL" ||
        c.evidence !== "B12-NET-REVERSAL-EVIDENCE")
    )
      errors.push(
        "Only the accepted B12 mapping has a separately evidenced synthetic reversal; it changes no money.",
      );
  }
  return errors;
}
export function applyReportingChange(
  s: BusinessState,
  change: ReportingChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  return {
    ...s,
    reportingEvents: [...s.reportingEvents, { ...meta, actor, change }],
  };
}
export function validReportingHistory(s: BusinessState) {
  try {
    if (!Array.isArray(s.reportingEvents) || s.reportingEvents.length > 20000)
      return false;
    let previous: BusinessState = { ...s, reportingEvents: [] },
      last = -1;
    const seen = new Set<string>();
    for (const e of s.reportingEvents) {
      const at = s.acceptedIds.indexOf(e.id);
      if (
        !text(e.id) ||
        seen.has(e.id) ||
        at <= last ||
        !text(e.actor) ||
        !text(e.time) ||
        Number.isNaN(Date.parse(e.time)) ||
        !e.change ||
        typeof e.change !== "object" ||
        ![
          "adjustment-propose",
          "adjustment-approve",
          "adjustment-reject",
          "adjustment-reverse",
        ].includes(e.change.kind)
      )
        return false;
      const asOf = {
        ...previous,
        financialEvents: s.financialEvents.filter(
          (p) =>
            !s.acceptedIds.includes(p.id) || s.acceptedIds.indexOf(p.id) < at,
        ),
        purchasingEvents: s.purchasingEvents.filter(
          (p) =>
            p.id === "PUR-SEED-NET" ||
            p.id === "PUR-B09-SPEND-120" ||
            s.acceptedIds.indexOf(p.id) < at,
        ),
        treasuryEvents: s.treasuryEvents.filter(
          (p) =>
            p.id === "TREASURY-SEED-CORRECTION" ||
            s.acceptedIds.indexOf(p.id) < at,
        ),
        fuelEvents: s.fuelEvents.filter(
          (p) => s.acceptedIds.indexOf(p.id) < at,
        ),
        inventoryEvents: s.inventoryEvents.filter(
          (p) => s.acceptedIds.indexOf(p.id) < at,
        ),
      };
      if (
        reportingProblems(asOf, e.change).length ||
        !s.activity.some(
          (a) => a.id === e.id && a.sourceId === reportingSource(e.change),
        )
      )
        return false;
      previous = applyReportingChange(previous, e.change, e, e.actor);
      seen.add(e.id);
      last = at;
    }
    return !s.activity.some(
      (a) =>
        a.event.startsWith("Synthetic reporting action accepted:") &&
        !seen.has(a.id),
    );
  } catch {
    return false;
  }
}

export function reportRows(
  s: BusinessState,
  kind: ReportKind,
  actor: Actor,
): ReportRow[] {
  if (!canReadReport(actor, kind)) return [];
  const rows: ReportRow[] = [],
    p = projectPurchasing(s),
    t = treasuryRecords(s);
  const add = (
    r: Partial<ReportRow> &
      Pick<
        ReportRow,
        "key" | "sourceId" | "cohort" | "category" | "status" | "href"
      >,
  ) =>
    rows.push({
      kind,
      date: null,
      dateBasis: "Date not loaded; current source snapshot",
      periodStart: null,
      periodEnd: null,
      amountPesewas: null,
      amountState: "Missing required data",
      quantity: null,
      unit: "",
      customerId: "",
      employeeId: "",
      driverId: "",
      vehicleId: "",
      supplierId: "",
      areaId: "",
      routeId: "",
      service: "",
      evidence: "Not loaded",
      detail: "",
      ...r,
    });
  if (kind === "Customer receipts")
    for (const raw of s.financialPayments) {
      const v = paymentView(s, raw.id)!;
      const verified = s.financialEvents.find(
        (e) =>
          e.sourceId === v.id &&
          ["Imported verification", "Payment verified"].includes(e.kind),
      );
      const booking = s.bookings.find((b) => b.id === v.bookingId);
      const period = s.periods.find((p) => p.id === v.periodId);
      add({
        key: "PAY:" + v.id,
        sourceId: v.id,
        cohort: v.scope,
        category:
          period || v.subscriptionId
            ? "Subscription cash receipt"
            : "Customer cash receipt",
        status: v.state,
        date: dateOf(verified?.time ?? v.time),
        dateBasis: verified
          ? "Accepted verification source time"
          : "Payment initiation time; not confirmed receipt",
        amountPesewas: v.verified ? v.snapshot.amountPesewas : null,
        amountState: v.verified
          ? v.snapshot.amountPesewas === null
            ? "Missing accepted amount"
            : "Confirmed"
          : "Pending / unconfirmed",
        customerId: v.customerId,
        areaId:
          booking?.areaId ??
          s.customers.find((c) => c.id === v.customerId)?.areaId ??
          "",
        service:
          period?.terms.planName ??
          v.snapshot.charges.map((c) => c.label).join(" / "),
        href: "/payments/" + v.id,
        evidence: verified?.id ?? "No accepted verification",
        detail: `${v.commercialId}; booking ${v.bookingId ?? "none"}; period ${v.periodId ?? "none"}. Recognition unresolved under O1/O7. ${v.snapshot.pricingReference}`,
      });
    }
  if (kind === "Refunds")
    for (const r of s.refundRequests) {
      const events = s.financialEvents.filter(
          (e) => e.sourceId === r.id && e.kind.startsWith("Refund "),
        ),
        last = events.at(-1),
        confirmed = events.find((e) => e.kind === "Refund confirmed"),
        pay = s.financialPayments.find((p) => p.id === r.paymentId);
      add({
        key: "REFUND:" + r.id,
        sourceId: r.id,
        cohort: pay?.scope ?? "Unresolved payment cohort",
        category: "Customer refund",
        status: confirmed ? "Confirmed" : (last?.kind ?? "Requested"),
        date: dateOf(confirmed?.time ?? last?.time),
        dateBasis: confirmed
          ? "Accepted refund confirmation"
          : "Request/outcome time; no confirmed money",
        amountPesewas: confirmed?.amountPesewas ?? null,
        amountState: confirmed ? "Confirmed" : "Pending / not returned",
        customerId: r.customerId,
        areaId:
          s.bookings.find((b) => b.id === pay?.bookingId)?.areaId ??
          s.customers.find((c) => c.id === r.customerId)?.areaId ??
          "",
        href: "/refunds/" + r.id,
        evidence: confirmed?.evidenceId ?? "No accepted refund confirmation",
        service: r.serviceLine,
        detail: `Payment ${r.paymentId}; requested ${r.requestedPesewas} pesewas; accepted confirmation is separate.`,
      });
    }
  if (kind === "Settlements")
    for (const r of s.settlements) {
      const v = settlementTotals(s, r.id);
      add({
        key: "SET:" + r.id,
        sourceId: r.id,
        cohort: r.scope,
        category: "Provider settlement transfer",
        status: v.match ? "Matched source" : "Unreconciled",
        date: r.date,
        dateBasis: "Settlement source date",
        amountPesewas: v.net,
        amountState:
          v.net === null ? "Missing fee / net" : "Recorded transfer, not sale",
        href: "/settlements/" + r.id,
        evidence: v.match?.id ?? r.providerRef,
        detail: `Gross ${v.gross} pesewas; fees ${v.fees === null ? "unknown" : v.fees}; net ${v.net === null ? "unknown" : v.net}. ${v.items.map((i) => i.paymentId).join(", ")}. No new revenue.`,
      });
    }
  if (kind === "Operating costs")
    for (const raw of p.expenses) {
      const v = expenseView(s, raw.id)!;
      add({
        key: "EXP:" + v.id,
        sourceId: v.id,
        cohort:
          v.id === "EXP-FLOAT-120"
            ? "B09 supported expenditure source"
            : "B08 purchasing source",
        category: reportingExpenseCategory(s, v.id, v.category),
        status: v.status,
        date: v.sourceDate,
        dateBasis: "Original expense source date; O7 recognition provisional",
        amountPesewas: v.current,
        amountState:
          v.status === "Accepted provisional"
            ? "Provisional source cost"
            : v.status === "Disputed"
              ? "Disputed"
              : "Draft, not incurred",
        employeeId: v.employeeId ?? "",
        vehicleId: v.vehicleId ?? "",
        supplierId: v.supplierId ?? "",
        href: "/expenses/" + v.id,
        evidence: v.evidenceRef,
        detail: `Original ${v.amountPesewas}; current ${v.current}; paid ${v.paid} pesewas. Invoice ${v.invoiceId ?? "none"}; payment is not another cost.`,
      });
    }
  if (kind === "Supplier payables")
    for (const i of p.invoices) {
      const v = payable(s, i.id);
      add({
        key: "INV:" + i.id,
        sourceId: i.id,
        cohort:
          i.orderId === "PO-FUEL-B11-DEMO-01"
            ? "B11 isolated fuel study"
            : "B08 purchasing source",
        category: "Supplier outstanding",
        status: i.disputed
          ? "Disputed"
          : !i.verified
            ? "Unverified"
            : v.outstanding
              ? "Outstanding"
              : "Settled",
        date: i.date,
        dateBasis:
          "Invoice dated in scope; outstanding is current accepted snapshot",
        amountPesewas: v.verified ? v.outstanding : null,
        amountState: v.verified
          ? "Recorded obligation"
          : "Unverified / disputed",
        supplierId: i.supplierId,
        href: "/suppliers/" + i.supplierId,
        evidence: i.evidenceRef,
        detail: `Invoice ${i.amountPesewas}; confirmed payment ${v.paid}; held ${v.held} pesewas; order ${i.orderId ?? "none"}. Receipt, cost and payment stay distinct.`,
      });
    }
  if (kind === "Payroll") {
    for (const l of s.treasuryBase.lines) {
      const v = salaryView(s, l.id)!,
        period = t.periods.find((p) => p.id === l.periodId);
      add({
        key: "SAL:" + l.id,
        sourceId: l.id,
        cohort: "B09 payroll source",
        category: "Salary obligation",
        status: periodState(s, l.periodId),
        periodStart: period?.start ?? null,
        periodEnd: period?.end ?? null,
        dateBasis: "Full overlapping salary period; not prorated daily expense",
        amountPesewas: v.total,
        amountState: "Recorded terms; O7 recognition provisional",
        employeeId: l.employeeId,
        href: "/salary-periods/" + l.periodId,
        evidence: l.source,
        detail: `Original ${v.original}; current ${v.total}; paid ${v.paid}; outstanding ${v.outstanding} pesewas. Salary payment does not add expense.`,
      });
    }
    for (const q of t.payments) {
      const l = s.treasuryBase.lines.find((l) => l.id === q.lineId),
        source = moneySources(s).find((m) => m.sourceId === q.id),
        period = t.periods.find((p) => p.id === l?.periodId),
        state = salaryPaymentState(s, q.id),
        accepted = ["confirm", "confirmed"].includes(state);
      add({
        key: "SALPAY:" + q.id,
        sourceId: q.id,
        cohort: "B09 payroll source",
        category: "Salary payment",
        status: state,
        date: source ? dateOf(source.date) : null,
        dateBasis: q.inOpeningBasis
          ? "Included in opening basis; payment time not loaded"
          : source
            ? "Existing synthetic payment-source date"
            : "Pending or date not loaded",
        amountPesewas: accepted ? q.amountPesewas : null,
        amountState: accepted
          ? "Confirmed settlement of obligation"
          : "Pending",
        employeeId: l?.employeeId ?? "",
        href: "/salary-periods/" + (period?.id ?? ""),
        evidence: q.evidence ?? "Not confirmed",
        detail: `Line ${q.lineId}; ${q.inOpeningBasis ? "historical payment included in account opening; no second cashbook outflow" : "separate payment"}; not another salary expense.`,
      });
    }
  }
  if (kind === "Staff funds")
    for (const f of t.funds) {
      const v = fundView(s, f.id)!;
      add({
        key: "FUND:" + f.id,
        sourceId: f.id,
        cohort: "B09 staff cash custody",
        category: f.type,
        status: v.state,
        amountPesewas: v.outstanding,
        amountState: "Current unsettled custody; not salary or profit",
        employeeId: f.employeeId,
        driverId: f.driverId ?? "",
        href: "/staff-funds?fund=" + f.id,
        evidence: f.purpose,
        detail: `Issued ${v.issued}; recovered ${v.recovered}; supported spending ${v.spent}; returned ${v.returned} pesewas. No automatic wage deduction.`,
      });
    }
  if (kind === "Money movements")
    for (const m of moneySources(s).filter(
      (m) => !m.payroll || actor.permissions.includes("payroll-read"),
    ))
      add({
        key: m.key,
        sourceId: m.sourceId,
        cohort: "Recorded account source cohort",
        category: m.type,
        status: m.state,
        date: dateOf(m.date),
        dateBasis: "Existing source date; not external bank verification",
        amountPesewas: m.amountPesewas * m.sign,
        amountState: m.accountId
          ? "Recorded source movement"
          : "Unallocated account source",
        href: m.href,
        evidence: m.evidence,
        detail: `Account ${m.accountId ?? "unmatched"}; sign ${m.sign}. ${m.type === "Internal transfer" ? "Paired transfer legs; no revenue or expense." : ""} ${m.relatedIds?.join(", ") ?? ""}`,
      });
  if (kind === "Purchases")
    for (const o of p.orders)
      for (const l of o.lines)
        add({
          key: "ORDER:" + o.id + ":" + l.id,
          sourceId: o.id,
          cohort:
            o.id === "PO-FUEL-B11-DEMO-01"
              ? "B11 isolated fuel study"
              : "B08 purchasing source",
          category: l.classification,
          status: "Ordered source, not receipt or expense",
          date: o.date,
          dateBasis: "Purchase order date",
          amountPesewas: l.quantity * l.unitPesewas,
          amountState: "Order value; not expense",
          quantity: l.quantity,
          unit: l.unit,
          supplierId: o.supplierId,
          href: "/purchases/" + o.id,
          evidence: o.reference,
          detail: `Line ${l.id}; ${l.description}. Payment and receipt remain separate.`,
        });
  if (kind === "Stock movements")
    for (const m of inventoryLedger(s))
      add({
        key: "STOCK:" + m.id,
        sourceId: m.id,
        cohort: "B10 physical-unit source",
        category: m.kind,
        status: "Accepted physical movement",
        date: dateOf(m.time),
        dateBasis: "Retained physical movement time",
        quantity: m.quantity,
        unit: m.unit,
        amountState: "Valuation / consumption unconfigured",
        href: "/stock/" + m.itemId,
        evidence: m.source,
        detail: `${m.itemId}; ${m.from ?? "external"} → ${m.to ?? "external"}; ${m.actor}; ${m.note}`,
      });
  if (kind === "Stock counts")
    for (const c of inventoryRecords(s).counts)
      for (const row of c.rows)
        add({
          key: "COUNT:" + c.id + ":" + row.itemId,
          sourceId: c.id,
          cohort: "B10 physical-unit source",
          category: "Stock variance",
          status: countState(s, c.id),
          date: c.date,
          dateBasis: "Physical count date",
          quantity: row.counted - row.recorded,
          unit: row.unit,
          amountState: "Financial loss not recognised",
          href: "/stock-counts",
          evidence: c.reference,
          detail: `${row.itemId}; ${c.locationId}; recorded ${row.recorded}; measured ${row.counted}. Physical correction is separate from accounting.`,
        });
  if (kind === "Assets and incidents") {
    for (const a of companyAssets(s))
      add({
        key: "ASSET:" + a.id,
        sourceId: a.id,
        cohort: "Canonical property source",
        category: a.type,
        status: a.condition,
        amountState: "Valuation/depreciation unresolved",
        quantity: 1,
        unit: "physical asset",
        employeeId: s.employees.some((e) => e.id === a.custodian)
          ? a.custodian
          : "",
        vehicleId: a.type === "Vehicle" ? a.id : "",
        href: a.href,
        evidence: a.source,
        detail: `${a.name}; ${a.location}; custodian ${a.custodian}. Existing identity retained.`,
      });
    for (const i of inventoryRecords(s).incidents)
      add({
        key: "INC:" + i.id,
        sourceId: i.id,
        cohort: "B10 property investigation",
        category: i.type,
        status: "Investigation / financial treatment unresolved",
        date: i.date,
        dateBasis: "Incident source date",
        quantity: i.quantity,
        unit: i.unit,
        amountState: "Estimate is not recognised loss",
        employeeId: i.employeeId ?? "",
        vehicleId: i.target === "Vehicle" ? i.targetId : "",
        href: "/incidents?incident=" + i.id,
        evidence: i.evidence,
        detail: `${i.target} ${i.targetId}; estimate ${i.estimatePesewas ?? "unknown"} pesewas (not posted). ${i.description}`,
      });
  }
  if (kind === "Fuel") {
    for (const m of fuelLedger(s))
      add({
        key: "FUEL:" + m.id,
        sourceId: m.sourceId,
        cohort: "B11 isolated fuel study",
        category: m.kind,
        status: "Accepted physical movement",
        date: dateOf(m.time),
        dateBasis: "Accepted physical fuel action time",
        quantity: (m.kind === "Correction" && m.from ? -1 : 1) * m.millilitres,
        unit: "mL",
        amountState: "Consumption / costing unmeasured",
        employeeId: m.employeeId ?? "",
        driverId: m.driverId ?? "",
        vehicleId: m.vehicleId ?? "",
        href:
          m.kind === "Correction"
            ? "/fuel-counts"
            : m.kind === "Receipt"
              ? "/fuel-purchases"
              : "/fuel-issues?request=" + m.sourceId,
        evidence: m.id,
        detail: `${litres(m.millilitres)}; ${m.from ?? "external"} / ${m.to ?? m.vehicleId ?? "quantity correction"}; test-only compatibility. Consumption not measured.`,
      });
    for (const c of fuelRecords(s).counts)
      add({
        key: "FUELCOUNT:" + c.id,
        sourceId: c.id,
        cohort: "B11 isolated fuel study",
        category: "Fuel physical variance",
        status: fuelCountState(s, c.id),
        date: c.date,
        dateBasis: "Physical fuel measurement date",
        quantity: c.measuredML - c.recordedML,
        unit: "mL",
        amountState: "Financial loss not recognised",
        employeeId: c.employeeId,
        href: "/fuel-counts",
        evidence: c.evidence,
        detail: `Recorded ${litres(c.recordedML)}; measured ${litres(c.measuredML)}; ${c.method}. Actual consumption unknown.`,
      });
  }
  if (kind === "Bin obligations")
    for (const b of s.bins)
      add({
        key: "BIN:" + b.id,
        sourceId: b.id,
        cohort: "Canonical physical custody source",
        category: "Original / temporary return obligation",
        status:
          b.originalReturned &&
          (!b.temporaryId || (b.temporaryRetrieved && b.includedRubbishHandled))
            ? "Completed"
            : "Outstanding",
        date: dateOf(b.due),
        dateBasis: "Recorded obligation due date, not a new sale",
        customerId: b.customerId,
        areaId: b.areaId ?? "",
        driverId: b.assignedDriverId ?? "",
        amountState: "No new paid collection inferred",
        quantity: 1,
        unit: "obligation",
        href: "/returns/" + b.id,
        evidence: b.sourceId,
        detail: `${b.binId}; original returned ${b.originalReturned}; ${b.temporaryId ?? "no temporary"} retrieved ${b.temporaryRetrieved}; included rubbish handled ${b.includedRubbishHandled}.`,
      });
  if (kind === "Collections")
    for (const b of s.bookings) {
      const a = assignmentForBooking(s,b.id);
      add({
        key: "BOOK:" + b.id,
        sourceId: b.id,
        cohort: "Canonical operational source",
        category: b.arrangement,
        status:
          s.progress.find((p) => p.bookingId === b.id)?.state ?? "Not started",
        date: b.date,
        dateBasis: "Accepted collection service date",
        amountPesewas:
          b.arrangement === "Monthly included"
            ? null
            : b.charges.reduce((n, c) => n + c.pesewas, 0),
        amountState:
          b.arrangement === "Monthly included"
            ? "Covered entitlement; no second sale"
            : "Accepted quote; not receipt/earned revenue",
        quantity: 1,
        unit: "collection",
        customerId: b.customerId,
        areaId: b.areaId,
        vehicleId: a?.vehicleId ?? "",
        driverId: a?.driverId ?? "",
        routeId: a?.routeId ?? "",
        service: b.configuration,
        href: "/bookings/" + b.id,
        evidence: b.pricingReference ?? "Accepted snapshot",
        detail: `${b.location.community} / ${b.location.subarea}; subscription ${b.subscriptionId ?? "none"}; entitlement ${b.entitlementId ?? "none"}. Completion/payment/recognition are separate.`,
      });
    }
  return rows;
}
export function reportSummary(rows: readonly ReportRow[]) {
  const totals = new Map<
    string,
    {
      cohort: string;
      category: string;
      status: string;
      knownPesewas: number;
      missing: number;
      rows: number;
    }
  >();
  for (const r of rows) {
    const key = r.cohort + " / " + r.category + " / " + r.status;
    const group = totals.get(key) ?? {
      cohort: r.cohort,
      category: r.category,
      status: r.status,
      knownPesewas: 0,
      missing: 0,
      rows: 0,
    };
    group.rows++;
    if (r.amountPesewas === null) group.missing++;
    else {
      if (
        !integer(r.amountPesewas) ||
        !integer(group.knownPesewas + r.amountPesewas)
      )
        throw new Error("Report arithmetic exceeds safe integer pesewas.");
      group.knownPesewas += r.amountPesewas;
    }
    totals.set(key, group);
  }
  return [...totals.values()];
}
export function reportingOverview(
  s: BusinessState,
  actor: Actor,
  f: ReportFilters,
) {
  const groups = reportKinds.map((kind) => ({
    kind,
    allowed: canReadReport(actor, kind),
    rows: filterReportRows(reportRows(s, kind, actor), f),
  }));
  return {
    groups,
    profitPesewas: null,
    profitState:
      "Not calculated — required costing or recognition policies unresolved",
    money: canReadReport(actor, "Money movements") ? companyMoney(s) : null,
    missing: [
      "O1/O7 revenue recognition",
      "Actual fuel consumption and cost allocation",
      "Inventory consumption valuation",
      "Asset depreciation / loss recognition",
      "Historical account opening dates and period closing basis",
    ],
  };
}
export function incomeDetails(s: BusinessState, id: string) {
  const p = s.financialPayments.find((p) => p.id === id);
  if (!p) return null;
  const v = paymentView(s, id)!,
    period = s.periods.find((r) => r.id === p.periodId),
    subscription = s.subscriptions.find(
      (r) => r.id === (p.subscriptionId ?? period?.subscriptionId),
    ),
    slots = s.entitlements.filter((e) => e.periodId === period?.id);
  const fulfilled = slots.filter((e) =>
    s.entitlementEvents.some((x) => x.entitlementId === e.id),
  ).length;
  return {
    payment: v,
    period,
    subscription,
    slots,
    fulfilled,
    completion: p.bookingId
      ? (s.progress.find((x) => x.bookingId === p.bookingId)?.state ??
        "Not confirmed")
      : "No linked booking",
    earnedPesewas: null,
    unrecognisedPesewas: null,
    recognition:
      "Unresolved under O1/O7; retained cash is not proven earned revenue",
  };
}
export function servicePriceComponents(
  s: BusinessState,
  actor: Actor,
  f: ReportFilters,
) {
  return filterReportRows(reportRows(s, "Customer receipts", actor), f).flatMap(
    (row) => {
      const p = paymentView(s, row.sourceId)!;
      return p.verified
        ? p.snapshot.charges.map((c, i) => ({
            id: p.id + ":" + i,
            cohort: p.scope,
            label: c.label,
            pricedPesewas: c.pesewas,
            earnedPesewas: null,
            paymentId: p.id,
          }))
        : [];
    },
  );
}
export function receiptReportMetrics(
  s: BusinessState,
  actor: Actor,
  f: ReportFilters,
) {
  const payments = filterReportRows(
      reportRows(s, "Customer receipts", actor),
      f,
    ),
    refunds = filterReportRows(reportRows(s, "Refunds", actor), f);
  const cohorts = new Set([...payments, ...refunds].map((r) => r.cohort));
  return [...cohorts].map((cohort) => {
    const p = payments.filter((r) => r.cohort === cohort),
      confirmed = p.filter((r) =>
        ["Confirmed", "Missing accepted amount"].includes(r.amountState),
      ),
      r = refunds.filter(
        (r) => r.cohort === cohort && r.status === "Confirmed",
      ),
      known = sumReportPesewas(confirmed.map((r) => r.amountPesewas ?? 0)),
      returned = sumReportPesewas(r.map((r) => r.amountPesewas ?? 0)),
      missing = confirmed.filter((r) => r.amountPesewas === null).length;
    return {
      cohort,
      knownConfirmed: known,
      confirmedRefunds: returned,
      missingAccepted: missing,
      knownNetRetained: known - returned,
      netRetained: missing ? null : known - returned,
      pendingCount: p.length - confirmed.length,
      earnedPesewas: null,
    };
  });
}
export function salaryReportMetrics(
  s: BusinessState,
  actor: Actor,
  f: ReportFilters,
) {
  if (!canReadReport(actor, "Payroll")) return null;
  const ids = filterReportRows(reportRows(s, "Payroll", actor), f)
      .filter((r) => r.category === "Salary obligation")
      .map((r) => r.sourceId),
    rows = ids.map((id) => salaryView(s, id)!);
  return {
    obligations: sumReportPesewas(rows.map((r) => r.total)),
    paidCurrent: sumReportPesewas(rows.map((r) => r.paid)),
    outstandingCurrent: sumReportPesewas(rows.map((r) => r.outstanding)),
    basis:
      "Current settlements of full salary periods overlapping the filter; not daily expense or period payment flow",
    rows,
  };
}
export function reportAdjustmentTargets(
  s: BusinessState,
  type: AdjustmentSource,
) {
  return type === "Expense"
    ? projectPurchasing(s).expenses.map((x) => x.id)
    : type === "Supplier invoice"
      ? projectPurchasing(s).invoices.map((x) => x.id)
      : type === "Cashbook"
        ? moneySources(s).map((x) => x.key)
        : type === "Stock count"
          ? inventoryRecords(s).counts.map((x) => x.id)
          : type === "Fuel count"
            ? fuelRecords(s).counts.map((x) => x.id)
            : inventoryRecords(s).incidents.map((x) => x.id);
}
// Text cells are untrusted. Numeric cells are generated only from validated integers.
export function safeCsvText(value: string) {
  const protectedText = /^[\s\u0000-\u001f]*[=+\-@]|^[\t\r\n]/.test(value)
    ? "'" + value
    : value;
  return '"' + protectedText.replaceAll('"', '""') + '"';
}
export function reportCsv(
  s: BusinessState,
  kind: ReportKind,
  actor: Actor,
  f: ReportFilters,
) {
  if (
    !canReadReport(actor, kind) ||
    !actor.permissions.includes("report-export")
  )
    throw new Error("This mock session cannot export this report.");
  if (reportFilterProblems(f).length)
    throw new Error("Choose a valid reporting period.");
  const rows = filterReportRows(reportRows(s, kind, actor), f);
  const headers = [
    "report",
    "period_start",
    "period_end",
    "source_id",
    "cohort",
    "source_date",
    "date_basis",
    "source_period_start",
    "source_period_end",
    "category",
    "status",
    "amount_pesewas",
    "amount_state",
    "quantity",
    "quantity_unit",
    "customer_id",
    "employee_id",
    "driver_id",
    "vehicle_id",
    "supplier_id",
    "area_id",
    "route_id",
    "service",
    "source_link",
    "evidence",
    "detail",
  ];
  return (
    "\uFEFF" +
    headers.map(safeCsvText).join(",") +
    "\r\n" +
    rows
      .map((r) =>
        [
          kind,
          f.start,
          f.end,
          r.sourceId,
          r.cohort,
          r.date ?? "",
          r.dateBasis,
          r.periodStart ?? "",
          r.periodEnd ?? "",
          r.category,
          r.status,
          r.amountPesewas,
          r.amountState,
          r.quantity,
          r.unit,
          r.customerId,
          r.employeeId,
          r.driverId,
          r.vehicleId,
          r.supplierId,
          r.areaId,
          r.routeId,
          r.service,
          r.href,
          r.evidence,
          r.detail,
        ]
          .map((v) =>
            typeof v === "number"
              ? Number.isFinite(v)
                ? String(v)
                : ""
              : v === null
                ? ""
                : safeCsvText(v),
          )
          .join(","),
      )
      .join("\r\n") +
    "\r\n"
  );
}
