import { describe, it, expect } from "vitest";
import { seedBusiness } from "../data/seed";
import { legacySnapshot } from "./legacy";
import { createWorkspaceStore } from "../data/store";
import {
  decodeDemo,
  encodeDemo,
  validBusiness,
  DEMO_KEY,
} from "../data/persistence";
import {
  projectPurchasing,
  purchasingSummary,
  payable,
  purchaseQuantities,
  purchaseState,
  expenseView,
  supplierPaymentState,
  supplierPaymentProof,
  orderTotal,
  reduceBusiness,
  type BusinessState,
  type PurchasingChange,
  type Command,
  type Actor,
  type Supplier,
  type Expense,
  type PurchaseOrder,
  type GoodsReceipt,
} from "@dumpiit/domain";
const actor: Actor = {
  id: "staff@example.test",
  active: true,
  permissions: [
    "read",
    "finance-read",
    "purchasing-write",
    "purchasing-approve",
    "supplier-pay",
  ],
};
let serial = 0;
const command = (
  s: BusinessState,
  change: PurchasingChange,
): Extract<Command, { type: "purchasing" }> => ({
  id: "PURTEST-" + ++serial,
  type: "purchasing",
  change,
  reviewed: true,
  expectedRevision: s.revision,
  time: "2027-02-17T10:40:00Z",
});
function accept(s: BusinessState, c: PurchasingChange) {
  const out = reduceBusiness(s, command(s, c), actor);
  expect(out.result.ok, out.result.message).toBe(true);
  expect(validBusiness(out.state)).toBe(true);
  return out.state;
}
function blocked(s: BusinessState, c: PurchasingChange) {
  const out = reduceBusiness(s, command(s, c), actor);
  expect(out.result.ok).toBe(false);
  expect(out.state).toBe(s);
  return out;
}
const supplier: Supplier = {
  id: "SUP-NEW",
  reference: "NEW-REF",
  name: "Tema Supplies Study",
  contact: "Esi Test",
  email: "esi@tema.example",
  location: "Tema, Ghana",
  category: "Supplies",
  status: "Active",
};
const expense: Expense = {
  id: "EXP-NEW",
  description: "Workshop source test",
  category: "Vehicle maintenance",
  amountPesewas: 1234,
  sourceDate: "2027-02-17",
  recordedDate: "2027-02-17",
  supplierId: "SUP-DEMO-02",
  invoiceId: null,
  evidenceRef: "SOURCE-NEW",
  vehicleId: "GA-2418-24",
  employeeId: "EMP-007",
  status: "Draft",
};
const order: PurchaseOrder = {
  id: "PO-NEW",
  reference: "NEW-ORDER",
  supplierId: "SUP-DEMO-03",
  date: "2027-02-17",
  note: "Synthetic multi-line draft",
  lines: [
    {
      id: "LINE1",
      description: "Washing brushes",
      classification: "Consumable",
      unit: "pieces",
      quantity: 3,
      unitPesewas: 1250,
    },
    {
      id: "LINE2",
      description: "Office equipment",
      classification: "Reusable asset",
      unit: "pieces",
      quantity: 2,
      unitPesewas: 10000,
    },
  ],
};
const receipt: GoodsReceipt = {
  id: "GR-NEW",
  orderId: "PO-BIN-DEMO-02",
  supplierId: "SUP-DEMO-01",
  evidenceRef: "DELIVERY-NEW",
  inspection: "60 inspected; five rejected for damage",
  lines: [{ lineId: "BIN-02", unit: "bins", delivered: 60, rejected: 5 }],
};
function approved(s = seedBusiness()) {
  s = accept(s, {
    kind: "order-submit",
    orderId: "PO-BIN-DEMO-02",
    note: "Submit specific B08 case",
  });
  return accept(s, {
    kind: "order-approve",
    orderId: "PO-BIN-DEMO-02",
    note: "APR-PO-DEMO-02 synthetic approval",
  });
}
const unchangedKeys = [
  "bookings",
  "financialPayments",
  "financialEvents",
  "refundRequests",
  "settlements",
  "settlementItems",
  "entitlements",
  "entitlementEvents",
  "binMovements",
  "physicalBins",
  "assignments",
  "payReferences",
  "maintenance",
  "vehicles",
  "pricingVersions",
] as const;
describe("A40–A45 purchasing sources and accepted events", () => {
  it("keeps payable fixture, receipts, provisional costs and payments distinct", () => {
    const s = seedBusiness();
    expect(validBusiness(s)).toBe(true);
    expect(payable(s, "INV-TCW-DEMO-01")).toMatchObject({
      amount: 720000,
      paid: 200000,
      outstanding: 520000,
    });
    expect(purchaseQuantities(s, "PO-BIN-DEMO-01", "BIN-01")).toMatchObject({
      delivered: 60,
      accepted: 60,
      undelivered: 40,
    });
    expect(purchaseQuantities(s, "PO-BIN-DEMO-02", "BIN-02").delivered).toBe(0);
    expect(expenseView(s, "EXP-NET-DEMO-01")).toMatchObject({
      amountPesewas: 20000,
      current: 18000,
      paid: 18000,
    });
    expect(purchasingSummary(s)).toEqual({
      provisional: 75000,
      disputed: 20000,
      paid: 233000,
      payables: 550000,
    });
  });
  it("creates reviewed draft expense with operational references and no money effect", () => {
    const old = seedBusiness(),
      s = accept(old, {
        kind: "expense-create",
        record: expense,
        note: "Retain workshop evidence",
      });
    expect(expenseView(s, expense.id)).toMatchObject({
      status: "Draft",
      paid: 0,
      current: 1234,
    });
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
    for (const k of unchangedKeys) expect(s[k]).toEqual(old[k]);
    expect(decodeDemo(encodeDemo(s))).toEqual(s);
  });
  it("rejects missing, negative/fractional amounts, invalid dates, sources and incorrect invoice relationship", () => {
    const s = seedBusiness();
    for (const update of [
      { description: "" },
      { amountPesewas: 0 },
      { amountPesewas: -1 },
      { amountPesewas: 0.5 },
      { sourceDate: "2027-02-30" },
      { evidenceRef: "" },
      { vehicleId: "WRONG" },
      { employeeId: "WRONG" },
      { invoiceId: "INV-TCW-DEMO-01" },
    ])
      blocked(s, {
        kind: "expense-create",
        record: { ...expense, ...update },
        note: "Test invalid source",
      });
  });
  it("prevents duplicated source expense through invoice or reused evidence", () => {
    let s = accept(seedBusiness(), {
      kind: "expense-create",
      record: expense,
      note: "First expense",
    });
    blocked(s, {
      kind: "expense-create",
      record: { ...expense, id: "EXP-OTHER" },
      note: "Duplicate evidence",
    });
    blocked(s, {
      kind: "expense-create",
      record: {
        ...expense,
        id: "EXP-OTHER",
        evidenceRef: "repair-receipt-demo.pdf",
      },
      note: "Unlinked known invoice evidence",
    });
    s = seedBusiness();
    blocked(s, {
      kind: "expense-create",
      record: {
        ...expense,
        id: "EXP-OTHER",
        invoiceId: "INV-REPAIR-DEMO-01",
        amountPesewas: 45000,
        evidenceRef: "OTHER",
      },
      note: "Invoice cost already represented",
    });
  });
  it("supplier edits retain stable identity and historical unpaid obligations on deactivation", () => {
    let s = accept(seedBusiness(), {
      kind: "supplier-save",
      record: supplier,
      note: "Create synthetic business",
    });
    blocked(s, {
      kind: "supplier-save",
      record: {
        ...supplier,
        id: "OTHER",
        reference: " new-ref ",
        name: "Different",
      },
      note: "Duplicate reference",
    });
    blocked(s, {
      kind: "supplier-save",
      record: {
        ...supplier,
        id: "OTHER",
        reference: "OTHER",
        name: " tema supplies study ",
      },
      note: "Duplicate name",
    });
    const original = projectPurchasing(s).suppliers[0];
    s = accept(s, {
      kind: "supplier-save",
      record: {
        ...original,
        name: "Tema Container Works revised",
        status: "Inactive",
      },
      note: "Reviewed contact/status change",
    });
    expect(payable(s, "INV-TCW-DEMO-01").outstanding).toBe(520000);
    expect(projectPurchasing(s).invoices[0].supplierId).toBe(original.id);
    blocked(s, {
      kind: "order-save",
      record: { ...order, supplierId: original.id },
      note: "Inactive new order",
    });
  });
  it("calculates multiple lines safely without confirming expense, stock, invoice or payment", () => {
    const old = seedBusiness(),
      s = accept(old, {
        kind: "order-save",
        record: order,
        note: "Save draft order",
      });
    expect(orderTotal(order)).toBe(23750);
    expect(purchaseState(s, order.id)).toBe("Draft");
    expect(projectPurchasing(s).receipts).toEqual(
      projectPurchasing(old).receipts,
    );
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
    expect(projectPurchasing(s).invoices).toEqual(
      projectPurchasing(old).invoices,
    );
  });
  it("rejects invalid quantities, prices, overflow, duplicate lines and mismatched units", () => {
    const s = seedBusiness();
    for (const change of [
      { quantity: 0 },
      { quantity: -1 },
      { quantity: 1.5 },
      { unitPesewas: -1 },
      { unitPesewas: 0.5 },
      { quantity: Number.MAX_SAFE_INTEGER, unitPesewas: 2 },
      { classification: "Fuel" as const, unit: "pieces" as const },
      { classification: "Company bin" as const, unit: "litres" as const },
    ])
      blocked(s, {
        kind: "order-save",
        record: { ...order, lines: [{ ...order.lines[0], ...change }] },
        note: "Bad line",
      });
    blocked(s, {
      kind: "order-save",
      record: { ...order, lines: [order.lines[0], order.lines[0]] },
      note: "Duplicate line",
    });
  });
  it("submits drafts but does not invent approval authority; cancellation preserves original history", () => {
    let s = accept(seedBusiness(), {
      kind: "order-save",
      record: order,
      note: "Draft",
    });
    s = accept(s, { kind: "order-submit", orderId: order.id, note: "Submit" });
    blocked(s, {
      kind: "order-approve",
      orderId: order.id,
      note: "No configured case",
    });
    blocked(s, {
      kind: "order-save",
      record: { ...order, lines: [] },
      note: "Overwrite accepted order",
    });
    s = accept(s, {
      kind: "order-cancel",
      orderId: order.id,
      note: "Cancel unreceived draft",
    });
    expect(purchaseState(s, order.id)).toBe("Cancelled");
    expect(projectPurchasing(s).orders.find((o) => o.id === order.id)).toEqual(
      order,
    );
    blocked(s, {
      kind: "order-cancel",
      orderId: "PO-BIN-DEMO-01",
      note: "Existing invoice/receipt",
    });
  });
  it("records 60 delivered, 5 rejected, 55 accepted and 40 undelivered once", () => {
    const old = approved();
    const s = accept(old, {
      kind: "goods-receive",
      record: receipt,
      note: "Inspected physical study",
    });
    expect(purchaseQuantities(s, receipt.orderId, "BIN-02")).toEqual({
      ordered: 100,
      delivered: 60,
      rejected: 5,
      accepted: 55,
      undelivered: 40,
    });
    blocked(s, {
      kind: "goods-receive",
      record: receipt,
      note: "Repeat exact receipt",
    });
    blocked(s, {
      kind: "goods-receive",
      record: { ...receipt, id: "OTHER", evidenceRef: " delivery-new " },
      note: "Repeat source different command",
    });
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
    for (const k of unchangedKeys) expect(s[k]).toEqual(old[k]);
  });
  it("accepts later 40 without erasing rejected follow-up or creating another payment/invoice", () => {
    let s = accept(approved(), {
      kind: "goods-receive",
      record: receipt,
      note: "First",
    });
    const p = projectPurchasing(s);
    s = accept(s, {
      kind: "goods-receive",
      record: {
        ...receipt,
        id: "GR-LATER",
        evidenceRef: "DELIVERY-LATER",
        lines: [{ lineId: "BIN-02", unit: "bins", delivered: 40, rejected: 0 }],
      },
      note: "Remaining delivery",
    });
    expect(purchaseQuantities(s, receipt.orderId, "BIN-02")).toEqual({
      ordered: 100,
      delivered: 100,
      rejected: 5,
      accepted: 95,
      undelivered: 0,
    });
    expect(purchaseState(s, receipt.orderId)).toBe("Fully received");
    expect(projectPurchasing(s).invoices).toEqual(p.invoices);
    expect(projectPurchasing(s).payments).toEqual(p.payments);
  });
  it("rejects receiving without approval, wrong supplier/unit/line, overdelivery and invalid rejection", () => {
    blocked(seedBusiness(), {
      kind: "goods-receive",
      record: receipt,
      note: "No approval",
    });
    const s = approved();
    for (const r of [
      { ...receipt, supplierId: "SUP-DEMO-02" },
      { ...receipt, lines: [{ ...receipt.lines[0], unit: "pieces" as const }] },
      { ...receipt, lines: [{ ...receipt.lines[0], lineId: "WRONG" }] },
      { ...receipt, lines: [{ ...receipt.lines[0], delivered: 101 }] },
      { ...receipt, lines: [{ ...receipt.lines[0], rejected: 61 }] },
      { ...receipt, inspection: "" },
    ])
      blocked(s, { kind: "goods-receive", record: r, note: "Invalid receipt" });
  });
  it("failed receipt/save has no quantity, expense, custody or persisted effect and can recover", () => {
    const s = approved(),
      c = command(s, {
        kind: "goods-receive",
        record: receipt,
        note: "Failed source",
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
    };
    const store = createWorkspaceStore(port),
      before = store.getSnapshot().business;
    expect(store.execute(c).ok).toBe(false);
    expect(store.getSnapshot().business).toBe(before);
    expect(port.raw).toBe(encodeDemo(s));
    expect(
      purchaseQuantities(accept(s, c.change), receipt.orderId, "BIN-02")
        .accepted,
    ).toBe(55);
  });
  it("retains traceable accepted expense correction and keeps invoice/payments separate", () => {
    const old = seedBusiness(),
      s = accept(old, {
        kind: "expense-adjust",
        expenseId: "EXP-REPAIR-DEMO-01",
        amountPesewas: 43000,
        authorityId: "APR-REPAIR-430",
        note: "Specific synthetic correction evidence",
      });
    expect(expenseView(s, "EXP-REPAIR-DEMO-01")).toMatchObject({
      amountPesewas: 45000,
      current: 43000,
      paid: 15000,
    });
    expect(payable(s, "INV-REPAIR-DEMO-01")).toEqual(
      payable(old, "INV-REPAIR-DEMO-01"),
    );
    expect(s.purchasingBase).toBe(old.purchasingBase);
    blocked(s, {
      kind: "expense-adjust",
      expenseId: "EXP-REPAIR-DEMO-01",
      amountPesewas: 43000,
      authorityId: "APR-REPAIR-430",
      note: "Repeat correction",
    });
    blocked(old, {
      kind: "expense-adjust",
      expenseId: "EXP-REPAIR-DEMO-01",
      amountPesewas: 42000,
      authorityId: "APR-REPAIR-430",
      note: "Wrong evidence amount",
    });
  });
  it("preserves 7200 less 2000 = 5200; pending payment has zero paid effect and duplicate confirmation fails", () => {
    const s = seedBusiness();
    expect(supplierPaymentState(s, "SPAY-TCW-02")).toBe("pending");
    blocked(s, {
      kind: "supplier-payment-confirm",
      paymentId: "SPAY-TCW-01",
      evidenceId: "CONFIRMED-TCW-2000-DEMO",
      note: "Repeat 2000",
    });
    expect(payable(s, "INV-TCW-DEMO-01").outstanding).toBe(520000);
  });
  it("failure permits specific retry, uncertainty blocks resend, exact confirmation affects payable once", () => {
    const old = seedBusiness();
    let s = accept(old, {
      kind: "supplier-payment-process",
      paymentId: "SPAY-TCW-02",
      note: "Test processing",
    });
    s = accept(s, {
      kind: "supplier-payment-fail",
      paymentId: "SPAY-TCW-02",
      note: "Explicit failure",
    });
    expect(payable(s, "INV-TCW-DEMO-01").paid).toBe(200000);
    s = accept(s, {
      kind: "supplier-payment-process",
      paymentId: "SPAY-TCW-02",
      note: "Retry same identity",
    });
    s = accept(s, {
      kind: "supplier-payment-uncertain",
      paymentId: "SPAY-TCW-02",
      note: "Uncertain; investigate",
    });
    blocked(s, {
      kind: "supplier-payment-process",
      paymentId: "SPAY-TCW-02",
      note: "Blind retry",
    });
    blocked(s, {
      kind: "supplier-payment-confirm",
      paymentId: "SPAY-TCW-02",
      evidenceId: "WRONG",
      note: "Wrong proof",
    });
    expect(payable(s, "INV-TCW-DEMO-01")).toMatchObject({
      paid: 200000,
      outstanding: 520000,
      held: 100000,
    });
    s = accept(s, {
      kind: "supplier-payment-confirm",
      paymentId: "SPAY-TCW-02",
      evidenceId: "CONFIRM-TCW-1000-DEMO",
      note: "Separate exact proof",
    });
    expect(supplierPaymentProof(s, "SPAY-TCW-02")).toBe(
      "CONFIRM-TCW-1000-DEMO",
    );
    expect(payable(s, "INV-TCW-DEMO-01")).toMatchObject({
      paid: 300000,
      outstanding: 420000,
    });
    blocked(s, {
      kind: "supplier-payment-confirm",
      paymentId: "SPAY-TCW-02",
      evidenceId: "CONFIRM-TCW-1000-DEMO",
      note: "Repeat",
    });
    expect(purchasingSummary(s).provisional).toBe(
      purchasingSummary(old).provisional,
    );
    for (const k of unchangedKeys) expect(s[k]).toEqual(old[k]);
  });
  it("payment reservations prevent overpay and duplicate sources; unknown authority cannot confirm", () => {
    let s = seedBusiness();
    const payment = {
      id: "SPAY-NEW",
      supplierId: "SUP-DEMO-01",
      invoiceId: "INV-TCW-DEMO-01",
      reference: "PAY-NEW",
      amountPesewas: 420000,
      initial: "Pending" as const,
      evidenceRef: null,
    };
    s = accept(s, {
      kind: "supplier-payment-create",
      record: payment,
      note: "Pending within available payable",
    });
    blocked(s, {
      kind: "supplier-payment-create",
      record: { ...payment, id: "OTHER", reference: "OTHER", amountPesewas: 1 },
      note: "Overreserved",
    });
    blocked(s, {
      kind: "supplier-payment-create",
      record: { ...payment, id: "OTHER", reference: " pay-new " },
      note: "Duplicate reference",
    });
    blocked(s, {
      kind: "supplier-payment-process",
      paymentId: payment.id,
      note: "No case authority",
    });
  });
  it("records new invoice as unverified without increasing confirmed payables or costs", () => {
    const old = approved(),
      s = accept(old, {
        kind: "invoice-record",
        record: {
          id: "INV-NEW",
          supplierId: "SUP-DEMO-01",
          orderId: "PO-BIN-DEMO-02",
          reference: "NEW-55",
          amountPesewas: 660000,
          date: "2027-02-17",
          evidenceRef: "INV-EV-55",
          verified: false,
          disputed: false,
        },
        note: "Evidence for later review",
      });
    expect(payable(s, "INV-NEW").verified).toBe(false);
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
    blocked(s, {
      kind: "supplier-payment-create",
      record: {
        id: "PAY-UNVERIFIED",
        supplierId: "SUP-DEMO-01",
        invoiceId: "INV-NEW",
        reference: "UNVERIFIED",
        amountPesewas: 1,
        initial: "Pending",
        evidenceRef: null,
      },
      note: "No verified invoice",
    });
  });
  it("requires current permissions, explicit review and revision; retries are idempotent", () => {
    const s = seedBusiness(),
      c = command(s, {
        kind: "expense-create",
        record: expense,
        note: "Review",
      });
    for (const permissions of [
      [],
      ["finance-read"],
      ["purchasing-write"],
    ] as Actor["permissions"][])
      expect(reduceBusiness(s, c, { ...actor, permissions }).state).toBe(s);
    expect(reduceBusiness(s, { ...c, reviewed: false }, actor).state).toBe(s);
    expect(
      reduceBusiness(s, { ...c, expectedRevision: 999 }, actor).state,
    ).toBe(s);
    const accepted = reduceBusiness(s, c, actor);
    expect(accepted.result.ok).toBe(true);
    expect(reduceBusiness(accepted.state, c, actor).result.duplicate).toBe(
      true,
    );
    expect(
      reduceBusiness(accepted.state, { ...c, id: "DIFFERENT" }, actor).result
        .ok,
    ).toBe(false);
  });
  it("migrates schema6 once without hydration writes and preserves all older accepted state", () => {
    const s = seedBusiness(),
      old = legacySnapshot(s, 6),
      raw = JSON.stringify({
        version: 6,
        dataset: "dumpiit-synthetic-demo",
        business: old,
      }),
      port = {
        raw,
        writes: 0,
        getItem() {
          return this.raw;
        },
        setItem(_key: string, value: string) {
          this.raw = value;
          this.writes++;
        },
      };
    const store = createWorkspaceStore(port);
    expect(port.writes).toBe(0);
    expect(store.getSnapshot().storageIssue).toBeNull();
    const migrated = store.getSnapshot().business;
    for (const k of Object.keys(old) as (keyof BusinessState)[])
      if (k === "acceptedIds")
        expect(
          migrated.acceptedIds.filter((id) => id !== "PUR-B09-SPEND-120"),
        ).toEqual(old.acceptedIds);
      else expect(migrated[k]).toEqual(old[k]);
    expect(migrated.purchasingEvents).toHaveLength(2);
    expect(
      store.execute(
        command(migrated, {
          kind: "expense-create",
          record: expense,
          note: "Save after migration",
        }),
      ).ok,
    ).toBe(true);
    expect(JSON.parse(port.raw).version).toBe(14);
    expect(decodeDemo(port.raw).purchasingEvents).toHaveLength(3);
    store.reset();
    expect(store.getSnapshot().business).toEqual(seedBusiness());
    expect(port.writes).toBe(2);
    expect(DEMO_KEY).toBe("dumpiit.admin.synthetic.v1");
  });
  it("rejects malformed, removed/repeated, mismatched or forged persisted purchasing history", () => {
    const s = accept(approved(), {
      kind: "goods-receive",
      record: receipt,
      note: "Accepted source",
    });
    for (const mutate of [
      (s: BusinessState) => {
        s.purchasingEvents = [];
      },
      (s: BusinessState) => {
        s.purchasingEvents = [
          ...s.purchasingEvents,
          s.purchasingEvents.at(-1)!,
        ];
      },
      (s: BusinessState) => {
        const event = s.purchasingEvents.at(-1)!;
        if (event.change.kind === "goods-receive")
          event.change.record.lines = [{ ...receipt.lines[0], delivered: 101 }];
      },
      (s: BusinessState) => {
        (s.purchasingBase as unknown as { suppliers: null }).suppliers = null;
      },
    ]) {
      const clone = structuredClone(s);
      mutate(clone);
      expect(validBusiness(clone)).toBe(false);
      expect(() => decodeDemo(encodeDemo(clone))).toThrow();
    }
    const legacy = legacySnapshot(s, 6) as BusinessState;
    legacy.purchasingEvents = s.purchasingEvents;
    expect(() =>
      decodeDemo(
        JSON.stringify({
          version: 6,
          dataset: "dumpiit-synthetic-demo",
          business: legacy,
        }),
      ),
    ).toThrow();
  });
  it("fuel receipt preserves measured litres without creating fuel stock/issue/consumption or company-bin identities", () => {
    let s = seedBusiness();
    s = accept(s, {
      kind: "order-submit",
      orderId: "PO-FUEL-DEMO-01",
      note: "Fuel source",
    });
    s = accept(s, {
      kind: "order-approve",
      orderId: "PO-FUEL-DEMO-01",
      note: "APR-PO-FUEL-01",
    });
    const old = s;
    s = accept(s, {
      kind: "goods-receive",
      record: {
        id: "GR-FUEL",
        orderId: "PO-FUEL-DEMO-01",
        supplierId: "SUP-DEMO-04",
        evidenceRef: "MEASURED-40L",
        inspection: "40 measured litres; stock handoff remains future",
        lines: [
          { lineId: "FUEL-01", unit: "litres", delivered: 40, rejected: 0 },
        ],
      },
      note: "Measured synthetic receipt",
    });
    expect(s.fuelReferences).toEqual(old.fuelReferences);
    expect(s.physicalBins).toEqual(old.physicalBins);
    expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
  });
});

