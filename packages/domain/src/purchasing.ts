import type { BusinessState } from "./business";
import { parseLitres, type FuelState } from "./fuel";
import { fuelPurchaseSources, FUEL_STUDY_ORDER } from "./fuelSources";
export type PurchaseClass =
  | "Consumable"
  | "Reusable asset"
  | "Company bin"
  | "Fuel"
  | "Service"
  | "Unclassified";
export const purchaseClasses: readonly PurchaseClass[] = [
  "Consumable",
  "Reusable asset",
  "Company bin",
  "Fuel",
  "Service",
  "Unclassified",
];
export const expenseCategories = [
  "Waste disposal",
  "Vehicle maintenance",
  "Fuel-related expenditure",
  "Washing supplies",
  "Employee-related operating costs",
  "Utilities",
  "Rent",
  "Equipment or consumables",
  "Communication and software",
  "Marketing",
  "Other configured expenses",
] as const;
export interface Supplier {
  id: string;
  reference: string;
  name: string;
  contact: string;
  email: string;
  location: string;
  category: string;
  status: "Active" | "Inactive";
}
export interface Expense {
  id: string;
  description: string;
  category: string;
  amountPesewas: number;
  sourceDate: string;
  recordedDate: string;
  supplierId: string | null;
  invoiceId: string | null;
  evidenceRef: string;
  vehicleId: string | null;
  employeeId: string | null;
  status: "Draft" | "Accepted provisional" | "Disputed";
}
export interface PurchaseLine {
  id: string;
  description: string;
  classification: PurchaseClass;
  unit: "bins" | "pieces" | "litres" | "service";
  quantity: number;
  unitPesewas: number;
}
export interface PurchaseOrder {
  id: string;
  reference: string;
  supplierId: string;
  date: string;
  lines: readonly PurchaseLine[];
  note: string;
}
export interface GoodsReceipt {
  id: string;
  orderId: string;
  supplierId: string;
  evidenceRef: string;
  inspection: string;
  lines: readonly {
    lineId: string;
    unit: PurchaseLine["unit"];
    delivered: number;
    rejected: number;
  }[];
}
export interface SupplierInvoice {
  id: string;
  supplierId: string;
  orderId: string | null;
  reference: string;
  amountPesewas: number;
  date: string;
  evidenceRef: string;
  verified: boolean;
  disputed: boolean;
}
export interface SupplierPayment {
  id: string;
  supplierId: string;
  invoiceId: string;
  reference: string;
  amountPesewas: number;
  initial: "Pending" | "Confirmed";
  evidenceRef: string | null;
}
interface PurchasingBase {
  suppliers: readonly Supplier[];
  expenses: readonly Expense[];
  orders: readonly PurchaseOrder[];
  receipts: readonly GoodsReceipt[];
  invoices: readonly SupplierInvoice[];
  payments: readonly SupplierPayment[];
  directPayments: readonly {
    id: string;
    expenseId: string;
    amountPesewas: number;
    evidenceRef: string;
  }[];
}
export type PurchasingChange =
  | { kind: "supplier-save"; record: Supplier; note: string }
  | { kind: "expense-create"; record: Expense; note: string }
  | {
      kind: "expense-adjust";
      expenseId: string;
      amountPesewas: number;
      authorityId: string;
      note: string;
    }
  | { kind: "order-save"; record: PurchaseOrder; note: string }
  | {
      kind: "order-submit" | "order-approve" | "order-cancel";
      orderId: string;
      note: string;
    }
  | { kind: "goods-receive"; record: GoodsReceipt; note: string }
  | { kind: "invoice-record"; record: SupplierInvoice; note: string }
  | { kind: "supplier-payment-create"; record: SupplierPayment; note: string }
  | {
      kind:
        | "supplier-payment-process"
        | "supplier-payment-fail"
        | "supplier-payment-uncertain";
      paymentId: string;
      note: string;
    }
  | {
      kind: "supplier-payment-confirm";
      paymentId: string;
      evidenceId: string;
      note: string;
    }
  | { kind: "purchasing-note"; sourceId: string; note: string };
export interface PurchasingEvent {
  id: string;
  time: string;
  actor: string;
  change: PurchasingChange;
}
export interface PurchasingState {
  purchasingBase: PurchasingBase;
  purchasingEvents: readonly PurchasingEvent[];
}
export const purchasingKeys = ["purchasingBase", "purchasingEvents"] as const;
const fixtureNote =
  "B08 synthetic source; O6/O7 authority and accounting treatment unresolved";
