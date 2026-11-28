import type { BusinessState, Permission } from "./business";
import { FUEL_STUDY_PAYMENT, fuelStudyActive } from "./fuelSources";
import {
  projectPurchasing,
  supplierPaymentState,
  supplierPaymentProof,
  type Expense,
} from "./purchasing";
import { settlementTotals } from "./finance";
export interface SalaryPeriod {
  id: string;
  reference: string;
  start: string;
  end: string;
  employeeIds: readonly string[];
  initial: "Draft" | "Source review" | "Approved";
}
export interface SalaryLine {
  id: string;
  periodId: string;
  employeeId: string;
  basePesewas: number;
  additions: readonly { id: string; label: string; pesewas: number }[];
  source: string;
}
export interface MoneyAccount {
  id: string;
  name: string;
  type: "Bank" | "Mobile money" | "Cash";
  currency: "GHS";
  openingPesewas: number | null;
  basis: string;
}
export interface SalaryPayment {
  id: string;
  lineId: string;
  accountId: string;
  amountPesewas: number;
  reference: string;
  initial: "Pending" | "Confirmed";
  evidence: string | null;
  inOpeningBasis: boolean;
}
export interface StaffFund {
  id: string;
  type: "Advance" | "Driver float";
  employeeId: string;
  driverId: string | null;
  bookingId: string | null;
  purpose: string;
  amountPesewas: number;
  accountId: string;
}
export interface Transfer {
  id: string;
  reference: string;
  from: string;
  to: string;
  amountPesewas: number;
  currency: "GHS";
}
export interface TreasuryBase {
  accounts: readonly MoneyAccount[];
  periods: readonly SalaryPeriod[];
  lines: readonly SalaryLine[];
  payments: readonly SalaryPayment[];
  funds: readonly StaffFund[];
  transfers: readonly Transfer[];
  bindings: readonly { sourceKey: string; accountId: string }[];
}
export type TreasuryChange =
  | { kind: "account-draft"; record: MoneyAccount; note: string }
  | { kind: "period-save"; record: SalaryPeriod; note: string }
  | { kind: "period-approve"; periodId: string; note: string }
  | {
      kind: "salary-correct";
      lineId: string;
      componentId: string;
      amountPesewas: number;
      authorityId: string;
      note: string;
    }
  | {
      kind: "salary-proposal";
      lineId: string;
      amountPesewas: number;
      note: string;
    }
  | { kind: "salary-instruction"; record: SalaryPayment; note: string }
  | {
      kind: "salary-process" | "salary-fail" | "salary-uncertain";
      paymentId: string;
      note: string;
    }
  | {
      kind: "salary-confirm";
      paymentId: string;
      evidence: string;
      note: string;
    }
  | { kind: "fund-request"; record: StaffFund; note: string }
  | {
      kind: "fund-approve" | "fund-process" | "fund-fail" | "fund-uncertain";
      fundId: string;
      note: string;
    }
  | { kind: "fund-issue"; fundId: string; evidence: string; note: string }
  | {
      kind: "recovery-propose" | "recovery-confirm";
      fundId: string;
      amountPesewas: number;
      evidence: string;
      note: string;
    }
  | {
      kind: "float-start";
      fundId: string;
      action: "Spending" | "Return";
      amountPesewas: number;
      expenseId: string | null;
      note: string;
    }
  | {
      kind: "float-uncertain" | "float-fail";
      fundId: string;
      action: "Spending" | "Return";
      note: string;
    }
  | {
      kind: "float-confirm";
      fundId: string;
      action: "Spending" | "Return";
      amountPesewas: number;
      expenseId: string | null;
      evidence: string;
      note: string;
    }
  | { kind: "transfer-create"; record: Transfer; note: string }
  | {
      kind: "transfer-process" | "transfer-fail" | "transfer-uncertain";
      transferId: string;
      note: string;
    }
  | {
      kind: "transfer-confirm";
      transferId: string;
      evidence: string;
      note: string;
    }
  | {
      kind: "source-link";
      sourceKey: string;
      accountId: string;
      evidence: string;
      note: string;
    }
  | {
      kind: "cash-proposal";
      entryId: string;
      accountId: string;
      amountPesewas: number;
      direction: "In" | "Out";
      reference: string;
      evidence: string;
      note: string;
    }
  | { kind: "cash-confirm"; entryId: string; evidence: string; note: string }
  | { kind: "treasury-note"; sourceId: string; note: string };
