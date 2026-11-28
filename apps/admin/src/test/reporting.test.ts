import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { legacySnapshot } from "./legacy";
import { reportActor, reportingFixture } from "./reportingFixtures";
import { createWorkspaceStore } from "../data/store";
import { validBusiness, encodeDemo, decodeDemo } from "../data/persistence";
import {
  reportKinds,
  reportRows,
  filterReportRows,
  reportSummary,
  reportingOverview,
  receiptReportMetrics,
  salaryReportMetrics,
  defaultReportFilters,
  reportingRange,
  reportFilterProblems,
  reportingAdjustments,
  adjustmentSource,
  adjustmentState,
  reportingExpenseCategory,
  reportingProblems,
  incomeDetails,
  servicePriceComponents,
  reportCsv,
  safeCsvText,
  sumReportPesewas,
  settlementTotals,
  financialSnapshot,
  companyMoney,
  expenseView,
  payable,
  salaryView,
  fuelBalance,
  fuelLedger,
  reduceBusiness,
  type FinancialAdjustment,
  type ReportingChange,
  type BusinessState,
  type Actor,
  type Command,
} from "@dumpiit/domain";
const filters = defaultReportFilters();
let serial = 0;
const cmd = (
  s: BusinessState,
  c: ReportingChange,
): Extract<Command, { type: "reporting" }> => ({
  type: "reporting",
  id: "REPORT-TEST-" + ++serial,
  expectedRevision: s.revision,
  time: "2027-02-19T11:00:00Z",
  reviewed: true,
  change: c,
});
function accept(s: BusinessState, c: ReportingChange) {
  const out = reduceBusiness(s, cmd(s, c), reportActor);
  expect(out.result.ok, out.result.message).toBe(true);
  expect(validBusiness(out.state), "Valid history after " + c.kind).toBe(true);
  expect(decodeDemo(encodeDemo(out.state))).toEqual(out.state);
  return out.state;
}
function proposal(
  s: BusinessState,
  id = "ADJ-NET",
  extra: Partial<FinancialAdjustment> = {},
): FinancialAdjustment {
  return {
    id,
    sourceType: "Expense",
    sourceId: "EXP-NET-DEMO-01",
    kind: "Category mapping",
    category: "Software and communication",
    proposedPesewas: 18000,
    fingerprint: adjustmentSource(s, "Expense", "EXP-NET-DEMO-01").fingerprint,
    evidence: "INTERNET-CLASSIFICATION-SOURCE",
    reason:
      "B12 specific report mapping; retain200 less20 correction and180 payment",
    ...extra,
  };
}
function pending(s = seedBusiness(), id = "ADJ-NET") {
  return accept(s, {
    kind: "adjustment-propose",
    record: proposal(s, id),
    note: "Prepare bounded source mapping",
  });
}
const approve = (id = "ADJ-NET"): ReportingChange => ({
  kind: "adjustment-approve",
  adjustmentId: id,
  authority: "APP-B12-NET-CATEGORY",
  evidence: "B12-NET-CATEGORY-EVIDENCE",
  note: "Explicit B12 category-only case",
});
const rows = (
  s: BusinessState,
  kind: (typeof reportKinds)[number],
  f = filters,
  actor = reportActor,
) => filterReportRows(reportRows(s, kind, actor), f);
describe("A60–A64 source-based reporting", () => {
  it("starts with no reporting ledger copy or imported adjustment and retains baseline business", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(s.reportingEvents).toEqual([]);
    for (const kind of reportKinds)
      expect(
        reportRows(s, kind, reportActor).every(
          (r) =>
            r.sourceId && r.cohort && r.href && r.dateBasis && r.amountState,
        ),
      ).toBe(true);
  });
  it("keeps operational receipts82 and B07 cash100 in separate labelled cohorts", () => {
    const s = seedBusiness(),
      metrics = receiptReportMetrics(s, reportActor, filters);
    expect(
      metrics.find((r) => r.cohort === "Operational source")?.knownConfirmed,
    ).toBe(financialSnapshot(s, "Operational source").gross);
    expect(
      metrics.find((r) => r.cohort === "Operational source")?.knownConfirmed,
    ).toBe(8200);
    expect(
      metrics.find((r) => r.cohort === "B07 financial study")?.knownConfirmed,
    ).toBe(10000);
    expect(metrics.every((r) => r.earnedPesewas === null)).toBe(true);
  });
  it("keeps142gross/3fee/139transfer separate from receipt revenue and reconciliation gaps", () => {
    const s = seedBusiness(),
      v = settlementTotals(s, "SET-DEMO-01");
    expect(v).toMatchObject({ gross: 14200, fees: 300, net: 13900 });
    expect(
      rows(s, "Settlements").find((r) => r.sourceId === "SET-DEMO-01"),
    ).toMatchObject({
      amountPesewas: 13900,
      category: "Provider settlement transfer",
    });
    expect(
      rows(s, "Customer receipts").some((r) => r.sourceId.startsWith("SET-")),
    ).toBe(false);
    expect(
      rows(s, "Settlements").find((r) => r.sourceId === "SET-DEMO-02")?.status,
    ).toBe("Unreconciled");
  });
  it("separates refund confirmation date from receipt dates and keeps unconfirmed requests out of returned cash", () => {
    const s = reportingFixture();
    const metric = receiptReportMetrics(s, reportActor, filters).find(
      (r) => r.cohort === "Operational source",
    )!;
    expect(metric.confirmedRefunds).toBe(700);
    expect(metric.knownNetRetained).toBe(7500);
    const refundRows = reportRows(s, "Refunds", reportActor);
    expect(refundRows.find((r) => r.sourceId === "RF-DEMO-01")?.areaId).toBe(
      "SUB-BA01",
    );
    expect(
      filterReportRows(refundRows, { ...filters, areaId: "SUB-BA01" }).some(
        (r) => r.sourceId === "RF-DEMO-01",
      ),
    ).toBe(true);
    expect(
      filterReportRows(refundRows, { ...filters, areaId: "UNKNOWN-AREA" }),
    ).toEqual([]);
    const only15 = { ...filters, start: "2027-02-15", end: "2027-02-15" };
    expect(
      receiptReportMetrics(s, reportActor, only15).find(
        (r) => r.cohort === "Operational source",
      )?.confirmedRefunds,
    ).toBe(0);
    expect(
      rows(s, "Refunds").find((r) => r.sourceId === "RF-DEMO-02")
        ?.amountPesewas,
    ).toBeNull();
  });
  it("retains unknown subscription amounts/dates and four slots without recognising prepaid revenue", () => {
    const s = seedBusiness(),
      raw = reportRows(s, "Customer receipts", reportActor).find(
        (r) => r.sourceId === "PAY-SUB-AMA01",
      )!;
    expect(raw.amountPesewas).toBeNull();
    expect(raw.date).toBeNull();
    expect(
      rows(s, "Customer receipts").some((r) => r.sourceId === raw.sourceId),
    ).toBe(false);
    expect(
      rows(s, "Customer receipts", { ...filters, includeUndated: true }).some(
        (r) => r.sourceId === raw.sourceId,
      ),
    ).toBe(true);
    const v = incomeDetails(s, raw.sourceId)!;
    expect(v.slots).toHaveLength(4);
    expect(v.fulfilled).toBe(2);
    expect(v.earnedPesewas).toBeNull();
    expect(v.unrecognisedPesewas).toBeNull();
    expect(v.payment.snapshot.amountPesewas).toBeNull();
  });
  it("uses current2850 salary terms and1700 payments/1150 outstanding once, without double salary expense", () => {
    const s = reportingFixture(),
      m = salaryReportMetrics(s, reportActor, filters)!;
    expect(m).toMatchObject({
      obligations: 285000,
      paidCurrent: 170000,
      outstandingCurrent: 115000,
    });
    expect(
      rows(s, "Payroll")
        .filter((r) => r.category === "Salary obligation")
        .reduce((n, r) => n + r.amountPesewas!, 0),
    ).toBe(285000);
    expect(salaryView(s, "SAL-YAW-FEB")).toMatchObject({
      total: 165000,
      paid: 50000,
      outstanding: 115000,
    });
    expect(
      rows(s, "Operating costs").some((r) => r.sourceId.startsWith("SALPAY")),
    ).toBe(false);
  });
  it("keeps purchase, receipt, payable, payment and partial source costs distinct", () => {
    const s = reportingFixture();
    expect(payable(s, "INV-TCW-DEMO-01")).toMatchObject({
      amount: 720000,
      paid: 200000,
      outstanding: 520000,
    });
    expect(payable(s, "INV-FUEL-B11-DEMO-01")).toMatchObject({
      amount: 90000,
      paid: 30000,
      outstanding: 60000,
    });
    const costs = rows(s, "Operating costs");
    expect(
      costs.find((r) => r.sourceId === "EXP-NET-DEMO-01")?.amountPesewas,
    ).toBe(18000);
    expect(
      costs.find((r) => r.sourceId === "EXP-REPAIR-DEMO-01")?.amountPesewas,
    ).toBe(45000);
    expect(
      costs.some(
        (r) =>
          r.sourceId.startsWith("SPAY") ||
          r.sourceId.startsWith("GR-") ||
          r.sourceId.startsWith("PO-"),
      ),
    ).toBe(false);
  });
  it("reports60/12/8/40 and minus2 fuel variance without consumed litres or a financial loss", () => {
    const s = reportingFixture(),
      fuel = rows(s, "Fuel");
    expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(40000);
    expect(
      fuel.filter((r) => r.category === "Issue").map((r) => r.quantity),
    ).toEqual([12000, 8000]);
    expect(
      fuel.find((r) => r.category === "Fuel physical variance"),
    ).toMatchObject({ quantity: -2000, unit: "mL", amountPesewas: null });
    expect(fuel.every((r) => r.amountPesewas === null)).toBe(true);
    expect(fuelLedger(s).filter((r) => r.kind === "Correction")).toHaveLength(
      0,
    );
  });
  it("does not value stock issues, property estimates, depreciation or bin return work as money", () => {
    const s = reportingFixture();
    for (const kind of [
      "Stock movements",
      "Stock counts",
      "Assets and incidents",
      "Bin obligations",
    ] as const)
      expect(
        reportRows(s, kind, reportActor).every((r) => r.amountPesewas === null),
      ).toBe(true);
    const incident = reportRows(s, "Assets and incidents", reportActor).find(
      (r) => r.sourceId === "INC-TOOL-DEMO-01",
    )!;
    expect(incident.detail).toContain("8000");
    expect(incident.amountPesewas).toBeNull();
  });
  it("preserves transfers as paired signed cash movements with no new receipts or operating expense", () => {
    const s = reportingFixture(),
      cash = rows(s, "Money movements").filter(
        (r) => r.sourceId === "TRF-MOMO-BANK-500",
      );
    expect(cash).toHaveLength(2);
    expect(sumReportPesewas(cash.map((r) => r.amountPesewas!))).toBe(0);
    expect(cash.every((r) => r.category === "Internal transfer")).toBe(true);
    expect(
      rows(s, "Customer receipts").some(
        (r) => r.sourceId === "TRF-MOMO-BANK-500",
      ),
    ).toBe(false);
    expect(
      rows(s, "Operating costs").some(
        (r) => r.sourceId === "TRF-MOMO-BANK-500",
      ),
    ).toBe(false);
  });
  it("provides pure period presets, leap dates and invalid/custom range feedback", () => {
    expect(reportingRange("today", "2027-02-19", "2026-11-27")).toEqual({
      start: "2026-11-27",
      end: "2026-11-27",
    });
    expect(reportingRange("week", "2027-02-19", "2026-11-27")).toEqual({
      start: "2026-11-23",
      end: "2026-11-29",
    });
    expect(reportingRange("month", "2027-02-19", "2024-02-29")).toEqual({
      start: "2024-02-01",
      end: "2024-02-29",
    });
    expect(reportingRange("year", "2027-02-19", "2026-11-27")).toEqual({
      start: "2026-01-01",
      end: "2026-12-31",
    });
    expect(reportingRange("fixture", "2027-02-19", "2026-11-27")).toEqual({
      start: "2027-02-19",
      end: "2027-02-19",
    });
    expect(reportFilterProblems({ ...filters, end: "2026-01-01" })).not.toEqual(
      [],
    );
    expect(
      rows(seedBusiness(), "Customer receipts", {
        ...filters,
        start: "2026-11-27",
        end: "2026-11-27",
      }),
    ).toEqual([]);
  });
  it("uses source dates and applicable identity/cohort/status filters without mutating records", () => {
    const s = reportingFixture(),
      before = encodeDemo(s);
    const selected = rows(s, "Fuel", {
      ...filters,
      vehicleId: "FUEL-TEST-B",
      employeeId: "EMP-008",
      driverId: "DRV-008",
    });
    expect(selected).toHaveLength(1);
    expect(selected[0]).toMatchObject({
      quantity: 8000,
      sourceId: "REPORT-FI-8",
    });
    expect(
      rows(s, "Supplier payables", { ...filters, supplierId: "SUP-DEMO-04" }),
    ).toHaveLength(1);
    expect(encodeDemo(s)).toBe(before);
  });
  it("withholds complete profit and precise area/vehicle allocation while exposing accepted immutable price components", () => {
    const s = reportingFixture();
    for (const f of [
      filters,
      { ...filters, vehicleId: "FUEL-TEST-A" },
      { ...filters, start: "2026-11-27", end: "2026-11-27" },
    ])
      expect(reportingOverview(s, reportActor, f).profitPesewas).toBeNull();
    const components = servicePriceComponents(s, reportActor, filters).filter(
      (r) => r.paymentId === "PAY-B01-03",
    );
    expect(components.map((c) => c.pricedPesewas)).toEqual([2000, 1500, 700]);
    expect(components.every((c) => c.earnedPesewas === null)).toBe(true);
  });
  it("creates pending and rejected adjustments without affecting cost, cash or canonical records", () => {
    const old = seedBusiness(),
      money = companyMoney(old);
    let s = pending(old);
    expect(expenseView(s, "EXP-NET-DEMO-01")?.current).toBe(18000);
    expect(
      reportingExpenseCategory(
        s,
        "EXP-NET-DEMO-01",
        "Communication and software",
      ),
    ).toBe("Communication and software");
    s = accept(s, {
      kind: "adjustment-reject",
      adjustmentId: "ADJ-NET",
      authority: "",
      evidence: "REVIEW-REJECTED",
      note: "Evidence insufficient",
    });
    expect(adjustmentState(s, "ADJ-NET")).toBe("reject");
    expect(companyMoney(s)).toEqual(money);
    expect(s.purchasingEvents).toEqual(old.purchasingEvents);
  });
  it("accepts one category mapping with original200/current180 and one history effect, never money or wages", () => {
    const old = reportingFixture(),
      before = companyMoney(old);
    let s = accept(pending(old), approve());
    expect(
      reportingExpenseCategory(
        s,
        "EXP-NET-DEMO-01",
        "Communication and software",
      ),
    ).toBe("Software and communication");
    expect(
      rows(s, "Operating costs").find((r) => r.sourceId === "EXP-NET-DEMO-01"),
    ).toMatchObject({
      category: "Software and communication",
      amountPesewas: 18000,
    });
    expect(expenseView(s, "EXP-NET-DEMO-01")).toMatchObject({
      amountPesewas: 20000,
      current: 18000,
      paid: 18000,
      category: "Communication and software",
    });
    expect(companyMoney(s)).toEqual(before);
    for (const key of [
      "purchasingEvents",
      "treasuryEvents",
      "financialEvents",
      "fuelEvents",
      "inventoryEvents",
      "binMovements",
      "bookings",
      "entitlementEvents",
    ] as const)
      expect(s[key]).toEqual(old[key]);
    const duplicate = reduceBusiness(s, cmd(s, approve()), reportActor);
    expect(duplicate.result.ok).toBe(false);
    expect(duplicate.state).toBe(s);
    s = accept(s, {
      kind: "adjustment-reverse",
      adjustmentId: "ADJ-NET",
      authority: "APP-B12-NET-REVERSAL",
      evidence: "B12-NET-REVERSAL-EVIDENCE",
      note: "Retain mapping history; restore original reporting category",
    });
    expect(
      reportingExpenseCategory(
        s,
        "EXP-NET-DEMO-01",
        "Communication and software",
      ),
    ).toBe("Communication and software");
    expect(s.reportingEvents).toHaveLength(3);
  });
  it("blocks stale proposals and shared review revisions without overwriting later source changes", () => {
    let s = pending();
    s = accept(s, {
      kind: "adjustment-propose",
      record: proposal(s, "ADJ-SECOND"),
      note: "Second pending source proposal",
    });
    const old = cmd(s, approve("ADJ-SECOND"));
    s = accept(s, approve());
    expect(reportingProblems(s, approve("ADJ-SECOND")).join(" ")).toContain(
      "stale",
    );
    expect(reduceBusiness(s, old, reportActor).result.ok).toBe(false);
    expect(reportingExpenseCategory(s, "EXP-NET-DEMO-01", "Original")).toBe(
      "Software and communication",
    );
  });
  it("keeps amount/allocation/invoice and physical loss adjustments review-only without invented authority", () => {
    let s = seedBusiness();
    for (const [id, extra] of [
      ["AMOUNT", { kind: "Amount review", proposedPesewas: 1 }],
      [
        "INVOICE",
        {
          sourceType: "Supplier invoice",
          sourceId: "INV-TCW-DEMO-01",
          fingerprint: adjustmentSource(
            s,
            "Supplier invoice",
            "INV-TCW-DEMO-01",
          ).fingerprint,
        },
      ],
      [
        "LOSS",
        {
          sourceType: "Asset incident",
          sourceId: "INC-TOOL-DEMO-01",
          kind: "Financial loss review",
          proposedPesewas: null,
          fingerprint: adjustmentSource(s, "Asset incident", "INC-TOOL-DEMO-01")
            .fingerprint,
        },
      ],
    ] as [string, Partial<FinancialAdjustment>][]) {
      s = accept(s, {
        kind: "adjustment-propose",
        record: proposal(s, id, extra),
        note: "Review only with unresolved O7 treatment",
      });
      expect(
        reduceBusiness(s, cmd(s, approve(id)), reportActor).result.ok,
      ).toBe(false);
    }
  });
  it("requires active reporting and finance read plus separate adjustment authority", () => {
    const s = pending(),
      c = cmd(s, approve());
    for (const permissions of [
      ["report-read", "finance-read"],
      ["report-approve", "report-read"],
      ["report-adjust", "finance-read"],
    ])
      expect(
        reduceBusiness(s, c, {
          ...reportActor,
          permissions: permissions as Actor["permissions"],
        }).result.ok,
      ).toBe(false);
    expect(
      reduceBusiness(s, c, { ...reportActor, active: false }).result.ok,
    ).toBe(false);
    expect(
      reduceBusiness(s, { ...c, reviewed: false }, reportActor).result.ok,
    ).toBe(false);
  });
  it("enforces report read/export restrictions before aggregation and CSV, including salary and fuel evidence", () => {
    const s = reportingFixture(),
      actor: Actor = {
        id: "readonly@example.test",
        active: true,
        permissions: [
          "read",
          "report-read",
          "report-export",
          "finance-read",
          "money-read",
          "inventory-read",
        ],
      };
    for (const kind of ["Payroll", "Staff funds", "Fuel"] as const) {
      expect(reportRows(s, kind, actor)).toEqual([]);
      expect(() => reportCsv(s, kind, actor, filters)).toThrow();
    }
    const cash = reportCsv(s, "Money movements", actor, filters);
    expect(cash).not.toContain("SAL-YAW");
    expect(cash).not.toContain("Advance issue");
    expect(salaryReportMetrics(s, actor, filters)).toBeNull();
    expect(() =>
      reportCsv(
        s,
        "Customer receipts",
        { ...actor, permissions: ["report-read", "finance-read"] },
        filters,
      ),
    ).toThrow();
  });
  it("exports the actual filtered records with source IDs, units, dates and safe quoted text", () => {
    const s = reportingFixture(),
      f = { ...filters, vehicleId: "FUEL-TEST-B" };
    const csv = reportCsv(s, "Fuel", reportActor, f);
    expect(csv).toContain("REPORT-FI-8");
    expect(csv).not.toContain("REPORT-FI-12");
    expect(csv).toContain(',8000,"mL",');
    expect(csv).toContain('"period_start"');
    for (const value of ["=SUM(A1)", " +1", "-formula", "@cmd", "\t=1", "\n=2"])
      expect(safeCsvText(value).startsWith('"\u0027')).toBe(true);
    expect(safeCsvText('say "hi",\nnext')).toBe('"say ""hi"",\nnext"');
    expect(safeCsvText("normal")).toBe('"normal"');
  });
  it("keeps unknown amounts blank with their state in CSV and refuses unsafe integer sums", () => {
    const csv = reportCsv(seedBusiness(), "Customer receipts", reportActor, {
      ...filters,
      includeUndated: true,
    });
    const monthly = csv
      .split("\r\n")
      .find((line) => line.includes('"PAY-SUB-AMA01"'))!;
    expect(monthly).toContain(',,"Missing accepted amount"');
    expect(() => sumReportPesewas([Number.MAX_SAFE_INTEGER, 1])).toThrow();
    expect(() => sumReportPesewas([1.1])).toThrow();
    expect(
      reportSummary(rows(seedBusiness(), "Customer receipts")).some(
        (g) => g.cohort === "B07 financial study",
      ),
    ).toBe(true);
  });
  it("migrates schema10 without hydration writes, preserves all sources, saves11 and resets coherently", () => {
    const source = reportingFixture(),
      old = legacySnapshot(source, 10);
    let raw = JSON.stringify({
        version: 10,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      writes = 0;
    const original = raw;
    const store = createWorkspaceStore({
      getItem: () => raw,
      setItem: (_k, v) => {
        raw = v;
        writes++;
      },
    });
    expect(writes).toBe(0);
    expect(raw).toBe(original);
    const upgraded = store.getSnapshot().business;
    for (const key of Object.keys(old))
      expect(upgraded[key as keyof BusinessState]).toEqual(
        old[key as keyof BusinessState],
      );
    expect(upgraded.reportingEvents).toEqual([]);
    expect(
      store.execute(
        cmd(upgraded, {
          kind: "adjustment-propose",
          record: proposal(upgraded),
          note: "Persist reviewed pending proposal",
        }),
      ).ok,
    ).toBe(true);
    const s = store.getSnapshot().business;
    expect(store.execute(cmd(s, approve())).ok).toBe(true);
    expect(JSON.parse(raw).version).toBe(14);
    expect(decodeDemo(raw)).toEqual(store.getSnapshot().business);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
  });
  it("failed storage approval publishes no partial effect and retries the reviewed event once", () => {
    let raw = encodeDemo(pending()),
      fail = true;
    const port = {
      getItem: () => raw,
      setItem: (_k: string, v: string) => {
        if (fail) throw new Error("Blocked local storage");
        raw = v;
      },
    };
    const store = createWorkspaceStore(port),
      old = store.getSnapshot().business,
      c = cmd(old, approve());
    expect(store.execute(c).ok).toBe(false);
    expect(store.getSnapshot().business).toEqual(old);
    fail = false;
    const reloaded = createWorkspaceStore(port);
    expect(reloaded.execute(c).ok).toBe(true);
    expect(reportingAdjustments(reloaded.getSnapshot().business)).toHaveLength(
      1,
    );
  });
  it("validates erased/duplicate/reordered/corrupt adjustments and unexpected legacy keys without replacing raw data", () => {
    const s = accept(pending(), approve());
    for (const alter of [
      (x: BusinessState) => {
        x.reportingEvents = [];
      },
      (x: BusinessState) => {
        x.reportingEvents = [...x.reportingEvents, x.reportingEvents[0]];
      },
      (x: BusinessState) => {
        x.reportingEvents = [...x.reportingEvents].reverse();
      },
      (x: BusinessState) => {
        const first = x.reportingEvents[0];
        if (first.change.kind === "adjustment-propose")
          first.change.record.fingerprint = "CORRUPT";
      },
    ]) {
      const copy = structuredClone(s);
      alter(copy);
      expect(validBusiness(copy)).toBe(false);
    }
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 10,
          dataset: "dumpiit-synthetic-demo",
          business: seedBusiness(),
        }),
      ),
    ).toThrow();
  });
});