const line = (
  id: string,
  description: string,
  classification: PurchaseClass,
  unit: PurchaseLine["unit"],
  quantity: number,
  unitPesewas: number,
): PurchaseLine => ({
  id,
  description,
  classification,
  unit,
  quantity,
  unitPesewas,
});
export function seedPurchasing(): PurchasingState {
  const supplier = (
    id: string,
    reference: string,
    name: string,
    contact: string,
    email: string,
    location: string,
    category: string,
  ): Supplier => ({
    id,
    reference,
    name,
    contact,
    email,
    location,
    category,
    status: "Active",
  });
  const purchasingBase: PurchasingBase = {
    suppliers: [
      supplier(
        "SUP-DEMO-01",
        "TCW-DEMO",
        "Tema Container Works",
        "Akosua Mensimah",
        "orders@tema-containers.example",
        "Tema Industrial Area, Ghana",
        "Reusable company bins",
      ),
      supplier(
        "SUP-DEMO-02",
        "SAW-DEMO",
        "Spintex Auto Workshop",
        "Kwaku Asare",
        "repairs@spintex-auto.example",
        "Spintex, Ghana",
        "Vehicle repairs",
      ),
      supplier(
        "SUP-DEMO-03",
        "BSS-DEMO",
        "Baatsona Supply Store",
        "Esi Addo",
        "orders@baatsona-supplies.example",
        "Baatsona, Ghana",
        "Washing consumables",
      ),
      supplier(
        "SUP-DEMO-04",
        "OFS-DEMO",
        "Office Fuel Supply",
        "Kojo Mensah",
        "office@fuel-supply.example",
        "Tema, Ghana",
        "Office fuel",
      ),
    ],
    expenses: [
      {
        id: "EXP-REPAIR-DEMO-01",
        description:
          "Brake-pad replacement · SPF-01 historical study reference",
        category: "Vehicle maintenance",
        amountPesewas: 45000,
        sourceDate: "2027-02-17",
        recordedDate: "2027-02-17",
        supplierId: "SUP-DEMO-02",
        invoiceId: "INV-REPAIR-DEMO-01",
        evidenceRef: "repair-receipt-demo.pdf",
        vehicleId: null,
        employeeId: null,
        status: "Accepted provisional",
      },
      {
        id: "EXP-NET-DEMO-01",
        description: "Office internet · original source retained",
        category: "Communication and software",
        amountPesewas: 20000,
        sourceDate: "2027-02-16",
        recordedDate: "2027-02-17",
        supplierId: null,
        invoiceId: null,
        evidenceRef: "internet-receipt-demo.pdf",
        vehicleId: null,
        employeeId: null,
        status: "Accepted provisional",
      },
      {
        id: "EXP-DISPOSAL-DEMO-01",
        description: "Disposal Services · disputed synthetic obligation",
        category: "Waste disposal",
        amountPesewas: 20000,
        sourceDate: "2027-02-17",
        recordedDate: "2027-02-17",
        supplierId: null,
        invoiceId: null,
        evidenceRef: "Disputed source; receipt not supplied",
        vehicleId: null,
        employeeId: null,
        status: "Disputed",
      },
    ],
    orders: [
      {
        id: "PO-BIN-DEMO-01",
        reference: "PO-BIN-DEMO-01",
        supplierId: "SUP-DEMO-01",
        date: "2027-02-17",
        lines: [
          line(
            "BIN-01",
            "Medium reusable bins",
            "Company bin",
            "bins",
            100,
            12000,
          ),
        ],
        note: fixtureNote,
      },
      {
        id: "PO-BIN-DEMO-02",
        reference: "PO-BIN-DEMO-02",
        supplierId: "SUP-DEMO-01",
        date: "2027-02-17",
        lines: [
          line(
            "BIN-02",
            "Medium reusable bins · receiving study",
            "Company bin",
            "bins",
            100,
            12000,
          ),
        ],
        note: fixtureNote,
      },
      {
        id: "PO-FUEL-DEMO-01",
        reference: "PO-FUEL-DEMO-01",
        supplierId: "SUP-DEMO-04",
        date: "2027-02-17",
        lines: [
          line(
            "FUEL-01",
            "Measured office-fuel purchase study",
            "Fuel",
            "litres",
            40,
            1500,
          ),
        ],
        note: fixtureNote,
      },
    ],
    receipts: [
      {
        id: "GR-BIN-DEMO-01",
        orderId: "PO-BIN-DEMO-01",
        supplierId: "SUP-DEMO-01",
        evidenceRef: "DELIVERY-BIN-01",
        inspection:
          "Historical B08 inspected receipt: 60 accepted; future inventory availability not assessed",
        lines: [{ lineId: "BIN-01", unit: "bins", delivered: 60, rejected: 0 }],
      },
    ],
    invoices: [
      {
        id: "INV-TCW-DEMO-01",
        supplierId: "SUP-DEMO-01",
        orderId: "PO-BIN-DEMO-01",
        reference: "TCW-60-BINS-DEMO",
        amountPesewas: 720000,
        date: "2027-02-17",
        evidenceRef: "INVOICE-TCW-60-DEMO",
        verified: true,
        disputed: false,
      },
      {
        id: "INV-REPAIR-DEMO-01",
        supplierId: "SUP-DEMO-02",
        orderId: null,
        reference: "SAW-REPAIR-DEMO",
        amountPesewas: 45000,
        date: "2027-02-17",
        evidenceRef: "repair-receipt-demo.pdf",
        verified: true,
        disputed: false,
      },
    ],
    directPayments: [
      {
        id: "DPAY-NET-180",
        expenseId: "EXP-NET-DEMO-01",
        amountPesewas: 18000,
        evidenceRef: "CONFIRMED-NET-180-DEMO",
      },
    ],
    payments: [
      {
        id: "SPAY-TCW-01",
        supplierId: "SUP-DEMO-01",
        invoiceId: "INV-TCW-DEMO-01",
        reference: "SUPPLIER-PAY-TCW-2000",
        amountPesewas: 200000,
        initial: "Confirmed",
        evidenceRef: "CONFIRMED-TCW-2000-DEMO",
      },
      {
        id: "SPAY-TCW-02",
        supplierId: "SUP-DEMO-01",
        invoiceId: "INV-TCW-DEMO-01",
        reference: "SUPPLIER-PAY-TCW-1000",
        amountPesewas: 100000,
        initial: "Pending",
        evidenceRef: null,
      },
      {
        id: "SPAY-REPAIR-01",
        supplierId: "SUP-DEMO-02",
        invoiceId: "INV-REPAIR-DEMO-01",
        reference: "SUPPLIER-PAY-REPAIR-150",
        amountPesewas: 15000,
        initial: "Confirmed",
        evidenceRef: "CONFIRMED-REPAIR-150-DEMO",
      },
    ],
  };
  return {
    purchasingBase,
    purchasingEvents: [
      {
        id: "PUR-SEED-NET",
        time: "2027-02-17T09:00:00Z",
        actor: "Imported B08 synthetic source",
        change: {
          kind: "expense-adjust",
          expenseId: "EXP-NET-DEMO-01",
          amountPesewas: 18000,
          authorityId: "APR-NET-180",
          note: "Original 200.00 less 20.00 source correction; existing 180.00 synthetic payment source retained",
        },
      },
    ],
  };
}
export function extendPurchasingState(
  old: Omit<
    BusinessState,
    | keyof PurchasingState
    | keyof import("./treasury").TreasuryState
    | keyof import("./inventory").InventoryState
    | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
  >,
): Omit<
  BusinessState,
  | keyof import("./treasury").TreasuryState
  | keyof import("./inventory").InventoryState
  | keyof import("./fuel").FuelState | keyof import("./reporting").ReportingState | keyof import("./support").SupportState | keyof import("./administration").AdministrationState