export interface TreasuryEvent {
  id: string;
  time: string;
  actor: string;
  change: TreasuryChange;
}
export interface TreasuryState {
  treasuryBase: TreasuryBase;
  treasuryEvents: readonly TreasuryEvent[];
}
export const treasuryKeys = ["treasuryBase", "treasuryEvents"] as const;
export function seedTreasury(): TreasuryState {
  return {
    treasuryBase: {
      accounts: [
        {
          id: "BANK-DEMO-A",
          name: "Business bank A · ••2048",
          type: "Bank",
          currency: "GHS",
          openingPesewas: 1000000,
          basis: "B09 synthetic opening 10,000; not externally bank-verified",
        },
        {
          id: "MOMO-DEMO-B",
          name: "Business MoMo B · ••4107",
          type: "Mobile money",
          currency: "GHS",
          openingPesewas: 300000,
          basis: "B09 synthetic opening 3,000; not externally verified",
        },
        {
          id: "CASH-DEMO",
          name: "Office cash",
          type: "Cash",
          currency: "GHS",
          openingPesewas: 80000,
          basis: "B09 synthetic opening 800; no physical cash count certified",
        },
      ],
      periods: [
        {
          id: "SAL-FEB-DEMO-01",
          reference: "February 2027",
          start: "2027-02-01",
          end: "2027-02-28",
          employeeIds: ["EMP-007", "EMP-DEMO-011"],
          initial: "Source review",
        },
        {
          id: "SAL-JAN-DEMO-01",
          reference: "January 2027",
          start: "2027-01-01",
          end: "2027-01-31",
          employeeIds: ["EMP-007"],
          initial: "Approved",
        },
        {
          id: "SAL-MAR-DEMO-01",
          reference: "March 2027 · terms unverified",
          start: "2027-03-01",
          end: "2027-03-31",
          employeeIds: ["EMP-007"],
          initial: "Draft",
        },
      ],
      lines: [
        {
          id: "SAL-YAW-FEB",
          periodId: "SAL-FEB-DEMO-01",
          employeeId: "EMP-007",
          basePesewas: 150000,
          additions: [
            { id: "ALLOWANCE", label: "Configured allowance", pesewas: 10000 },
            {
              id: "ADJUSTMENT",
              label: "Configured adjustment · original duplicate retained",
              pesewas: 10000,
            },
          ],
          source: "B09 agreed synthetic terms; original 1,700 corrected once",
        },
        {
          id: "SAL-ABENA-FEB",
          periodId: "SAL-FEB-DEMO-01",
          employeeId: "EMP-DEMO-011",
          basePesewas: 120000,
          additions: [],
          source: "B09 agreed synthetic 1,200; no Driver access implied",
        },
        {
          id: "SAL-YAW-JAN",
          periodId: "SAL-JAN-DEMO-01",
          employeeId: "EMP-007",
          basePesewas: 150000,
          additions: [],
          source:
            "PAY-EMP-007-JAN · B09 historical study; payment included in opening basis, not posted again",
        },
      ],
      payments: [
        {
          id: "SALPAY-YAW-500",
          lineId: "SAL-YAW-FEB",
          accountId: "MOMO-DEMO-B",
          amountPesewas: 50000,
          reference: "SAL-YAW-FEB-500",
          initial: "Pending",
          evidence: null,
          inOpeningBasis: false,
        },
        {
          id: "SALPAY-ABENA-1200",
          lineId: "SAL-ABENA-FEB",
          accountId: "MOMO-DEMO-B",
          amountPesewas: 120000,
          reference: "SAL-ABENA-FEB-1200",
          initial: "Confirmed",
          evidence: "B09-CONFIRMED-ABENA-1200",
          inOpeningBasis: false,
        },
        {
          id: "PAY-EMP-007-JAN",
          lineId: "SAL-YAW-JAN",
          accountId: "MOMO-DEMO-B",
          amountPesewas: 150000,
          reference: "PAY-EMP-007-JAN",
          initial: "Confirmed",
          evidence: "B09-JAN-HISTORY",
          inOpeningBasis: true,
        },
      ],
      funds: [
        {
          id: "ADV-EMP007-DEMO-01",
          type: "Advance",
          employeeId: "EMP-007",
          driverId: null,
          bookingId: null,
          purpose:
            "B09 voluntary employee advance; no wage deduction agreement",
          amountPesewas: 30000,
          accountId: "CASH-DEMO",
        },
        {
          id: "FLT-DRV007-DEMO-01",
          type: "Driver float",
          employeeId: "EMP-007",
          driverId: "DRV-007",
          bookingId: "COL-B01-03",
          purpose: "B09 operational preparation; no new assignment created",
          amountPesewas: 20000,
          accountId: "CASH-DEMO",
        },
      ],
      transfers: [
        {
          id: "TRF-MOMO-BANK-500",
          reference: "B09-TRANSFER-500",
          from: "MOMO-DEMO-B",
          to: "BANK-DEMO-A",
          amountPesewas: 50000,
          currency: "GHS",
        },
      ],
      bindings: [
        { sourceKey: "SETTLEMENT:SET-DEMO-01", accountId: "BANK-DEMO-A" },
        { sourceKey: "SUPPLIER:SPAY-TCW-01", accountId: "BANK-DEMO-A" },
        { sourceKey: "SUPPLIER:SPAY-REPAIR-01", accountId: "MOMO-DEMO-B" },
      ],
    },
    treasuryEvents: [
      {
        id: "TREASURY-SEED-CORRECTION",
        time: "2027-02-17T09:00:00Z",
        actor: "B09 retained source history",
        change: {
          kind: "salary-correct",
          lineId: "SAL-YAW-FEB",
          componentId: "ADJUSTMENT",
          amountPesewas: 5000,
          authorityId: "APR-SAL-FEB-01",
          note: "Original 1,700 less duplicate allowance correction 50 equals 1,650. No second correction applied.",
        },
      },
    ],
  };
}
export const floatExpense: Expense = {
  id: "EXP-FLOAT-120",
  description: "B09 supported driver operational spending",
  category: "Waste disposal",
  amountPesewas: 12000,
  sourceDate: "2027-02-17",
  recordedDate: "2027-02-17",
  supplierId: null,
  invoiceId: null,
  evidenceRef: "B09-SPEND-120",
  vehicleId: null,
  employeeId: "EMP-007",
  status: "Accepted provisional",
};
export function extendTreasuryState(
  old: Omit<
    BusinessState,
    | keyof TreasuryState
    | keyof import("./inventory").InventoryState
    | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
  >,
): Omit<
  BusinessState,
  keyof import("./inventory").InventoryState | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
> {
  const imported = old.purchasingEvents.some(
    (e) =>
      e.change.kind === "expense-create" &&
      e.change.record.id === floatExpense.id,
  );
  const existing = old.purchasingEvents.find(
    (e) =>
      e.change.kind === "expense-create" &&
      e.change.record.id === floatExpense.id,
  )?.change;
  if (
    existing?.kind === "expense-create" &&
    JSON.stringify(existing.record) !== JSON.stringify(floatExpense)
  )
    throw new Error(
      "B09 spend source identity conflicts with saved expense; original retained.",
    );
  return {
    ...old,
    ...seedTreasury(),
    purchasingEvents: imported
      ? old.purchasingEvents
      : [
          ...old.purchasingEvents,
          {
            id: "PUR-B09-SPEND-120",
            time: "2027-02-17T09:00:00Z",
            actor: "B09 retained synthetic spend source",
            change: {
              kind: "expense-create",
              record: floatExpense,
              note: "B09 source cost recorded once; cash settlement remains separate; O7 provisional",
            },
          },
        ],
    acceptedIds: imported
      ? old.acceptedIds
      : [...old.acceptedIds, "PUR-B09-SPEND-120"],
  };
}
export const treasurySource = (c: TreasuryChange) =>
  "record" in c
    ? c.record.id
    : "periodId" in c
      ? c.periodId
      : "lineId" in c
        ? c.lineId
        : "paymentId" in c
          ? c.paymentId
          : "fundId" in c
            ? c.fundId
            : "transferId" in c
              ? c.transferId
              : "entryId" in c
                ? c.entryId
                : "sourceKey" in c
                  ? c.sourceKey
                  : c.sourceId;
