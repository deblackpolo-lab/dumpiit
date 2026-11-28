import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { legacySnapshot } from "./legacy";
import { encodeDemo, decodeDemo, validBusiness } from "../data/persistence";
import { createWorkspaceStore } from "../data/store";
import {
  reduceBusiness,
  salaryView,
  salaryPaymentState,
  periodState,
  fundView,
  floatAttemptState,
  transferState,
  moneySources,
  accountView,
  companyMoney,
  payable,
  purchasingSummary,
  projectPurchasing,
  expenseView,
  type BusinessState,
  type TreasuryChange,
  type Command,
  type Actor,
  type SalaryPeriod,
} from "@dumpiit/domain";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    "read",
    "finance-read",
    "money-read",
    "money-write",
    "payroll-read",
    "payroll-write",
    "payroll-pay",
  ],
};
let serial = 0;
const cmd = (
  s: BusinessState,
  change: TreasuryChange,
): Extract<Command, { type: "treasury" }> => ({
  type: "treasury",
  change,
  id: "TREASURYTEST-" + ++serial,
  expectedRevision: s.revision,
  time: "2027-02-17T10:40:00Z",
  reviewed: true,
});
function accept(s: BusinessState, c: TreasuryChange) {
  const r = reduceBusiness(s, cmd(s, c), actor);
  expect(r.result.ok, r.result.message).toBe(true);
  expect(validBusiness(r.state)).toBe(true);
  return r.state;
}
function blocked(s: BusinessState, c: TreasuryChange) {
  const r = reduceBusiness(s, cmd(s, c), actor);
  expect(r.result.ok).toBe(false);
  expect(r.state).toBe(s);
  return r;
}
const draft: SalaryPeriod = {
  id: "SAL-NEW",
  reference: "April draft",
  start: "2027-04-01",
  end: "2027-04-30",
  employeeIds: ["EMP-007"],
  initial: "Draft",
};
function approve(s = seedBusiness()) {
  return accept(s, {
    kind: "period-approve",
    periodId: "SAL-FEB-DEMO-01",
    note: "APR-SAL-FEB-01 exact source review",
  });
}
function issue(s: BusinessState, id = "ADV-EMP007-DEMO-01") {
  s = accept(s, {
    kind: "fund-approve",
    fundId: id,
    note: "Specific test approval",
  });
  s = accept(s, {
    kind: "fund-process",
    fundId: id,
    note: "Simulated process",
  });
  return accept(s, {
    kind: "fund-issue",
    fundId: id,
    evidence: id.startsWith("ADV") ? "ISSUE-ADV-300" : "ISSUE-FLOAT-200",
    note: "Separate actual mock handover proof",
  });
}
const untouched = [
  "financialPayments",
  "financialEvents",
  "refundRequests",
  "settlements",
  "settlementItems",
  "payments",
  "bookings",
  "assignments",
  "binMovements",
  "physicalBins",
  "entitlements",
  "entitlementEvents",
  "payReferences",
  "pricingVersions",
  "maintenance",
] as const;
describe("A46–A49 payroll, accountable funds and company money", () => {
  it("keeps an unconfigured account opening and aggregate unknown, blocks money out and duplicate account identities", () => {
    const old = seedBusiness(),
      record = {
        id: "ACCOUNT-NEW",
        name: "New cash source study",
        type: "Cash" as const,
        currency: "GHS" as const,
        openingPesewas: null,
        basis: "Opening source unconfigured",
      },
      s = accept(old, {
        kind: "account-draft",
        record,
        note: "Record account identity without inventing opening money",
      });
    expect(accountView(s, record.id)).toMatchObject({
      openingPesewas: null,
      closing: null,
    });
    expect(companyMoney(s).accounts).toHaveLength(4);
    expect(companyMoney(s).total).toBeNull();
    blocked(s, {
      kind: "transfer-create",
      record: {
        id: "TRF-UNKNOWN",
        reference: "UNKNOWN-OPENING",
        from: record.id,
        to: "BANK-DEMO-A",
        amountPesewas: 1,
        currency: "GHS",
      },
      note: "No configured opening",
    });
    blocked(s, {
      kind: "account-draft",
      record: { ...record, id: "OTHER" },
      note: "Duplicate account name",
    });
    expect(decodeDemo(encodeDemo(s))).toEqual(s);
  });
  it("retains conflicting legacy cost identity for recovery rather than replacing it with a B09 fixture", () => {
    const old = legacySnapshot(seedBusiness(), 7),
      source = seedBusiness().purchasingEvents.find(
        (e) => e.id === "PUR-B09-SPEND-120",
      )!;
    const conflicting = structuredClone(source);
    if (conflicting.change.kind === "expense-create") {
      conflicting.change.record = {
        ...conflicting.change.record,
        status: "Draft",
        amountPesewas: 11000,
      };
    }
    old.purchasingEvents = [...old.purchasingEvents, conflicting];
    old.acceptedIds = [...old.acceptedIds, conflicting.id];
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 7,
          dataset: "dumpiit-synthetic-demo",
          business: old,
        }),
      ),
    ).toThrow("conflicts");
  });
  it("retains original1700 correction once, configured1500+100+50 and Abena1200, without role wages", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(salaryView(s, "SAL-YAW-FEB")).toMatchObject({
      original: 170000,
      basePesewas: 150000,
      total: 165000,
      paid: 0,
      outstanding: 165000,
    });
    expect(
      salaryView(s, "SAL-YAW-FEB")!.components.map((a) => a.current),
    ).toEqual([10000, 5000]);
    expect(salaryView(s, "SAL-ABENA-FEB")).toMatchObject({
      total: 120000,
      paid: 120000,
      outstanding: 0,
    });
    expect(
      s.treasuryBase.lines
        .filter((l) => l.periodId === "SAL-FEB-DEMO-01")
        .reduce((n, l) => n + salaryView(s, l.id)!.total, 0),
    ).toBe(285000);
    expect(
      s.treasuryBase.lines.some((l) => l.employeeId === "EMP-DEMO-012"),
    ).toBe(false);
    blocked(s, {
      kind: "salary-correct",
      lineId: "SAL-YAW-FEB",
      componentId: "ADJUSTMENT",
      amountPesewas: 5000,
      authorityId: "APR-SAL-FEB-01",
      note: "Reapply original",
    });
  });
  it("draft period creates no obligation; detects duplicate employee periods and invalid dates/IDs", () => {
    const s = accept(seedBusiness(), {
      kind: "period-save",
      record: draft,
      note: "Draft with no inferred terms",
    });
    expect(periodState(s, draft.id)).toBe("Draft");
    expect(s.treasuryBase.lines.some((l) => l.periodId === draft.id)).toBe(
      false,
    );
    for (const r of [
      { ...draft, id: "OTHER", reference: "Other" },
      {
        ...draft,
        id: "OTHER",
        reference: "Other",
        start: "2027-04-30",
        end: "2027-05-03",
      },
      { ...draft, id: "OTHER", start: "2027-02-30" },
      { ...draft, id: "OTHER", employeeIds: ["WRONG"] },
      { ...draft, id: "OTHER", employeeIds: ["EMP-007", "EMP-007"] },
    ])
      blocked(s, {
        kind: "period-save",
        record: r,
        note: "Invalid employee-period",
      });
    blocked(s, {
      kind: "period-approve",
      periodId: draft.id,
      note: "Terms not verified",
    });
  });
  it("approval alone pays nothing; failed salary retries same identity, confirms500 once leaving1150", () => {
    const old = seedBusiness();
    let s = approve(old);
    expect(salaryView(s, "SAL-YAW-FEB")!.paid).toBe(0);
    s = accept(s, {
      kind: "salary-process",
      paymentId: "SALPAY-YAW-500",
      note: "Process",
    });
    s = accept(s, {
      kind: "salary-fail",
      paymentId: "SALPAY-YAW-500",
      note: "Known failure",
    });
    expect(salaryView(s, "SAL-YAW-FEB")!.paid).toBe(0);
    s = accept(s, {
      kind: "salary-process",
      paymentId: "SALPAY-YAW-500",
      note: "Retry original",
    });
    s = accept(s, {
      kind: "salary-confirm",
      paymentId: "SALPAY-YAW-500",
      evidence: "CONFIRM-YAW-500",
      note: "Separate proof",
    });
    expect(salaryView(s, "SAL-YAW-FEB")).toMatchObject({
      total: 165000,
      paid: 50000,
      outstanding: 115000,
    });
    expect(accountView(s, "MOMO-DEMO-B")!.closing).toBe(115000);
    blocked(s, {
      kind: "salary-confirm",
      paymentId: "SALPAY-YAW-500",
      evidence: "CONFIRM-YAW-500",
      note: "Repeat",
    });
    expect(s.treasuryBase.lines).toEqual(old.treasuryBase.lines);
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
    for (const k of untouched) expect(s[k]).toEqual(old[k]);
  });
  it("uncertain salary result changes no money and blocks blind resend, wrong proof and stale intent", () => {
    let s = approve();
    s = accept(s, {
      kind: "salary-process",
      paymentId: "SALPAY-YAW-500",
      note: "Process",
    });
    const before = companyMoney(s).total;
    s = accept(s, {
      kind: "salary-uncertain",
      paymentId: "SALPAY-YAW-500",
      note: "Unknown outcome",
    });
    expect(companyMoney(s).total).toBe(before);
    expect(salaryPaymentState(s, "SALPAY-YAW-500")).toBe("uncertain");
    blocked(s, {
      kind: "salary-process",
      paymentId: "SALPAY-YAW-500",
      note: "Blind resend",
    });
    blocked(s, {
      kind: "salary-confirm",
      paymentId: "SALPAY-YAW-500",
      evidence: "WRONG",
      note: "Mismatch",
    });
  });
  it("proposed correction retains earlier obligation; invalid, stale and unauthorised changes fail", () => {
    const old = seedBusiness(),
      c = cmd(old, {
        kind: "salary-proposal",
        lineId: "SAL-YAW-FEB",
        amountPesewas: 160000,
        note: "Proposal requires new authority; no wage effect",
      }),
      s = reduceBusiness(old, c, actor).state;
    expect(salaryView(s, "SAL-YAW-FEB")!.total).toBe(165000);
    expect(s.treasuryEvents).toHaveLength(old.treasuryEvents.length + 1);
    expect(reduceBusiness(s, { ...c, id: "STALE" }, actor).result.ok).toBe(
      false,
    );
    blocked(s, {
      kind: "salary-proposal",
      lineId: "SAL-YAW-FEB",
      amountPesewas: -1,
      note: "Invalid",
    });
    expect(
      reduceBusiness(old, c, {
        ...actor,
        permissions: ["money-read", "payroll-read"],
      }).state,
    ).toBe(old);
  });
  it("salary instructions reserve only their own unpaid amount and cannot exceed it or invent verification", () => {
    const s = seedBusiness(),
      p = {
        id: "SALPAY-NEW",
        lineId: "SAL-YAW-FEB",
        accountId: "MOMO-DEMO-B",
        amountPesewas: 115000,
        reference: "NEW-INSTRUCTION",
        initial: "Pending" as const,
        evidence: null,
        inOpeningBasis: false,
      };
    const next = accept(s, {
      kind: "salary-instruction",
      record: p,
      note: "Pending proposal",
    });
    expect(salaryView(next, "SAL-YAW-FEB")!.paid).toBe(0);
    blocked(next, {
      kind: "salary-instruction",
      record: { ...p, id: "OTHER", reference: "OTHER", amountPesewas: 1 },
      note: "Exceeds unreserved amount",
    });
    blocked(next, {
      kind: "salary-process",
      paymentId: p.id,
      note: "No case authority",
    });
    blocked(s, {
      kind: "salary-instruction",
      record: { ...p, lineId: "UNKNOWN" },
      note: "Wrong salary",
    });
  });
  it("issues advance300 and confirms voluntary recovery100 once, leaving200 without wage deduction", () => {
    const old = seedBusiness();
    let s = issue(old);
    expect(fundView(s, "ADV-EMP007-DEMO-01")).toMatchObject({
      issued: 30000,
      outstanding: 30000,
    });
    expect(accountView(s, "CASH-DEMO")!.closing).toBe(50000);
    s = accept(s, {
      kind: "recovery-propose",
      fundId: "ADV-EMP007-DEMO-01",
      amountPesewas: 10000,
      evidence: "VOLUNTARY-RECOVERY-100",
      note: "Voluntary cash recovery proposal",
    });
    expect(fundView(s, "ADV-EMP007-DEMO-01")!.outstanding).toBe(30000);
    s = accept(s, {
      kind: "recovery-confirm",
      fundId: "ADV-EMP007-DEMO-01",
      amountPesewas: 10000,
      evidence: "VOLUNTARY-RECOVERY-100",
      note: "Separately evidenced voluntary recovery",
    });
    expect(fundView(s, "ADV-EMP007-DEMO-01")).toMatchObject({
      issued: 30000,
      recovered: 10000,
      outstanding: 20000,
    });
    expect(accountView(s, "CASH-DEMO")!.closing).toBe(60000);
    expect(salaryView(s, "SAL-YAW-FEB")).toEqual(
      salaryView(old, "SAL-YAW-FEB"),
    );
    blocked(s, {
      kind: "recovery-confirm",
      fundId: "ADV-EMP007-DEMO-01",
      amountPesewas: 10000,
      evidence: "VOLUNTARY-RECOVERY-100",
      note: "Duplicate recovery",
    });
    blocked(s, {
      kind: "recovery-propose",
      fundId: "ADV-EMP007-DEMO-01",
      amountPesewas: 20001,
      evidence: "OTHER",
      note: "Over recovery",
    });
  });
  it("pending/failed fund issue preserves money and duplicate issue cannot hand over300 twice", () => {
    let s = seedBusiness();
    s = accept(s, {
      kind: "fund-approve",
      fundId: "ADV-EMP007-DEMO-01",
      note: "Approve test case",
    });
    s = accept(s, {
      kind: "fund-process",
      fundId: "ADV-EMP007-DEMO-01",
      note: "Process",
    });
    const before = companyMoney(s).total;
    s = accept(s, {
      kind: "fund-fail",
      fundId: "ADV-EMP007-DEMO-01",
      note: "Failed handover",
    });
    expect(companyMoney(s).total).toBe(before);
    s = accept(s, {
      kind: "fund-process",
      fundId: "ADV-EMP007-DEMO-01",
      note: "Retry",
    });
    s = accept(s, {
      kind: "fund-issue",
      fundId: "ADV-EMP007-DEMO-01",
      evidence: "ISSUE-ADV-300",
      note: "Issue once",
    });
    blocked(s, {
      kind: "fund-issue",
      fundId: "ADV-EMP007-DEMO-01",
      evidence: "ISSUE-ADV-300",
      note: "Duplicate",
    });
  });
  it("float200, existing spend120 and returned50 leave30; spending creates no extra cost or company outflow", () => {
    const old = seedBusiness();
    let s = issue(old, "FLT-DRV007-DEMO-01");
    expect(accountView(s, "CASH-DEMO")!.closing).toBe(60000);
    expect(companyMoney(s).total).toBe(1038900);
    const costs = purchasingSummary(s).provisional,
      count = projectPurchasing(s).expenses.length;
    s = accept(s, {
      kind: "float-start",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Spending",
      amountPesewas: 12000,
      expenseId: "EXP-FLOAT-120",
      note: "Existing evidence source",
    });
    s = accept(s, {
      kind: "float-confirm",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Spending",
      amountPesewas: 12000,
      expenseId: "EXP-FLOAT-120",
      evidence: "B09-SPEND-120",
      note: "Link source once",
    });
    expect(accountView(s, "CASH-DEMO")!.closing).toBe(60000);
    expect(expenseView(s, "EXP-FLOAT-120")).toMatchObject({
      current: 12000,
      paid: 12000,
      outstanding: 0,
    });
    s = accept(s, {
      kind: "float-start",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Return",
      amountPesewas: 5000,
      expenseId: null,
      note: "Return50 separately",
    });
    s = accept(s, {
      kind: "float-confirm",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Return",
      amountPesewas: 5000,
      expenseId: null,
      evidence: "RETURN-FLOAT-50",
      note: "Evidence of return",
    });
    expect(fundView(s, "FLT-DRV007-DEMO-01")).toMatchObject({
      issued: 20000,
      spent: 12000,
      returned: 5000,
      outstanding: 3000,
    });
    expect(accountView(s, "CASH-DEMO")!.closing).toBe(65000);
    expect(purchasingSummary(s).provisional).toBe(costs);
    expect(projectPurchasing(s).expenses).toHaveLength(count);
    blocked(s, {
      kind: "float-confirm",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Return",
      amountPesewas: 5000,
      expenseId: null,
      evidence: "RETURN-FLOAT-50",
      note: "Duplicate returned cash",
    });
    for (const k of untouched) expect(s[k]).toEqual(old[k]);
  });
  it("uncertain float settlement changes neither balance nor spend, then exact evidence resolves same attempt", () => {
    let s = issue(seedBusiness(), "FLT-DRV007-DEMO-01");
    s = accept(s, {
      kind: "float-start",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Spending",
      amountPesewas: 12000,
      expenseId: "EXP-FLOAT-120",
      note: "Start settlement",
    });
    const before = companyMoney(s).total;
    s = accept(s, {
      kind: "float-uncertain",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Spending",
      note: "Unknown receipt outcome",
    });
    expect(floatAttemptState(s, "FLT-DRV007-DEMO-01", "Spending")).toBe(
      "uncertain",
    );
    expect(companyMoney(s).total).toBe(before);
    expect(fundView(s, "FLT-DRV007-DEMO-01")!.outstanding).toBe(20000);
    blocked(s, {
      kind: "float-start",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Spending",
      amountPesewas: 12000,
      expenseId: "EXP-FLOAT-120",
      note: "Blind repeat",
    });
    blocked(s, {
      kind: "float-confirm",
      fundId: "FLT-DRV007-DEMO-01",
      action: "Spending",
      amountPesewas: 12000,
      expenseId: "EXP-FLOAT-120",
      evidence: "WRONG",
      note: "No matching evidence",
    });
  });
  it("blocks wrong Driver/employee relation and new cash issue after revocation; retains issued history through reload", () => {
    let s = seedBusiness();
    blocked(s, {
      kind: "fund-request",
      record: {
        ...s.treasuryBase.funds[1],
        id: "WRONG",
        purpose: "New wrong identity",
        employeeId: "EMP-DEMO-011",
      },
      note: "Mismatch",
    });
    s = issue(s, "FLT-DRV007-DEMO-01");
    s = {
      ...s,
      drivers: s.drivers.map((d) =>
        d.id === "DRV-007" ? { ...d, authorised: false } : d,
      ),
      employees: s.employees.map((e) =>
        e.id === "EMP-007" ? { ...e, status: "Inactive sample" } : e,
      ),
    };
    expect(validBusiness(s)).toBe(true);
    expect(decodeDemo(encodeDemo(s)).treasuryEvents).toEqual(s.treasuryEvents);
    expect(fundView(s, "FLT-DRV007-DEMO-01")!.outstanding).toBe(20000);
    const fresh = { ...seedBusiness(), drivers: s.drivers };
    blocked(fresh, {
      kind: "fund-approve",
      fundId: "FLT-DRV007-DEMO-01",
      note: "No current authority",
    });
    expect(salaryView(s, "SAL-YAW-FEB")!.total).toBe(165000);
  });
  it("cashbook records7200 supplier obligation paid2000 once and139 net settlement without new sales", () => {
    const s = seedBusiness(),
      sources = moneySources(s);
    expect(payable(s, "INV-TCW-DEMO-01").outstanding).toBe(520000);
    expect(sources.find((x) => x.key === "SUPPLIER:SPAY-TCW-01")).toMatchObject(
      { amountPesewas: 200000, accountId: "BANK-DEMO-A", sign: -1 },
    );
    expect(
      sources.find((x) => x.key === "SETTLEMENT:SET-DEMO-01"),
    ).toMatchObject({
      amountPesewas: 13900,
      accountId: "BANK-DEMO-A",
      sign: 1,
    });
    expect(accountView(s, "BANK-DEMO-A")!.closing).toBe(813900);
    expect(accountView(s, "MOMO-DEMO-B")!.closing).toBe(165000);
    expect(companyMoney(s).total).toBe(1058900);
    expect(
      sources.filter((x) => x.key === "SETTLEMENT:SET-DEMO-01"),
    ).toHaveLength(1);
    expect(
      sources.find((x) => x.key === "EXPENSE:DPAY-NET-180")!.accountId,
    ).toBeNull();
    expect(sources.some((x) => x.sourceId === "PAY-EMP-007-JAN")).toBe(false);
  });
  it("paired500 internal transfer conserves all accounts, pending/failed/uncertain states do not move money", () => {
    let s = seedBusiness();
    const before = companyMoney(s).total;
    s = accept(s, {
      kind: "transfer-process",
      transferId: "TRF-MOMO-BANK-500",
      note: "Process test",
    });
    s = accept(s, {
      kind: "transfer-fail",
      transferId: "TRF-MOMO-BANK-500",
      note: "Failed",
    });
    expect(companyMoney(s).total).toBe(before);
    s = accept(s, {
      kind: "transfer-process",
      transferId: "TRF-MOMO-BANK-500",
      note: "Retry same",
    });
    s = accept(s, {
      kind: "transfer-uncertain",
      transferId: "TRF-MOMO-BANK-500",
      note: "Unknown",
    });
    expect(companyMoney(s).total).toBe(before);
    blocked(s, {
      kind: "transfer-process",
      transferId: "TRF-MOMO-BANK-500",
      note: "Blind retry",
    });
    s = accept(s, {
      kind: "transfer-confirm",
      transferId: "TRF-MOMO-BANK-500",
      evidence: "CONFIRM-TRANSFER-500",
      note: "Separate evidence",
    });
    expect(companyMoney(s).total).toBe(before);
    expect(accountView(s, "MOMO-DEMO-B")!.closing).toBe(115000);
    expect(accountView(s, "BANK-DEMO-A")!.closing).toBe(863900);
    expect(
      moneySources(s)
        .filter((x) => x.sourceId === "TRF-MOMO-BANK-500")
        .reduce((n, e) => n + e.sign * e.amountPesewas, 0),
    ).toBe(0);
    blocked(s, {
      kind: "transfer-confirm",
      transferId: "TRF-MOMO-BANK-500",
      evidence: "CONFIRM-TRANSFER-500",
      note: "Repeat",
    });
    expect(transferState(s, "TRF-MOMO-BANK-500")).toBe("confirm");
  });
  it("rejects mismatched currency/accounts, invalid amounts and repeated transfer references", () => {
    const s = seedBusiness(),
      t = {
        id: "TRF-NEW",
        reference: "NEW",
        from: "MOMO-DEMO-B",
        to: "BANK-DEMO-A",
        amountPesewas: 10000,
        currency: "GHS" as const,
      };
    for (const change of [
      { from: "WRONG" },
      { to: "MOMO-DEMO-B" },
      { amountPesewas: 0 },
      { amountPesewas: -1 },
      { amountPesewas: 0.5 },
      { amountPesewas: 99999999 },
      { reference: " b09-transfer-500 " },
    ])
      blocked(s, {
        kind: "transfer-create",
        record: { ...t, ...change },
        note: "Invalid transfer",
      });
    const next = accept(s, {
      kind: "transfer-create",
      record: t,
      note: "Pending only",
    });
    expect(companyMoney(next).total).toBe(companyMoney(s).total);
    blocked(next, {
      kind: "transfer-create",
      record: { ...t, id: "OTHER" },
      note: "Duplicate reference",
    });
  });
  it("links an unmatched existing confirmed payment account once without settling its expense again", () => {
    const old = seedBusiness(),
      s = accept(old, {
        kind: "source-link",
        sourceKey: "EXPENSE:DPAY-NET-180",
        accountId: "CASH-DEMO",
        evidence: "Explicit synthetic source allocation",
        note: "Record account relationship; old direct payment retained",
      });
    expect(accountView(s, "CASH-DEMO")!.closing).toBe(62000);
    expect(expenseView(s, "EXP-NET-DEMO-01")).toEqual(
      expenseView(old, "EXP-NET-DEMO-01"),
    );
    expect(s.purchasingEvents).toEqual(old.purchasingEvents);
    blocked(s, {
      kind: "source-link",
      sourceKey: "EXPENSE:DPAY-NET-180",
      accountId: "BANK-DEMO-A",
      evidence: "OTHER",
      note: "Repeat same source",
    });
    blocked(s, {
      kind: "source-link",
      sourceKey: "UNKNOWN",
      accountId: "CASH-DEMO",
      evidence: "Unknown",
      note: "No payment evidence",
    });
  });
  it("pending cash proposals have no effect, owner funding confirmation adds no customer revenue", () => {
    const old = seedBusiness();
    let s = accept(old, {
      kind: "cash-proposal",
      entryId: "CASH-FUNDING-100",
      accountId: "CASH-DEMO",
      amountPesewas: 10000,
      direction: "In",
      reference: "FUNDING-100",
      evidence: "Funding source",
      note: "Synthetic owner funding",
    });
    expect(companyMoney(s).total).toBe(companyMoney(old).total);
    s = accept(s, {
      kind: "cash-confirm",
      entryId: "CASH-FUNDING-100",
      evidence: "CONFIRM-FUNDING-100",
      note: "Separate confirmation",
    });
    expect(accountView(s, "CASH-DEMO")!.closing).toBe(90000);
    expect(s.financialPayments).toEqual(old.financialPayments);
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
    blocked(s, {
      kind: "cash-confirm",
      entryId: "CASH-FUNDING-100",
      evidence: "CONFIRM-FUNDING-100",
      note: "Repeat",
    });
  });
  it("requires review/current capability/revision and prevents repeated accepted command effects", () => {
    const s = seedBusiness(),
      c = cmd(s, { kind: "period-save", record: draft, note: "Review" });
    expect(reduceBusiness(s, { ...c, reviewed: false }, actor).state).toBe(s);
    expect(
      reduceBusiness(s, { ...c, expectedRevision: 999 }, actor).state,
    ).toBe(s);
    expect(
      reduceBusiness(s, c, {
        ...actor,
        permissions: ["read", "money-read", "money-write"],
      }).state,
    ).toBe(s);
    const next = reduceBusiness(s, c, actor);
    expect(next.result.ok).toBe(true);
    expect(reduceBusiness(next.state, c, actor).result.duplicate).toBe(true);
    expect(
      reduceBusiness(next.state, { ...c, id: "OTHER" }, actor).result.ok,
    ).toBe(false);
  });
  it("failed domain/storage writes leave salary, cashbook and original saved source untouched", () => {
    const s = approve(),
      c = cmd(s, {
        kind: "salary-process",
        paymentId: "SALPAY-YAW-500",
        note: "Failed action",
      });
    expect(reduceBusiness(s, c, actor, true).state).toBe(s);
    const port = {
        raw: encodeDemo(s),
        getItem() {
          return this.raw;
        },
        setItem() {
          throw new Error("disk denied");
        },
      },
      store = createWorkspaceStore(port),
      before = store.getSnapshot().business;
    expect(store.execute(c).ok).toBe(false);
    expect(store.getSnapshot().business).toBe(before);
    expect(port.raw).toBe(encodeDemo(s));
  });
  it("schema7 migration preserves prior records and adds new B09 sources once without hydration writes", () => {
    const current = seedBusiness(),
      old = legacySnapshot(current, 7),
      raw = JSON.stringify({
        version: 7,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      port = {
        raw,
        writes: 0,
        getItem() {
          return this.raw;
        },
        setItem(_k: string, v: string) {
          this.raw = v;
          this.writes++;
        },
      },
      store = createWorkspaceStore(port),
      s = store.getSnapshot().business;
    expect(port.writes).toBe(0);
    expect(store.getSnapshot().storageIssue).toBeNull();
    for (const k of untouched) expect(s[k]).toEqual(old[k]);
    expect(s.purchasingEvents.slice(0, old.purchasingEvents.length)).toEqual(
      old.purchasingEvents,
    );
    expect(
      s.purchasingEvents.filter((e) => e.id === "PUR-B09-SPEND-120"),
    ).toHaveLength(1);
    expect(
      store.execute(
        cmd(s, { kind: "period-save", record: draft, note: "Persist draft" }),
      ).ok,
    ).toBe(true);
    expect(JSON.parse(port.raw).version).toBe(14);
    expect(decodeDemo(port.raw).treasuryEvents).toHaveLength(2);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
    expect(port.writes).toBe(2);
  });
  it("rejects forged source amounts, removed/duplicate/malformed journal and old envelope with unexpected treasury fields", () => {
    const s = issue(seedBusiness());
    for (const mutate of [
      (s: BusinessState) => {
        s.treasuryEvents = [];
      },
      (s: BusinessState) => {
        s.treasuryEvents = [...s.treasuryEvents, s.treasuryEvents.at(-1)!];
      },
      (s: BusinessState) => {
        s.treasuryBase.accounts = [
          { ...s.treasuryBase.accounts[0], openingPesewas: 1 },
          ...s.treasuryBase.accounts.slice(1),
        ];
      },
      (s: BusinessState) => {
        (s as unknown as { treasuryEvents: object }).treasuryEvents = {};
      },
    ]) {
      const clone = structuredClone(s);
      mutate(clone);
      expect(validBusiness(clone)).toBe(false);
      expect(() => decodeDemo(encodeDemo(clone))).toThrow();
    }
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 7,
          dataset: "dumpiit-synthetic-demo",
          business: s,
        }),
      ),
    ).toThrow();
  });
});