> {
  return { ...old, ...seedPurchasing() };
}
export const purchasingSource = (c: PurchasingChange) =>
  "record" in c
    ? c.record.id
    : "expenseId" in c
      ? c.expenseId
      : "orderId" in c
        ? c.orderId
        : "paymentId" in c
          ? c.paymentId
          : c.sourceId;
export function projectPurchasing(s: PurchasingState & Partial<FuelState>) {
  const b = s.purchasingBase,
    suppliers = [...b.suppliers],
    expenses = [...b.expenses],
    orders = [...b.orders],
    receipts = [...b.receipts],
    invoices = [...b.invoices],
    payments = [...b.payments];
  for (const { change: c } of s.purchasingEvents) {
    if (c.kind === "supplier-save") {
      const i = suppliers.findIndex((x) => x.id === c.record.id);
      if (i < 0) suppliers.push(c.record);
      else suppliers[i] = c.record;
    }
    if (c.kind === "expense-create") expenses.push(c.record);
    if (c.kind === "order-save") {
      const i = orders.findIndex((x) => x.id === c.record.id);
      if (i < 0) orders.push(c.record);
      else orders[i] = c.record;
    }
    if (c.kind === "goods-receive") receipts.push(c.record);
    if (c.kind === "invoice-record") invoices.push(c.record);
    if (c.kind === "supplier-payment-create") payments.push(c.record);
  }
  const fuel = fuelPurchaseSources(s);
  return {
    suppliers,
    expenses,
    orders: [...orders, ...fuel.orders],
    receipts: [...receipts, ...fuel.receipts],
    invoices: [...invoices, ...fuel.invoices],
    payments: [...payments, ...fuel.payments],
  };
}
const norm = (v: string) => v.trim().replace(/\s+/g, " ").toLowerCase();
const uint = (v: number) => Number.isSafeInteger(v) && v >= 0;
const positive = (v: number) => uint(v) && v > 0;
export const orderTotal = (o: PurchaseOrder) =>
  o.lines.reduce((n, l) => n + l.quantity * l.unitPesewas, 0);