export function treasuryPermission(c: TreasuryChange): Permission {
  return c.kind.startsWith("salary-") || c.kind.startsWith("period-")
    ? c.kind.startsWith("salary-") &&
      !["salary-correct", "salary-proposal"].includes(c.kind)
      ? "payroll-pay"
      : "payroll-write"
    : "money-write";
}
export function treasuryRecords(s: TreasuryState) {
  const accounts = [...s.treasuryBase.accounts],
    periods = [...s.treasuryBase.periods],
    payments = [...s.treasuryBase.payments],
    funds = [...s.treasuryBase.funds],
    transfers = [...s.treasuryBase.transfers];
  for (const { change: c } of s.treasuryEvents) {
    if (c.kind === "account-draft") accounts.push(c.record);
    if (c.kind === "period-save") {
      const i = periods.findIndex((x) => x.id === c.record.id);
      if (i < 0) periods.push(c.record);
      else periods[i] = c.record;
    }
    if (c.kind === "salary-instruction") payments.push(c.record);
    if (c.kind === "fund-request") funds.push(c.record);
    if (c.kind === "transfer-create") transfers.push(c.record);
  }
  return { accounts, periods, payments, funds, transfers };
}
export function periodState(s: TreasuryState, id: string) {
  return s.treasuryEvents.some(
    (e) => e.change.kind === "period-approve" && e.change.periodId === id,
  )
    ? "Approved"
    : (treasuryRecords(s).periods.find((p) => p.id === id)?.initial ??
        "Unknown");
}
export function salaryPaymentState(s: TreasuryState, id: string) {
  return (
    s.treasuryEvents
      .filter((e) => "paymentId" in e.change && e.change.paymentId === id)
      .at(-1)
      ?.change.kind.replace("salary-", "") ??
    treasuryRecords(s)
      .payments.find((p) => p.id === id)
      ?.initial.toLowerCase() ??
    "unknown"
  );
}
export function salaryView(s: TreasuryState, id: string) {
  const line = s.treasuryBase.lines.find((x) => x.id === id);
  if (!line) return undefined;
  const components = line.additions.map((a) => {
      const c = s.treasuryEvents
        .filter(
          (e) =>
            e.change.kind === "salary-correct" &&
            e.change.lineId === id &&
            e.change.componentId === a.id,
        )
        .at(-1)?.change;
      return {
        ...a,
        current: c?.kind === "salary-correct" ? c.amountPesewas : a.pesewas,
      };
    }),
    total = line.basePesewas + components.reduce((n, a) => n + a.current, 0),
    payments = treasuryRecords(s).payments.filter((p) => p.lineId === id),
    paid = payments
      .filter(
        (p) =>
          salaryPaymentState(s, p.id) === "confirm" ||
          salaryPaymentState(s, p.id) === "confirmed",
      )
      .reduce((n, p) => n + p.amountPesewas, 0),
    held = payments
      .filter((p) =>
        ["pending", "process", "uncertain"].includes(
          salaryPaymentState(s, p.id),
        ),
      )
      .reduce((n, p) => n + p.amountPesewas, 0);
  return {
    ...line,
    components,
    total,
    original:
      line.basePesewas + line.additions.reduce((n, a) => n + a.pesewas, 0),
    paid,
    outstanding: total - paid,
    held,
  };
}
export function fundState(s: TreasuryState, id: string) {
  return (
    s.treasuryEvents
      .filter(
        (e) =>
          "fundId" in e.change &&
          e.change.fundId === id &&
          e.change.kind.startsWith("fund-"),
      )
      .at(-1)
      ?.change.kind.replace("fund-", "") ?? "requested"
  );
}
export function floatAttemptState(
  s: TreasuryState,
  id: string,
  action: "Spending" | "Return",
) {
  const c = s.treasuryEvents
    .filter(
      (e) =>
        "fundId" in e.change &&
        e.change.fundId === id &&
        "action" in e.change &&
        e.change.action === action,
    )
    .at(-1)?.change;
  return c?.kind.replace("float-", "") ?? "none";
}
export function fundView(s: TreasuryState, id: string) {
  const f = treasuryRecords(s).funds.find((f) => f.id === id);
  if (!f) return undefined;
  const issued = fundState(s, id) === "issue" ? f.amountPesewas : 0,
    recovered = s.treasuryEvents
      .filter(
        (e) => e.change.kind === "recovery-confirm" && e.change.fundId === id,
      )
      .reduce(
        (n, e) =>
          n + ("amountPesewas" in e.change ? e.change.amountPesewas : 0),
        0,
      ),
    spends = s.treasuryEvents.filter(
      (e) => e.change.kind === "float-confirm" && e.change.fundId === id,
    ),
    spent = spends
      .filter((e) => "action" in e.change && e.change.action === "Spending")
      .reduce(
        (n, e) =>
          n + ("amountPesewas" in e.change ? e.change.amountPesewas : 0),
        0,
      ),
    returned = spends
      .filter((e) => "action" in e.change && e.change.action === "Return")
      .reduce(
        (n, e) =>
          n + ("amountPesewas" in e.change ? e.change.amountPesewas : 0),
        0,
      );
  return {
    ...f,
    state: fundState(s, id),
    issued,
    recovered,
    spent,
    returned,
    outstanding: issued - recovered - spent - returned,
  };
}
export function transferState(s: TreasuryState, id: string) {
  return (
    s.treasuryEvents
      .filter((e) => "transferId" in e.change && e.change.transferId === id)
      .at(-1)
      ?.change.kind.replace("transfer-", "") ?? "pending"
  );
}
export interface MoneySource {
  key: string;
  sourceId: string;
  type: string;
  amountPesewas: number;
  sign: 1 | -1 | 0;
  accountId: string | null;
  date: string;
  evidence: string;
  href: string;
  payroll: boolean;
  state: string;
  relatedIds?: readonly string[];
}
export function moneySources(s: BusinessState): MoneySource[] {
  const result: MoneySource[] = [],
    p = projectPurchasing(s),
    add = (
      v: Omit<MoneySource, "accountId"> & { accountId?: string | null },
    ) => {
      const link = s.treasuryEvents.find(
        (e) => e.change.kind === "source-link" && e.change.sourceKey === v.key,
      )?.change;
      result.push({
        ...v,
        accountId:
          link?.kind === "source-link"
            ? link.accountId
            : (v.accountId ??
              s.treasuryBase.bindings.find((x) => x.sourceKey === v.key)
                ?.accountId ??
              null),
      });
    };
  for (const b of s.settlements) {
    const match = s.financialEvents.find(
        (e) => e.kind === "Settlement matched" && e.sourceId === b.id,
      ),
      net = settlementTotals(s, b.id).net;
    if (match && net !== null)
      add({
        key: "SETTLEMENT:" + b.id,
        sourceId: b.id,
        type: "Provider net settlement",
        amountPesewas: net,
        sign: 1,
        date: b.date,
        evidence: match.allocations.map((a) => a.statementId).join(", "),
        relatedIds: s.settlementItems
          .filter((i) => i.settlementId === b.id)
          .map((i) => i.paymentId),
        href: "/settlements/" + b.id,
        payroll: false,
        state: "Recorded mock · not externally bank-verified",
      });
  }
  for (const e of s.financialEvents.filter(
    (e) => e.kind === "Refund confirmed",
  )) {
    const r = s.refundRequests.find((r) => r.id === e.sourceId);
    add({
      key: "REFUND:" + e.sourceId,
      sourceId: e.sourceId,
      type: "Customer refund",
      amountPesewas: e.amountPesewas ?? 0,
      sign: -1,
      date: e.time.slice(0, 10),
      evidence: e.evidenceId ?? "Unknown confirmation",
      href: "/refunds/" + e.sourceId,
      payroll: false,
      state: r ? "Confirmed source" : "Unresolved source",
    });
  }
  for (const pay of p.payments)
    if (supplierPaymentState(s, pay.id) === "confirmed")
      add({
        key: "SUPPLIER:" + pay.id,
        sourceId: pay.id,
        type: "Supplier payment",
        ...(pay.id === FUEL_STUDY_PAYMENT && fuelStudyActive(s)
          ? { accountId: "BANK-DEMO-A" }
          : {}),
        amountPesewas: pay.amountPesewas,
        sign: -1,
        date: p.invoices.find((i) => i.id === pay.invoiceId)?.date ?? "Unknown",
        evidence: supplierPaymentProof(s, pay.id) ?? "Unknown proof",
        relatedIds: [
          pay.invoiceId,
          ...p.expenses
            .filter((e) => e.invoiceId === pay.invoiceId)
            .map((e) => e.id),
        ],
        href: "/suppliers/" + pay.supplierId,
        payroll: false,
        state: "Confirmed supplier source",
      });
  for (const pay of s.purchasingBase.directPayments)
    add({
      key: "EXPENSE:" + pay.id,
      sourceId: pay.id,
      type: "Direct expense payment",
      amountPesewas: pay.amountPesewas,
      sign: -1,
      date:
        p.expenses.find((e) => e.id === pay.expenseId)?.sourceDate ?? "Unknown",
      evidence: pay.evidenceRef,
      href: "/expenses/" + pay.expenseId,
      payroll: false,
      state: "Confirmed source · account not inferred",
    });
  for (const pay of treasuryRecords(s).payments)
    if (
      ["confirm", "confirmed"].includes(salaryPaymentState(s, pay.id)) &&
      !pay.inOpeningBasis
    ) {
      const event = s.treasuryEvents.find(
        (e) =>
          e.change.kind === "salary-confirm" && e.change.paymentId === pay.id,
      );
      add({
        key: "SALARY:" + pay.id,
        sourceId: pay.id,
        type: "Salary payment",
        amountPesewas: pay.amountPesewas,
        sign: -1,
        accountId: pay.accountId,
        date: event?.time.slice(0, 10) ?? "2027-02-17",
        evidence:
          event?.change.kind === "salary-confirm"
            ? event.change.evidence
            : (pay.evidence ?? "Unknown"),
        href: "/salary-periods/" + salaryView(s, pay.lineId)?.periodId,
        payroll: true,
        state: "Confirmed synthetic salary",
      });
    }
  for (const e of s.treasuryEvents) {
    const c = e.change,
      date = e.time.slice(0, 10),
      f = "fundId" in c ? fundView(s, c.fundId) : undefined;
    if (c.kind === "fund-issue" && f)
      add({
        key: "ISSUE:" + f.id,
        sourceId: f.id,
        type: f.type + " issue",
        amountPesewas: f.amountPesewas,
        sign: -1,
        accountId: f.accountId,
        date,
        evidence: c.evidence,
        href: "/staff-funds?fund=" + f.id,
        payroll: true,
        state: "Confirmed custody/payment source",
      });
    if (c.kind === "recovery-confirm" && f)
      add({
        key: "RECOVERY:" + e.id,
        sourceId: f.id,
        type: "Voluntary advance recovery",
        amountPesewas: c.amountPesewas,
        sign: 1,
        accountId: f.accountId,
        date,
        evidence: c.evidence,
        href: "/staff-funds?fund=" + f.id,
        payroll: true,
        state: "Confirmed voluntary recovery · not wage deduction",
      });
    if (c.kind === "float-confirm" && f)
      add({
        key: "FLOAT:" + e.id,
        sourceId: f.id,
        type:
          c.action === "Spending"
            ? "Supported float spending"
            : "Float cash returned",
        amountPesewas: c.amountPesewas,
        sign: c.action === "Spending" ? 0 : 1,
        accountId: c.action === "Spending" ? null : f.accountId,
        date,
        evidence: c.evidence,
        href:
          c.action === "Spending"
            ? "/expenses/" + c.expenseId
            : "/staff-funds?fund=" + f.id,
        payroll: true,
        state:
          c.action === "Spending"
            ? "Custody explanation only · no second company outflow"
            : "Confirmed returned cash · not revenue",
      });
    if (c.kind === "transfer-confirm") {
      const t = treasuryRecords(s).transfers.find((t) => t.id === c.transferId);
      if (t)
        for (const [accountId, sign] of [
          [t.from, -1],
          [t.to, 1],
        ] as const)
          add({
            key: "TRANSFER:" + t.id + ":" + sign,
            sourceId: t.id,
            type: "Internal transfer",
            amountPesewas: t.amountPesewas,
            sign,
            accountId,
            date,
            evidence: c.evidence,
            href: "/money-accounts?transfer=" + t.id,
            payroll: false,
            state: "Confirmed paired legs · not sale/expense",
          });
    }
    if (c.kind === "cash-confirm") {
      const proposal = s.treasuryEvents.find(
        (e) =>
          e.change.kind === "cash-proposal" && e.change.entryId === c.entryId,
      )?.change;
      if (proposal?.kind === "cash-proposal")
        add({
          key: "CASH:" + c.entryId,
          sourceId: c.entryId,
          type: "Owner funding · synthetic",
          amountPesewas: proposal.amountPesewas,
          sign: proposal.direction === "In" ? 1 : -1,
          accountId: proposal.accountId,
          date,
          evidence: c.evidence,
          href: "/money-accounts?source=" + c.entryId,
          payroll: false,
          state: "Confirmed mock funding · not customer revenue",
        });
    }
  }
  return result;
}
export function accountView(s: BusinessState, id: string) {
  const a = treasuryRecords(s).accounts.find((x) => x.id === id);
  if (!a) return undefined;
  const entries = moneySources(s).filter((e) => e.accountId === id),
    inflow = entries
      .filter((e) => e.sign === 1 && e.type !== "Internal transfer")
      .reduce((n, e) => n + e.amountPesewas, 0),
    outflow = entries
      .filter((e) => e.sign === -1 && e.type !== "Internal transfer")
      .reduce((n, e) => n + e.amountPesewas, 0),
    transfers = entries
      .filter((e) => e.type === "Internal transfer")
      .reduce((n, e) => n + e.amountPesewas * e.sign, 0);
  return {
    ...a,
    inflow,
    outflow,
    transfers,
    closing:
      a.openingPesewas === null
        ? null
        : a.openingPesewas + inflow - outflow + transfers,
  };
}
export function companyMoney(s: BusinessState) {
  const accounts = treasuryRecords(s).accounts.map((a) =>
    accountView(s, a.id)!,
  );
  return {
    accounts,
    total: accounts.every((a) => a.closing !== null)
      ? accounts.reduce((n, a) => n + a.closing!, 0)
      : null,
  };
}
function heldMoney(s: BusinessState, accountId: string, exclude: string) {
  let sum = 0;
  for (const p of treasuryRecords(s).payments)
    if (
      p.id !== exclude &&
      p.accountId === accountId &&
      ["process", "uncertain"].includes(salaryPaymentState(s, p.id))
    )
      sum += p.amountPesewas;
  for (const f of treasuryRecords(s).funds)
    if (
      f.id !== exclude &&
      f.accountId === accountId &&
      ["approve", "process", "uncertain"].includes(fundState(s, f.id))
    )
      sum += f.amountPesewas;
  for (const t of treasuryRecords(s).transfers)
    if (
      t.id !== exclude &&
      t.from === accountId &&
      ["pending", "process", "uncertain"].includes(transferState(s, t.id))
    )
      sum += t.amountPesewas;
  return sum;
}
const uint = (n: number) => Number.isSafeInteger(n) && n >= 0,
  positive = (n: number) => uint(n) && n > 0,
  normal = (v: string) => v.trim().replace(/\s+/g, " ").toLowerCase();
const validDate = (v: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(Date.parse(v)) &&
  new Date(v).toISOString().slice(0, 10) === v;
export function treasuryProblems(
  s: BusinessState,
  c: TreasuryChange,
  historical = false,
): string[] {
  const errors: string[] = [],
    r = treasuryRecords(s),
    id = treasurySource(c),
    reason = c.note;
  const enough = (accountId: string, amount: number, exclude = id) => {
    const a = accountView(s, accountId);
    if (
      a?.closing === null ||
      a?.closing === undefined ||
      amount > a.closing - heldMoney(s, accountId, exclude)
    )
      errors.push(
        "Configured opening basis and sufficient unreserved recorded money are required.",
      );
  };
  if (!reason.trim() || reason.length > 2000)
    errors.push(
      "A specific supporting review reason is required (up to2000 characters).",
    );
  if (!id.trim() || id.length > 200)
    errors.push("A valid stable identity/source is required.");
  if (c.kind === "account-draft") {
    const a = c.record;
    if (
      r.accounts.some(
        (x) => x.id === id || normal(x.name) === normal(a.name),
      ) ||
      !a.name.trim() ||
      !["Bank", "Mobile money", "Cash"].includes(a.type) ||
      a.currency !== "GHS" ||
      a.openingPesewas !== null ||
      !a.basis.trim()
    )
      errors.push(
        "Unique account draft requires name/type/GHS and an explicitly unconfigured opening source. No opening money is invented.",
      );
  } else if (c.kind === "period-save") {
    const p = c.record,
      old = r.periods.find((x) => x.id === id);
    if (old && old.initial !== "Draft")
      errors.push("Accepted source periods cannot be overwritten.");
    if (
      p.initial !== "Draft" ||
      !p.reference.trim() ||
      !validDate(p.start) ||
      !validDate(p.end) ||
      p.end < p.start ||
      !p.employeeIds.length ||
      new Set(p.employeeIds).size !== p.employeeIds.length ||
      p.employeeIds.some((id) => !s.employees.some((e) => e.id === id))
    )
      errors.push(
        "Draft needs valid dates, reference and unique existing employees; no salary is generated from role labels.",
      );
    if (
      r.periods.some(
        (x) =>
          x.id !== id &&
          (normal(x.reference) === normal(p.reference) ||
            (x.start <= p.end &&
              p.start <= x.end &&
              x.employeeIds.some((e) => p.employeeIds.includes(e)))),
      )
    )
      errors.push("Duplicate/overlapping employee-period obligation.");
  } else if (c.kind === "period-approve") {
    if (
      c.periodId !== "SAL-FEB-DEMO-01" ||
      periodState(s, c.periodId) !== "Source review"
    )
      errors.push(
        "Only the known February source review has a test approval case; no unverified terms or new salary is approved.",
      );
  } else if (c.kind === "salary-correct") {
    if (
      c.lineId !== "SAL-YAW-FEB" ||
      c.componentId !== "ADJUSTMENT" ||
      c.amountPesewas !== 5000 ||
      c.authorityId !== "APR-SAL-FEB-01"
    )
      errors.push(
        "Only the retained1,700→1,650 source correction is authorised; further policy is unresolved.",
      );
    if (
      s.treasuryEvents.some(
        (e) =>
          e.change.kind === "salary-correct" &&
          e.change.authorityId === c.authorityId,
      )
    )
      errors.push("The original correction was already applied once.");
  } else if (c.kind === "salary-proposal") {
    if (!salaryView(s, c.lineId) || !positive(c.amountPesewas))
      errors.push(
        "A known salary line and positive whole-pesewa proposal are required. Proposals change no wages.",
      );
  } else if (c.kind === "salary-instruction") {
    const p = c.record,
      v = salaryView(s, p.lineId);
    if (
      r.payments.some(
        (x) => x.id === id || normal(x.reference) === normal(p.reference),
      ) ||
      !p.reference.trim() ||
      !v ||
      !positive(p.amountPesewas) ||
      p.amountPesewas > (v?.outstanding ?? 0) - (v?.held ?? 0) ||
      p.initial !== "Pending" ||
      p.evidence !== null ||
      p.inOpeningBasis ||
      !r.accounts.some((a) => a.id === p.accountId)
    )
      errors.push(
        "Unique pending instruction, correct employee salary and available unpaid obligation/account are required.",
      );
  } else if (c.kind.startsWith("salary-") && "paymentId" in c) {
    const p = r.payments.find((p) => p.id === c.paymentId),
      state = salaryPaymentState(s, c.paymentId),
      v = p ? salaryView(s, p.lineId) : undefined;
    if (
      !p ||
      !v ||
      p.id !== "SALPAY-YAW-500" ||
      p.lineId !== "SAL-YAW-FEB" ||
      p.amountPesewas !== 50000 ||
      p.accountId !== "MOMO-DEMO-B" ||
      periodState(s, v.periodId) !== "Approved" ||
      p.amountPesewas > v.outstanding
    )
      errors.push(
        "Exact Yaw500 test case and approved source review/current unpaid balance required.",
      );
    if (c.kind === "salary-process" && !["pending", "fail"].includes(state))
      errors.push(
        "Only pending/explicitly failed same instruction can process; unknown outcomes need investigation.",
      );
    if (
      ["salary-fail", "salary-uncertain"].includes(c.kind) &&
      state !== "process"
    )
      errors.push("Failure/uncertainty requires current processing.");
    if (
      c.kind === "salary-confirm" &&
      (!["process", "uncertain"].includes(state) ||
        c.evidence !== "CONFIRM-YAW-500")
    )
      errors.push(
        "Separate exact salary confirmation required; repeats create no payment.",
      );
    if (p && ["salary-process", "salary-confirm"].includes(c.kind))
      enough(p.accountId, p.amountPesewas, p.id);
  } else if (c.kind === "fund-request") {
    const f = c.record;
    if (
      r.funds.some(
        (x) => x.id === id || normal(x.purpose) === normal(f.purpose),
      ) ||
      !positive(f.amountPesewas) ||
      !f.purpose.trim() ||
      !s.employees.some((e) => e.id === f.employeeId) ||
      !r.accounts.some((a) => a.id === f.accountId)
    )
      errors.push(
        "Unique staff request needs existing employee, account, positive amount and purpose.",
      );
    if (
      f.type === "Driver float" &&
      (!s.drivers.some(
        (d) =>
          d.id === f.driverId &&
          d.employeeId === f.employeeId &&
          (historical || d.authorised),
      ) ||
        !f.bookingId ||
        !s.bookings.some((b) => b.id === f.bookingId))
    )
      errors.push(
        "Float requires the correct authorised Driver/employee and existing work source.",
      );
    if (f.type === "Advance" && (f.driverId !== null || f.bookingId !== null))
      errors.push("Advance remains separate from operational Driver work.");
  } else if (c.kind.startsWith("fund-") && "fundId" in c) {
    const f = fundView(s, c.fundId);
    if (!f || !["ADV-EMP007-DEMO-01", "FLT-DRV007-DEMO-01"].includes(c.fundId))
      errors.push("No configured test issue authority for this request.");
    if (f) {
      if (c.kind === "fund-approve" && f.state !== "requested")
        errors.push(
          "Only a requested fund can receive its case approval once.",
        );
      if (c.kind === "fund-process" && !["approve", "fail"].includes(f.state))
        errors.push(
          "Processing requires approval or failed retry; uncertainty blocks blind resend.",
        );
      if (
        ["fund-fail", "fund-uncertain"].includes(c.kind) &&
        f.state !== "process"
      )
        errors.push("Current processing required.");
      if (
        c.kind === "fund-issue" &&
        (!["process", "uncertain"].includes(f.state) ||
          c.evidence !==
            (f.type === "Advance" ? "ISSUE-ADV-300" : "ISSUE-FLOAT-200"))
      )
        errors.push(
          "Separate exact issue evidence required; duplicate issue is blocked.",
        );
      if (["fund-approve", "fund-process", "fund-issue"].includes(c.kind)) {
        const employee = s.employees.find((e) => e.id === f.employeeId);
        if (!employee || (!historical && employee.status !== "Active sample"))
          errors.push(
            "Employment must be operationally eligible for new cash issue.",
          );
        if (
          f.type === "Driver float" &&
          !s.drivers.some(
            (d) =>
              d.id === f.driverId &&
              d.employeeId === f.employeeId &&
              (historical || d.authorised),
          )
        )
          errors.push(
            "Driver authorisation is required for new issue; existing unsettled work remains retained.",
          );
        enough(f.accountId, f.amountPesewas, f.id);
      }
    }
  } else if (c.kind === "recovery-propose" || c.kind === "recovery-confirm") {
    const f = fundView(s, c.fundId);
    if (
      !f ||
      f.type !== "Advance" ||
      !f.issued ||
      !positive(c.amountPesewas) ||
      c.amountPesewas > f.outstanding
    )
      errors.push(
        "Recovery must fit the issued advance; no wage deduction is implied.",
      );
    if (
      c.kind === "recovery-confirm" &&
      (c.fundId !== "ADV-EMP007-DEMO-01" ||
        c.amountPesewas !== 10000 ||
        c.evidence !== "VOLUNTARY-RECOVERY-100" ||
        !s.treasuryEvents.some(
          (e) =>
            e.change.kind === "recovery-propose" &&
            e.change.fundId === c.fundId &&
            e.change.amountPesewas === c.amountPesewas,
        ) ||
        s.treasuryEvents.some(
          (e) =>
            e.change.kind === "recovery-confirm" &&
            e.change.evidence === c.evidence,
        ))
    )
      errors.push(
        "Separately recorded voluntary100 proposal and unused exact confirmation are required.",
      );
  } else if ("action" in c) {
    const f = fundView(s, c.fundId),
      state = floatAttemptState(s, c.fundId, c.action);
    if (!f || f.type !== "Driver float" || !f.issued)
      errors.push("An issued operational float is required.");
    if (c.kind === "float-start" && !["none", "fail"].includes(state))
      errors.push(
        "A current or uncertain settlement attempt must be resolved before starting another.",
      );
    if (
      (c.kind === "float-uncertain" || c.kind === "float-fail") &&
      state !== "start"
    )
      errors.push(
        "Only a current settlement attempt can report uncertainty/failure.",
      );
    if ("amountPesewas" in c) {
      if (
        !positive(c.amountPesewas) ||
        c.amountPesewas > (f?.outstanding ?? 0) ||
        c.fundId !== "FLT-DRV007-DEMO-01" ||
        c.amountPesewas !== (c.action === "Spending" ? 12000 : 5000) ||
        c.expenseId !== (c.action === "Spending" ? "EXP-FLOAT-120" : null)
      )
        errors.push(
          "Amount, exact expense/source and issued-float balance must agree with the B09 case.",
        );
      if (c.action === "Spending") {
        const exp = projectPurchasing(s).expenses.find(
          (e) => e.id === c.expenseId,
        );
        if (
          !exp ||
          exp.amountPesewas !== c.amountPesewas ||
          exp.employeeId !== f?.employeeId ||
          exp.evidenceRef !== "B09-SPEND-120" ||
          s.treasuryEvents.some(
            (e) =>
              e.change.kind === "float-confirm" &&
              e.change.expenseId === c.expenseId,
          )
        )
          errors.push(
            "Supported spend must link its existing unallocated cost/evidence once.",
          );
      }
      if (
        c.kind === "float-confirm" &&
        (!["start", "uncertain"].includes(state) ||
          c.evidence !==
            (c.action === "Spending" ? "B09-SPEND-120" : "RETURN-FLOAT-50"))
      )
        errors.push(
          "Separate exact settlement evidence required; repeated confirmation is blocked.",
        );
    }
  } else if (c.kind === "transfer-create") {
    const t = c.record;
    if (
      r.transfers.some(
        (x) => x.id === id || normal(x.reference) === normal(t.reference),
      ) ||
      !t.reference.trim() ||
      !positive(t.amountPesewas) ||
      t.from === t.to ||
      t.currency !== "GHS" ||
      ![t.from, t.to].every((id) => r.accounts.some((a) => a.id === id))
    )
      errors.push(
        "Unique transfer needs distinct company accounts, GHS and a positive whole-pesewa amount.",
      );
    enough(t.from, t.amountPesewas);
  } else if (c.kind.startsWith("transfer-") && "transferId" in c) {
    const t = r.transfers.find((x) => x.id === c.transferId),
      state = transferState(s, c.transferId);
    if (!t) errors.push("Select a current transfer.");
    if (c.kind === "transfer-process" && !["pending", "fail"].includes(state))
      errors.push(
        "Only pending/failed transfer may process; uncertain outcomes cannot be retried as new money.",
      );
    if (
      ["transfer-fail", "transfer-uncertain"].includes(c.kind) &&
      state !== "process"
    )
      errors.push("Current transfer processing required.");
    if (
      c.kind === "transfer-confirm" &&
      (t?.id !== "TRF-MOMO-BANK-500" ||
        t.amountPesewas !== 50000 ||
        t.from !== "MOMO-DEMO-B" ||
        t.to !== "BANK-DEMO-A" ||
        c.evidence !== "CONFIRM-TRANSFER-500" ||
        !["process", "uncertain"].includes(state))
    )
      errors.push(
        "Exact500 transfer case and separate confirmation required; duplicate paired legs are blocked.",
      );
    if (t && ["transfer-process", "transfer-confirm"].includes(c.kind))
      enough(t.from, t.amountPesewas, t.id);
  } else if (c.kind === "source-link") {
    const source = moneySources(s).find((x) => x.key === c.sourceKey);
    if (
      !source ||
      source.sign === 0 ||
      source.accountId ||
      !r.accounts.some((a) => a.id === c.accountId) ||
      !c.evidence.trim()
    )
      errors.push(
        "Select an unmatched confirmed source, configured account and explicit supporting evidence; no source amount is rewritten.",
      );
    if (source?.sign === -1) enough(c.accountId, source.amountPesewas);
  } else if (c.kind === "cash-proposal") {
    if (
      !positive(c.amountPesewas) ||
      !c.reference.trim() ||
      !c.evidence.trim() ||
      !r.accounts.some((a) => a.id === c.accountId) ||
      s.treasuryEvents.some(
        (e) =>
          e.change.kind === "cash-proposal" &&
          (e.change.entryId === c.entryId ||
            normal(e.change.reference) === normal(c.reference)),
      )
    )
      errors.push(
        "Unique pending cash entry needs account, reference, positive amount and evidence. No balance changes until separate approval.",
      );
  } else if (c.kind === "cash-confirm") {
    const entry = s.treasuryEvents.find(
      (e) =>
        e.change.kind === "cash-proposal" && e.change.entryId === c.entryId,
    )?.change;
    if (
      entry?.kind !== "cash-proposal" ||
      entry.entryId !== "CASH-FUNDING-100" ||
      entry.accountId !== "CASH-DEMO" ||
      entry.direction !== "In" ||
      entry.amountPesewas !== 10000 ||
      c.evidence !== "CONFIRM-FUNDING-100" ||
      s.treasuryEvents.some(
        (e) =>
          e.change.kind === "cash-confirm" && e.change.entryId === c.entryId,
      )
    )
      errors.push(
        "Only the explicit100 owner-funding test case has unused confirmation authority; not a customer sale.",
      );
  } else if (
    c.kind === "treasury-note" &&
    ![
      ...r.periods,
      ...r.payments,
      ...r.funds,
      ...r.transfers,
      ...r.accounts,
      ...s.treasuryBase.lines,
    ].some((x) => x.id === c.sourceId)
  )
    errors.push("Choose an existing treasury source.");
  return [...new Set(errors)];
}
export function applyTreasuryChange(
  s: BusinessState,
  change: TreasuryChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  return {
    ...s,
    treasuryEvents: [
      ...s.treasuryEvents,
      { id: meta.id, time: meta.time, actor, change },
    ],
  };
}
// Persisted changes are shape checked before any typed projection or replay.
const str = (v: unknown) => typeof v === "string" && v.length < 20000,
  num = (v: unknown) => typeof v === "number" && uint(v),
  nullable = (v: unknown) => v === null || str(v),
  obj = (v: unknown): v is Record<string, unknown> =>
    !!v && typeof v === "object" && !Array.isArray(v);
const shape = (v: unknown, fields: Record<string, (v: unknown) => boolean>) =>
  obj(v) && Object.entries(fields).every(([k, f]) => f(v[k]));
const list = (v: unknown, f: (v: unknown) => boolean) =>
  Array.isArray(v) && v.length <= 20000 && v.every(f);
function changeShape(v: unknown): v is TreasuryChange {
  if (!obj(v) || !str(v.note)) return false;
  const k = v.kind;
  if (k === "account-draft")
    return shape(v.record, {
      id: str,
      name: str,
      type: (v) => ["Bank", "Mobile money", "Cash"].includes(String(v)),
      currency: (v) => v === "GHS",
      openingPesewas: (v) => v === null,
      basis: str,
    });
  if (k === "period-save")
    return shape(v.record, {
      id: str,
      reference: str,
      start: str,
      end: str,
      employeeIds: (v) => list(v, str),
      initial: (v) => v === "Draft",
    });
  if (k === "period-approve") return str(v.periodId);
  if (k === "salary-correct")
    return shape(v, {
      lineId: str,
      componentId: str,
      amountPesewas: num,
      authorityId: str,
    });
  if (k === "salary-proposal")
    return shape(v, { lineId: str, amountPesewas: num });
  if (k === "salary-instruction")
    return shape(v.record, {
      id: str,
      lineId: str,
      accountId: str,
      amountPesewas: num,
      reference: str,
      initial: (v) => v === "Pending",
      evidence: (v) => v === null,
      inOpeningBasis: (v) => v === false,
    });
  if (["salary-process", "salary-fail", "salary-uncertain"].includes(String(k)))
    return str(v.paymentId);
  if (k === "salary-confirm")
    return shape(v, { paymentId: str, evidence: str });
  if (k === "fund-request")
    return shape(v.record, {
      id: str,
      type: (v) => v === "Advance" || v === "Driver float",
      employeeId: str,
      driverId: nullable,
      bookingId: nullable,
      purpose: str,
      amountPesewas: num,
      accountId: str,
    });
  if (
    ["fund-approve", "fund-process", "fund-fail", "fund-uncertain"].includes(
      String(k),
    )
  )
    return str(v.fundId);
  if (k === "fund-issue") return shape(v, { fundId: str, evidence: str });
  if (k === "recovery-propose" || k === "recovery-confirm")
    return shape(v, { fundId: str, amountPesewas: num, evidence: str });
  if (
    ["float-start", "float-confirm", "float-uncertain", "float-fail"].includes(
      String(k),
    )
  )
    return (
      shape(v, {
        fundId: str,
        action: (v) => v === "Spending" || v === "Return",
      }) &&
      (k === "float-fail" ||
        k === "float-uncertain" ||
        shape(v, { amountPesewas: num, expenseId: nullable })) &&
      (k !== "float-confirm" || str(v.evidence))
    );
  if (k === "transfer-create")
    return shape(v.record, {
      id: str,
      reference: str,
      from: str,
      to: str,
      amountPesewas: num,
      currency: (v) => v === "GHS",
    });
  if (
    ["transfer-process", "transfer-fail", "transfer-uncertain"].includes(
      String(k),
    )
  )
    return str(v.transferId);
  if (k === "transfer-confirm")
    return shape(v, { transferId: str, evidence: str });
  if (k === "source-link")
    return shape(v, { sourceKey: str, accountId: str, evidence: str });
  if (k === "cash-proposal")
    return shape(v, {
      entryId: str,
      accountId: str,
      amountPesewas: num,
      direction: (v) => v === "In" || v === "Out",
      reference: str,
      evidence: str,
    });
  if (k === "cash-confirm") return shape(v, { entryId: str, evidence: str });
  return k === "treasury-note" && str(v.sourceId);
}
export function validTreasuryHistory(s: BusinessState) {
  const seed = seedTreasury();
  if (
    JSON.stringify(s.treasuryBase) !== JSON.stringify(seed.treasuryBase) ||
    !Array.isArray(s.treasuryEvents) ||
    s.treasuryEvents.length > 20000 ||
    JSON.stringify(s.treasuryEvents[0]) !==
      JSON.stringify(seed.treasuryEvents[0])
  )
    return false;
  const seen = new Set<string>();
  let previous: BusinessState = { ...s, treasuryEvents: [] };
  for (const e of s.treasuryEvents) {
    if (
      !shape(e, { id: str, time: str, actor: str, change: changeShape }) ||
      !e.id.trim() ||
      !e.actor.trim() ||
      Number.isNaN(Date.parse(e.time)) ||
      seen.has(e.id) ||
      (e.id !== "TREASURY-SEED-CORRECTION" && !s.acceptedIds.includes(e.id)) ||
      treasuryProblems(
        {
          ...previous,
          fuelEvents:
            s.fuelEvents?.filter(
              (f) => s.acceptedIds.indexOf(f.id) < s.acceptedIds.indexOf(e.id),
            ) ?? [],
        },
        e.change,
        true,
      ).length
    )
      return false;
    seen.add(e.id);
    previous = { ...previous, treasuryEvents: [...previous.treasuryEvents, e] };
  }
  const refs = s.treasuryBase.lines.every((l) =>
    s.employees.some((e) => e.id === l.employeeId),
  );
  return (
    refs &&
    companyMoney(s).accounts.every((a) => a.closing === null || uint(a.closing))
  );
}