export function purchaseQuantities(
  s: PurchasingState & Partial<FuelState>,
  id: string,
  lineId: string,
) {
  const p = projectPurchasing(s),
    line = p.orders
      .find((x) => x.id === id)
      ?.lines.find((l) => l.id === lineId),
    rows = p.receipts
      .filter((r) => r.orderId === id)
      .flatMap((r) => r.lines)
      .filter((l) => l.lineId === lineId),
    scale = line?.unit === "litres" ? 1000 : 1,
    exact = (n: number) => (scale === 1000 ? parseLitres(String(n)) : n),
    deliveredUnits = rows.reduce((n, l) => n + exact(l.delivered), 0),
    rejectedUnits = rows.reduce((n, l) => n + exact(l.rejected), 0),
    delivered = deliveredUnits / scale,
    rejected = rejectedUnits / scale;
  return {
    ordered: line?.quantity ?? 0,
    delivered,
    rejected,
    accepted: (deliveredUnits - rejectedUnits) / scale,
    undelivered: (exact(line?.quantity ?? 0) - deliveredUnits) / scale,
  };
}
export function purchaseState(
  s: PurchasingState & Partial<FuelState>,
  id: string,
) {
  const order = projectPurchasing(s).orders.find((x) => x.id === id);
  if (!order) return "Unknown";
  const actions = s.purchasingEvents.filter(
    (e) => "orderId" in e.change && e.change.orderId === id,
  );
  if (actions.some((e) => e.change.kind === "order-cancel")) return "Cancelled";
  const quantities = order.lines.map((l) => purchaseQuantities(s, id, l.id));
  if (quantities.some((q) => q.delivered > 0))
    return quantities.every((q) => q.undelivered === 0)
      ? "Fully received"
      : "Partially received";
  if (
    id === "PO-BIN-DEMO-01" ||
    id === FUEL_STUDY_ORDER ||
    actions.some((e) => e.change.kind === "order-approve")
  )
    return "Approved · test-only";
  if (actions.some((e) => e.change.kind === "order-submit")) return "Submitted";
  return "Draft";
}
export function supplierPaymentState(
  s: PurchasingState & Partial<FuelState>,
  id: string,
) {
  const initial =
    projectPurchasing(s).payments.find((p) => p.id === id)?.initial ??
    "Unknown";
  const event = s.purchasingEvents
    .filter((e) => "paymentId" in e.change && e.change.paymentId === id)
    .at(-1)?.change.kind;
  return event === "supplier-payment-confirm"
    ? "confirmed"
    : (event?.replace("supplier-payment-", "") ?? initial.toLowerCase());
}
export function payable(
  s: PurchasingState & Partial<FuelState>,
  invoiceId: string,
) {
  const p = projectPurchasing(s),
    i = p.invoices.find((i) => i.id === invoiceId),
    paid = p.payments
      .filter(
        (x) =>
          x.invoiceId === invoiceId &&
          supplierPaymentState(s, x.id) === "confirmed",
      )
      .reduce((n, x) => n + x.amountPesewas, 0),
    held = p.payments
      .filter(
        (x) =>
          x.invoiceId === invoiceId &&
          ["pending", "process", "uncertain"].includes(
            supplierPaymentState(s, x.id),
          ),
      )
      .reduce((n, x) => n + x.amountPesewas, 0);
  return {
    verified: !!i?.verified && !i.disputed,
    amount: i?.amountPesewas ?? 0,
    paid,
    outstanding: (i?.amountPesewas ?? 0) - paid,
    held,
  };
}
export function supplierPaymentProof(
  s: PurchasingState & Partial<FuelState>,
  id: string,
) {
  const confirmation = s.purchasingEvents.find(
    (e) =>
      e.change.kind === "supplier-payment-confirm" && e.change.paymentId === id,
  )?.change;
  return confirmation?.kind === "supplier-payment-confirm"
    ? confirmation.evidenceId
    : (projectPurchasing(s).payments.find((p) => p.id === id)?.evidenceRef ??
        null);
}
export function expenseView(s: PurchasingState, id: string) {
  const e = projectPurchasing(s).expenses.find((x) => x.id === id);
  if (!e) return undefined;
  const adjusted = s.purchasingEvents
    .filter(
      (x) => x.change.kind === "expense-adjust" && x.change.expenseId === id,
    )
    .at(-1)?.change;
  const rawTreasury = (
      s as PurchasingState & Partial<import("./treasury").TreasuryState>
    ).treasuryEvents,
    treasuryEvents = Array.isArray(rawTreasury) ? rawTreasury : [];
  const current =
      adjusted?.kind === "expense-adjust"
        ? adjusted.amountPesewas
        : e.amountPesewas,
    basePaid = e.invoiceId
      ? payable(s, e.invoiceId).paid
      : s.purchasingBase.directPayments
          .filter((p) => p.expenseId === e.id)
          .reduce((n, p) => n + p.amountPesewas, 0),
    paid =
      basePaid +
      treasuryEvents
        .filter(
          (e) =>
            e?.change?.kind === "float-confirm" &&
            e.change.action === "Spending" &&
            e.change.expenseId === id,
        )
        .reduce(
          (n, e) =>
            n + ("amountPesewas" in e.change ? e.change.amountPesewas : 0),
          0,
        );
  return {
    ...e,
    current,
    paid,
    outstanding: current - paid,
    classification: "Pending O7 · provisional source cost",
  };
}
export function purchasingSummary(s: PurchasingState) {
  const p = projectPurchasing(s);
  return {
    provisional: p.expenses
      .filter((e) => e.status === "Accepted provisional")
      .reduce((n, e) => n + (expenseView(s, e.id)?.current ?? 0), 0),
    disputed: p.expenses
      .filter((e) => e.status === "Disputed")
      .reduce((n, e) => n + (expenseView(s, e.id)?.current ?? 0), 0),
    paid:
      p.payments
        .filter((p) => supplierPaymentState(s, p.id) === "confirmed")
        .reduce((n, p) => n + p.amountPesewas, 0) +
      s.purchasingBase.directPayments.reduce((n, p) => n + p.amountPesewas, 0),
    payables: p.invoices
      .filter((i) => i.verified && !i.disputed)
      .reduce((n, i) => n + payable(s, i.id).outstanding, 0),
  };
}
const dateOK = (v: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(Date.parse(v)) &&
  new Date(v).toISOString().slice(0, 10) === v;
export function purchasingProblems(
  s: BusinessState,
  c: PurchasingChange,
): string[] {
  const p = projectPurchasing(s),
    errors: string[] = [],
    id = purchasingSource(c);
  if (!c.note.trim()) errors.push("A specific reason/source note is required.");
  if (c.note.length > 2000)
    errors.push("Reason must be at most 2000 characters.");
  if ("record" in c && (!id.trim() || id.length > 150))
    errors.push("A valid stable record identity is required.");
  if (c.kind === "supplier-save") {
    const r = c.record,
      old = p.suppliers.find((x) => x.id === id);
    if (
      !r.name.trim() ||
      !r.reference.trim() ||
      !r.contact.trim() ||
      !r.location.trim() ||
      !r.category.trim() ||
      !/^\S+@\S+\.\S+$/.test(r.email)
    )
      errors.push(
        "Supplier name, reference, contact, valid email, location and category are required.",
      );
    if (
      p.suppliers.some(
        (x) =>
          x.id !== id &&
          (norm(x.reference) === norm(r.reference) ||
            norm(x.name) === norm(r.name)),
      )
    )
      errors.push("Duplicate supplier identity/name or reference.");
    if (old && old.reference !== r.reference)
      errors.push(
        "Retain the stable supplier reference while editing the profile.",
      );
  } else if (c.kind === "expense-create") {
    const r = c.record;
    if (
      p.expenses.some((e) => e.id === id) ||
      !r.description.trim() ||
      !positive(r.amountPesewas) ||
      !expenseCategories.includes(
        r.category as (typeof expenseCategories)[number],
      ) ||
      !r.evidenceRef.trim() ||
      !dateOK(r.sourceDate) ||
      !dateOK(r.recordedDate) ||
      (r.status !== "Draft" &&
        !(
          r.id === "EXP-FLOAT-120" &&
          r.status === "Accepted provisional" &&
          r.amountPesewas === 12000 &&
          r.evidenceRef === "B09-SPEND-120" &&
          r.category === "Waste disposal" &&
          r.employeeId === "EMP-007" &&
          r.invoiceId === null &&
          r.supplierId === null &&
          r.vehicleId === null
        ))
    )
      errors.push(
        "New expense needs unique identity, description, positive whole-pesewa amount, configured category, dates and supporting source; it remains a draft.",
      );
    if (
      r.supplierId &&
      !p.suppliers.some((x) => x.id === r.supplierId && x.status === "Active")
    )
      errors.push("Select an active supplier.");
    const inv = p.invoices.find((x) => x.id === r.invoiceId);
    if (
      r.invoiceId &&
      (!inv ||
        inv.supplierId !== r.supplierId ||
        inv.amountPesewas !== r.amountPesewas)
    )
      errors.push("Invoice, supplier and source amount must agree.");
    if (
      p.expenses.some(
        (x) =>
          (r.invoiceId && x.invoiceId === r.invoiceId) ||
          norm(x.evidenceRef) === norm(r.evidenceRef),
      )
    )
      errors.push(
        "This source invoice/evidence already has an expense record.",
      );
    if (
      p.invoices.some(
        (i) =>
          norm(i.evidenceRef) === norm(r.evidenceRef) && i.id !== r.invoiceId,
      )
    )
      errors.push(
        "Supporting invoice evidence must be linked to its original invoice; do not duplicate a source cost.",
      );
    if (r.vehicleId && !s.vehicles.some((v) => v.id === r.vehicleId))
      errors.push("Choose an existing vehicle identity.");
    if (r.employeeId && !s.employees.some((e) => e.id === r.employeeId))
      errors.push("Choose an existing employee identity.");
  } else if (c.kind === "expense-adjust") {
    const e = expenseView(s, c.expenseId),
      cases: Record<string, [string, number]> = {
        "APR-NET-180": ["EXP-NET-DEMO-01", 18000],
        "APR-REPAIR-430": ["EXP-REPAIR-DEMO-01", 43000],
        "APR-DISPOSAL-REVERSE": ["EXP-DISPOSAL-DEMO-01", 0],
      },
      a = cases[c.authorityId];
    if (
      !e ||
      e.status === "Draft" ||
      !uint(c.amountPesewas) ||
      c.amountPesewas < (e?.paid ?? 0) ||
      !a ||
      a[0] !== c.expenseId ||
      a[1] !== c.amountPesewas
    )
      errors.push(
        "A matching test-only correction case, accepted source and amount covering confirmed payments are required; O6/O7 remain unresolved.",
      );
    if (
      s.purchasingEvents.some(
        (e) =>
          e.change.kind === "expense-adjust" &&
          e.change.authorityId === c.authorityId,
      )
    )
      errors.push("This correction authority/effect was already accepted.");
  } else if (c.kind === "order-save") {
    const o = c.record,
      existing = p.orders.find((x) => x.id === id);
    if (existing && purchaseState(s, id) !== "Draft")
      errors.push(
        "Submitted or received order snapshots cannot be overwritten.",
      );
    if (
      !p.suppliers.some(
        (x) => x.id === o.supplierId && x.status === "Active",
      ) ||
      !o.reference.trim() ||
      !dateOK(o.date) ||
      !o.lines.length ||
      o.lines.length > 30
    )
      errors.push(
        "Active supplier, order reference/date and 1–30 lines are required.",
      );
    if (
      p.orders.some(
        (x) => x.id !== id && norm(x.reference) === norm(o.reference),
      )
    )
      errors.push("Duplicate order reference.");
    if (new Set(o.lines.map((l) => norm(l.id))).size !== o.lines.length)
      errors.push("Line identities must be unique.");
    for (const l of o.lines)
      if (
        !l.id.trim() ||
        !l.description.trim() ||
        !positive(l.quantity) ||
        !uint(l.unitPesewas) ||
        !uint(l.quantity * l.unitPesewas) ||
        !purchaseClasses.includes(l.classification) ||
        !["bins", "pieces", "litres", "service"].includes(l.unit) ||
        (l.classification === "Fuel" && l.unit !== "litres") ||
        (l.classification === "Company bin" && l.unit !== "bins") ||
        (l.classification === "Service" && l.unit !== "service")
      )
        errors.push(
          "Each line needs a description, whole positive quantity, consistent declared unit/class and nonnegative integer-pesewa price without overflow.",
        );
    if (!uint(orderTotal(o)))
      errors.push("Order total exceeds safe integer range.");
  } else if (
    c.kind === "order-submit" ||
    c.kind === "order-approve" ||
    c.kind === "order-cancel"
  ) {
    const o = p.orders.find((x) => x.id === id),
      state = purchaseState(s, id);
    if (!o) errors.push("Select a current order.");
    if (c.kind === "order-submit" && state !== "Draft")
      errors.push("Only a draft can be submitted once.");
    if (
      c.kind === "order-approve" &&
      (state !== "Submitted" ||
        !["PO-BIN-DEMO-02", "PO-FUEL-DEMO-01"].includes(id))
    )
      errors.push(
        "Only the labelled B08 test orders have case-specific mock approval; real authority remains unresolved.",
      );
    if (
      c.kind === "order-cancel" &&
      (!["Draft", "Submitted", "Approved · test-only"].includes(state) ||
        p.receipts.some((r) => r.orderId === id) ||
        p.invoices.some((i) => i.orderId === id))
    )
      errors.push(
        "Cancellation requires an unreceived, uninvoiced order; historical obligations are retained.",
      );
    if (
      o &&
      c.kind !== "order-cancel" &&
      p.suppliers.find((x) => x.id === o.supplierId)?.status !== "Active"
    )
      errors.push("Inactive supplier cannot receive new order approval.");
  } else if (c.kind === "goods-receive") {
    const r = c.record,
      o = p.orders.find((x) => x.id === r.orderId),
      state = purchaseState(s, r.orderId);
    if (
      !o ||
      o.supplierId !== r.supplierId ||
      !["Approved · test-only", "Partially received"].includes(state)
    )
      errors.push(
        "Receipt requires the correct supplier and an approved order with outstanding delivery.",
      );
    if (
      p.receipts.some(
        (x) => x.id === id || norm(x.evidenceRef) === norm(r.evidenceRef),
      )
    )
      errors.push(
        "Duplicate receipt identity/source; accepted quantities are not added again.",
      );
    if (
      !r.evidenceRef.trim() ||
      !r.inspection.trim() ||
      !r.lines.length ||
      new Set(r.lines.map((l) => l.lineId)).size !== r.lines.length
    )
      errors.push(
        "Unique lines, delivery evidence and inspection are required.",
      );
    for (const l of r.lines) {
      const ol = o?.lines.find((x) => x.id === l.lineId),
        q = purchaseQuantities(s, r.orderId, l.lineId);
      if (
        !ol ||
        ol.unit !== l.unit ||
        !positive(l.delivered) ||
        !uint(l.rejected) ||
        l.rejected > l.delivered ||
        l.delivered > q.undelivered
      )
        errors.push(
          "Exact order line/unit required; delivered must fit undelivered quantity, rejected must be within delivered.",
        );
    }
  } else if (c.kind === "invoice-record") {
    const r = c.record,
      o = p.orders.find((x) => x.id === r.orderId);
    if (
      p.invoices.some(
        (x) =>
          x.id === id ||
          (x.supplierId === r.supplierId &&
            norm(x.reference) === norm(r.reference)) ||
          norm(x.evidenceRef) === norm(r.evidenceRef),
      ) ||
      !p.suppliers.some((x) => x.id === r.supplierId) ||
      !positive(r.amountPesewas) ||
      !r.reference.trim() ||
      !r.evidenceRef.trim() ||
      !dateOK(r.date) ||
      r.verified ||
      r.disputed
    )
      errors.push(
        "Unique source invoice, supplier, positive amount, date and evidence are required; new invoice remains unverified.",
      );
    if (
      r.orderId &&
      (!o ||
        o.supplierId !== r.supplierId ||
        purchaseState(s, r.orderId) === "Cancelled")
    )
      errors.push("Invoice must refer to its own supplier/order.");
  } else if (c.kind === "supplier-payment-create") {
    const r = c.record,
      i = p.invoices.find((x) => x.id === r.invoiceId),
      v = payable(s, r.invoiceId);
    if (
      !i ||
      i.supplierId !== r.supplierId ||
      !v.verified ||
      r.initial !== "Pending" ||
      r.evidenceRef !== null ||
      !r.reference.trim() ||
      !positive(r.amountPesewas) ||
      r.amountPesewas > v.outstanding - v.held
    )
      errors.push(
        "Pending payment requires a verified supplier invoice and positive amount within its unreserved payable.",
      );
    if (
      p.payments.some(
        (x) => x.id === id || norm(x.reference) === norm(r.reference),
      )
    )
      errors.push("Duplicate supplier payment reference/identity.");
  } else if (c.kind.startsWith("supplier-payment-") && "paymentId" in c) {
    const payment = p.payments.find((x) => x.id === c.paymentId),
      state = supplierPaymentState(s, c.paymentId),
      v = payable(s, payment?.invoiceId ?? "");
    if (!payment || !v.verified || payment.amountPesewas > v.outstanding)
      errors.push("Current verified invoice and available payable required.");
    const otherHeld =
      v.held -
      (["pending", "process", "uncertain"].includes(state)
        ? (payment?.amountPesewas ?? 0)
        : 0);
    if (
      payment &&
      ["supplier-payment-process", "supplier-payment-confirm"].includes(
        c.kind,
      ) &&
      payment.amountPesewas > v.outstanding - otherHeld
    )
      errors.push(
        "Other active payment reservations leave insufficient available payable.",
      );
    if (
      c.kind === "supplier-payment-process" &&
      (!["pending", "fail"].includes(state) || c.paymentId !== "SPAY-TCW-02")
    )
      errors.push(
        "Processing needs the specific B08 test authority; uncertain/confirmed results cannot be blindly retried.",
      );
    if (
      (c.kind === "supplier-payment-fail" ||
        c.kind === "supplier-payment-uncertain") &&
      state !== "process"
    )
      errors.push(
        "Only current simulated processing can report failure/uncertainty.",
      );
    if (
      c.kind === "supplier-payment-confirm" &&
      (!["process", "uncertain"].includes(state) ||
        c.paymentId !== "SPAY-TCW-02" ||
        c.evidenceId !== "CONFIRM-TCW-1000-DEMO" ||
        payment?.amountPesewas !== 100000 ||
        payment?.invoiceId !== "INV-TCW-DEMO-01" ||
        payment?.supplierId !== "SUP-DEMO-01")
    )
      errors.push(
        "Separate exact test confirmation required; duplicate or mismatched payment cannot reduce payable.",
      );
  } else if (
    c.kind === "purchasing-note" &&
    ![
      ...p.expenses,
      ...p.orders,
      ...p.suppliers,
      ...p.invoices,
      ...p.payments,
    ].some((x) => x.id === c.sourceId)
  )
    errors.push("Choose an existing purchasing source.");
  return [...new Set(errors)];
}
export function applyPurchasingChange(
  s: BusinessState,
  change: PurchasingChange,
  meta: { id: string; time: string },
  actor: string,
): BusinessState {
  return {
    ...s,
    purchasingEvents: [
      ...s.purchasingEvents,
      { id: meta.id, time: meta.time, actor, change },
    ],
  };
}
// Runtime validation precedes typed replay. Unknown/malformed persisted commands never execute.
const string = (v: unknown): v is string =>
  typeof v === "string" && v.length < 20000;
const number = (v: unknown): v is number => typeof v === "number" && uint(v);
const nullableString = (v: unknown) => v === null || string(v);
const obj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
const array = (v: unknown, check: (v: unknown) => boolean) =>
  Array.isArray(v) && v.length <= 20000 && v.every(check);
function shape(v: unknown, fields: Record<string, (v: unknown) => boolean>) {
  return obj(v) && Object.entries(fields).every(([k, f]) => f(v[k]));
}
const supplierShape = (v: unknown) =>
  shape(v, {
    id: string,
    reference: string,
    name: string,
    contact: string,
    email: string,
    location: string,
    category: string,
    status: (v) => v === "Active" || v === "Inactive",
  });
const expenseShape = (v: unknown) =>
  shape(v, {
    id: string,
    description: string,
    category: string,
    amountPesewas: number,
    sourceDate: string,
    recordedDate: string,
    supplierId: nullableString,
    invoiceId: nullableString,
    evidenceRef: string,
    vehicleId: nullableString,
    employeeId: nullableString,
    status: (v) =>
      ["Draft", "Accepted provisional", "Disputed"].includes(String(v)),
  });
const lineShape = (v: unknown) =>
  shape(v, {
    id: string,
    description: string,
    classification: (v) => purchaseClasses.includes(v as PurchaseClass),
    unit: (v) => ["bins", "pieces", "litres", "service"].includes(String(v)),
    quantity: number,
    unitPesewas: number,
  });
const orderShape = (v: unknown) =>
  shape(v, {
    id: string,
    reference: string,
    supplierId: string,
    date: string,
    lines: (v) => array(v, lineShape),
    note: string,
  });
const receiptShape = (v: unknown) =>
  shape(v, {
    id: string,
    orderId: string,
    supplierId: string,
    evidenceRef: string,
    inspection: string,
    lines: (v) =>
      array(v, (l) =>
        shape(l, {
          lineId: string,
          unit: string,
          delivered: number,
          rejected: number,
        }),
      ),
  });
const invoiceShape = (v: unknown) =>
  shape(v, {
    id: string,
    supplierId: string,
    orderId: nullableString,
    reference: string,
    amountPesewas: number,
    date: string,
    evidenceRef: string,
    verified: (v) => typeof v === "boolean",
    disputed: (v) => typeof v === "boolean",
  });
const paymentShape = (v: unknown) =>
  shape(v, {
    id: string,
    supplierId: string,
    invoiceId: string,
    reference: string,
    amountPesewas: number,
    initial: (v) => v === "Pending" || v === "Confirmed",
    evidenceRef: nullableString,
  });
function changeShape(v: unknown): v is PurchasingChange {
  if (!obj(v) || !string(v.note)) return false;
  if (v.kind === "supplier-save") return supplierShape(v.record);
  if (v.kind === "expense-create") return expenseShape(v.record);
  if (v.kind === "expense-adjust")
    return shape(v, {
      expenseId: string,
      amountPesewas: number,
      authorityId: string,
    });
  if (v.kind === "order-save") return orderShape(v.record);
  if (
    ["order-submit", "order-approve", "order-cancel"].includes(String(v.kind))
  )
    return string(v.orderId);
  if (v.kind === "goods-receive") return receiptShape(v.record);
  if (v.kind === "invoice-record") return invoiceShape(v.record);
  if (v.kind === "supplier-payment-create") return paymentShape(v.record);
  if (
    [
      "supplier-payment-process",
      "supplier-payment-fail",
      "supplier-payment-uncertain",
    ].includes(String(v.kind))
  )
    return string(v.paymentId);
  if (v.kind === "supplier-payment-confirm")
    return shape(v, { paymentId: string, evidenceId: string });
  return v.kind === "purchasing-note" && string(v.sourceId);
}
export function validPurchasingHistory(value: BusinessState): boolean {
  const seed = seedPurchasing();
  if (
    JSON.stringify(value.purchasingBase) !==
      JSON.stringify(seed.purchasingBase) ||
    !Array.isArray(value.purchasingEvents) ||
    value.purchasingEvents.length > 20000 ||
    JSON.stringify(value.purchasingEvents[0]) !==
      JSON.stringify(seed.purchasingEvents[0])
  )
    return false;
  let previous: BusinessState = { ...value, purchasingEvents: [] };
  const seen = new Set<string>();
  for (const event of value.purchasingEvents) {
    if (
      !shape(event, {
        id: string,
        time: string,
        actor: string,
        change: changeShape,
      }) ||
      !event.id.trim() ||
      seen.has(event.id) ||
      Number.isNaN(Date.parse(event.time)) ||
      !event.actor.trim() ||
      (event.id !== "PUR-SEED-NET" && !value.acceptedIds.includes(event.id)) ||
      purchasingProblems(
        {
          ...previous,
          fuelEvents:
            value.fuelEvents?.filter(
              (e) =>
                value.acceptedIds.indexOf(e.id) <
                value.acceptedIds.indexOf(event.id),
            ) ?? [],
        },
        event.change,
      ).length
    )
      return false;
    seen.add(event.id);
    previous = {
      ...previous,
      purchasingEvents: [...previous.purchasingEvents, event],
    };
  }
  return true;
}
