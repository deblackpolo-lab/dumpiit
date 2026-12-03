import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { legacySnapshot } from "../src/test/legacy";
import {
  reduceBusiness,
  type FinanceChange,
  type Actor,
} from "@dumpiit/domain";
const output = path.resolve(
    evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ?? "../../docs/evidence/admin-frontend-acceptance-v02",
  ),
  key = "dumpiit.admin.synthetic.v1";
test.use({ storageState: { cookies: [], origins: [] } });
const requests = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const list: string[] = [];
  requests.set(page, list);
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:5173/") &&
      !r.url().startsWith("data:") &&
      !r.url().startsWith("blob:")
    )
      list.push(r.url());
  });
});
test.afterEach(({ page }) => expect(requests.get(page)).toEqual([]));
async function state(page: Page) {
  const raw = await page.evaluate((k) => localStorage.getItem(k), key);
  return raw ? JSON.parse(raw).business : seedBusiness();
}
async function shot(page: Page, name: string) {
  const modal = await page.getByRole("dialog").count();
  if (!modal)
    await page.evaluate(() => {
      document
        .querySelector<HTMLElement>("main")
        ?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  await capture(page, { path: path.join(output, name), fullPage: !modal });
}
async function accept(page: Page) {
  await page
    .getByLabel(
      "I reviewed this synthetic purchasing action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept mock change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function back(page: Page) {
  await page
    .getByRole("button", { name: "Back to record", exact: true })
    .click();
}
async function expenseForm(page: Page) {
  await page.goto("/expenses");
  await page.getByRole("button", { name: "Add expense", exact: true }).click();
  await page
    .getByLabel("Expense description", { exact: true })
    .fill("Synthetic workshop diagnostic");
  await page.getByLabel("Expense amount GH₵", { exact: true }).fill("12.34");
  await page
    .getByLabel("Expense category", { exact: true })
    .selectOption("Vehicle maintenance");
  await page
    .getByLabel("Expense supplier", { exact: true })
    .selectOption("SUP-DEMO-02");
  await page
    .getByLabel("Expense supporting evidence", { exact: true })
    .fill("WORKSHOP-NEW-EVIDENCE");
  await page
    .getByLabel("Related vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await page
    .getByLabel("Related employee", { exact: true })
    .selectOption("EMP-007");
  await page
    .getByLabel("Expense review reason", { exact: true })
    .fill("Synthetic diagnostic source; classification remains pending");
}
async function approveOrder(page: Page, id = "PO-BIN-DEMO-02") {
  await page.goto("/purchases/" + id);
  await page
    .getByLabel("Order action reason", { exact: true })
    .fill("B08 specific test-only approval; no operating policy");
  await page
    .getByRole("button", { name: "Review submission", exact: true })
    .click();
  await accept(page);
  await page
    .getByRole("button", { name: "Review test-only approval", exact: true })
    .click();
  await accept(page);
}
async function receiptForm(
  page: Page,
  delivered = "60",
  rejected = "5",
  evidence = "DELIVERY-60-5",
) {
  await page
    .getByRole("button", { name: "Record goods receipt", exact: true })
    .click();
  await page.getByLabel("Delivered BIN-02", { exact: true }).fill(delivered);
  await page.getByLabel("Rejected BIN-02", { exact: true }).fill(rejected);
  await page
    .getByLabel("Goods receipt evidence", { exact: true })
    .fill(evidence);
  await page
    .getByLabel("Inspection findings", { exact: true })
    .fill("Inspected count; rejected damage retained independently");
  await page
    .getByLabel("Receipt review note", { exact: true })
    .fill("Physical receipt study; no cost/payment/inventory posting");
}
async function paymentNote(page: Page) {
  await page
    .getByLabel("Payment review note INV-TCW-DEMO-01", { exact: true })
    .fill("B08 synthetic case; separate confirmation evidence required");
}
async function profile(page: Page, value: string) {
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption(value);
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
}
test("A/G: expense input validation, saved draft, vehicle/employee connection and refresh retain sources without payment", async ({
  page,
}) => {
  await expenseForm(page);
  await page.getByLabel("Expense amount GH₵", { exact: true }).fill("-1");
  await page
    .getByRole("button", { name: "Review expense draft", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Accept mock change" }),
  ).toBeDisabled();
  await expect(page.getByRole("alert")).toContainText("positive");
  await back(page);
  await page.getByLabel("Expense amount GH₵", { exact: true }).fill("12.34");
  await page
    .getByRole("button", { name: "Review expense draft", exact: true })
    .click();
  await accept(page);
  await expect(
    page.getByRole("button", { name: "Review supporting source", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Draft", { exact: true })).toBeVisible();
  const url = page.url(),
    s = await state(page),
    event = s.purchasingEvents.at(-1);
  expect(event.change.record.amountPesewas).toBe(1234);
  expect(s.purchasingBase.payments).toEqual(
    seedBusiness().purchasingBase.payments,
  );
  await shot(page, "A41-created-draft.png");
  await page
    .getByRole("button", { name: "Review supporting source", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("WORKSHOP-NEW-EVIDENCE");
  await shot(page, "A41-supporting-source.png");
  await page
    .getByRole("button", { name: "Close source preview", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByText("Synthetic workshop diagnostic", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Open vehicle GA-2418-24", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Related expense sources" }),
  ).toBeVisible();
  await page
    .getByRole("link", {
      name: event.change.record.id + " · Synthetic workshop diagnostic",
      exact: true,
    })
    .click();
  await page
    .getByRole("link", { name: "Open employee EMP-007", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Related expense sources" }),
  ).toBeVisible();
  await page.goto(url);
  await expect(
    page.getByRole("button", { name: "Review supporting source", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Draft", { exact: true })).toBeVisible();
});
test("B: supplier creation, duplicate validation, contact identity and inactive obligations retained", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/suppliers");
  await page.getByRole("button", { name: "Add supplier", exact: true }).click();
  for (const [label, value] of [
    ["reference", "TEMA-NEW"],
    ["name", "Tema Synthetic Supplies"],
    ["contact", "Esi Test"],
    ["email", "esi@supplies.example"],
    ["location", "Tema, Ghana"],
    ["category", "Consumables"],
  ])
    await page.getByLabel("Supplier " + label, { exact: true }).fill(value);
  await page
    .getByLabel("Supplier change reason", { exact: true })
    .fill("Create synthetic supplier");
  await page
    .getByRole("button", { name: "Review supplier profile", exact: true })
    .click();
  await accept(page);
  const url = page.url();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Tema Synthetic Supplies", exact: true }),
  ).toBeVisible();
  await page.goto("/suppliers");
  await page.getByRole("button", { name: "Add supplier", exact: true }).click();
  for (const [label, value] of [
    ["reference", " tema-new "],
    ["name", "Different Name"],
    ["contact", "Test"],
    ["email", "test@other.example"],
    ["location", "Tema"],
    ["category", "Supplies"],
  ])
    await page.getByLabel("Supplier " + label, { exact: true }).fill(value);
  await page
    .getByLabel("Supplier change reason", { exact: true })
    .fill("Duplicate study");
  await page
    .getByRole("button", { name: "Review supplier profile", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Duplicate supplier");
  await back(page);
  await page.goto("/suppliers/SUP-DEMO-01");
  await page
    .getByRole("button", { name: "Edit supplier profile", exact: true })
    .click();
  await page
    .getByLabel("Supplier name", { exact: true })
    .fill("Tema Container Works revised");
  await page
    .getByLabel("Supplier status", { exact: true })
    .selectOption("Inactive");
  await page
    .getByLabel("Supplier change reason", { exact: true })
    .fill("Retain unpaid obligation after status change");
  await page
    .getByRole("button", { name: "Review supplier profile", exact: true })
    .click();
  await accept(page);
  await expect(page.getByText("GH₵5,200.00", { exact: true })).toBeVisible();
  expect((await state(page)).purchasingBase.invoices[0].supplierId).toBe(
    "SUP-DEMO-01",
  );
  await shot(page, "A43-inactive-obligation-retained.png");
  await page.goto(url);
  await expect(
    page.getByRole("heading", { name: "Tema Synthetic Supplies", exact: true }),
  ).toBeVisible();
});
test("C: multi-line draft calculates 237.50, submits without invented approval or expense", async ({
  page,
}) => {
  await page.goto("/purchases/new");
  await page.getByLabel("Order reference", { exact: true }).fill("PO-NEW-TEST");
  await page
    .getByLabel("Order supplier", { exact: true })
    .selectOption("SUP-DEMO-03");
  await page
    .getByLabel("Item description 1", { exact: true })
    .fill("Washing brushes");
  await page
    .getByLabel("Item class 1", { exact: true })
    .selectOption("Consumable");
  await page.getByLabel("Quantity 1", { exact: true }).fill("3");
  await page.getByLabel("Unit price GH₵ 1", { exact: true }).fill("12.50");
  await page
    .getByRole("button", { name: "Add order line", exact: true })
    .click();
  await page
    .getByLabel("Item description 2", { exact: true })
    .fill("Reusable office equipment");
  await page
    .getByLabel("Item class 2", { exact: true })
    .selectOption("Reusable asset");
  await page.getByLabel("Quantity 2", { exact: true }).fill("2");
  await page.getByLabel("Unit price GH₵ 2", { exact: true }).fill("100.00");
  await expect(
    page.getByText("Order total GH₵237.50", { exact: true }),
  ).toBeVisible();
  await page
    .getByLabel("Order review note", { exact: true })
    .fill("Two-line synthetic order");
  await page
    .getByRole("button", { name: "Review order draft", exact: true })
    .click();
  await accept(page);
  const before = await state(page);
  expect(before.purchasingBase.receipts).toEqual(
    seedBusiness().purchasingBase.receipts,
  );
  await page
    .getByLabel("Order action reason", { exact: true })
    .fill("Submit; authority unresolved");
  await page
    .getByRole("button", { name: "Review submission", exact: true })
    .click();
  await accept(page);
  await expect(page.getByText("Submitted", { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Review test-only approval", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("case-specific");
  await expect(
    page.getByRole("button", { name: "Accept mock change" }),
  ).toBeDisabled();
  await back(page);
  await shot(page, "A45-multiline-submitted.png");
  await page.reload();
  await expect(page.getByText("Submitted", { exact: true })).toBeVisible();
});
test("D: inspected partial receipt is 60 delivered,5 rejected,55 accepted,40 undelivered; duplicate and overreceipt rejected", async ({
  page,
}) => {
  test.setTimeout(120000);
  await approveOrder(page);
  const old = await state(page);
  await receiptForm(page);
  await page
    .getByRole("button", { name: "Review goods receipt", exact: true })
    .click();
  await expect(
    page.getByText(/60 bins delivered − 5 rejected = 55 accepted/),
  ).toBeVisible();
  await accept(page);
  const row = page
    .getByRole("region", { name: "Purchase quantities" })
    .locator("tbody tr");
  await expect(row.locator("td")).toHaveText([
    /receiving study/,
    "100",
    "60",
    "5",
    "55",
    "40",
    "GH₵12,000.00",
  ]);
  await shot(page, "A45-partial60-rejected5-accepted55.png");
  const current = await state(page);
  for (const k of [
    "physicalBins",
    "binMovements",
    "financialPayments",
    "financialEvents",
    "entitlements",
  ])
    expect(current[k]).toEqual(old[k]);
  expect(current.purchasingBase.invoices).toEqual(old.purchasingBase.invoices);
  await page
    .getByRole("button", {
      name: "Recheck same receipt DELIVERY-60-5",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("Duplicate receipt");
  await expect(
    page.getByRole("button", { name: "Accept mock change" }),
  ).toBeDisabled();
  await shot(page, "A45-duplicate-receipt-rejected.png");
  await back(page);
  await page.reload();
  await receiptForm(page, "41", "0", "DELIVERY-OVER");
  await page
    .getByRole("button", { name: "Review goods receipt", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("undelivered");
  await back(page);
  await page.getByLabel("Delivered BIN-02", { exact: true }).fill("40");
  await page
    .getByLabel("Goods receipt evidence", { exact: true })
    .fill("DELIVERY-REMAINING-40");
  await page
    .getByRole("button", { name: "Review goods receipt", exact: true })
    .click();
  await accept(page);
  await expect(row.locator("td")).toHaveText([
    /receiving study/,
    "100",
    "100",
    "5",
    "95",
    "0",
    "GH₵12,000.00",
  ]);
  await expect(page.getByText("Fully received", { exact: true })).toBeVisible();
});
test("E: 7200 invoice less confirmed2000 leaves5200 and duplicate2000 cannot reduce it again", async ({
  page,
}) => {
  await page.goto("/suppliers/SUP-DEMO-01");
  await expect(page.getByText("GH₵7,200.00", { exact: true })).toBeVisible();
  await expect(page.getByText("GH₵2,000.00", { exact: true })).toBeVisible();
  await expect(page.getByText("GH₵5,200.00", { exact: true })).toBeVisible();
  await paymentNote(page);
  await page
    .getByRole("button", {
      name: "Review payment confirmation SPAY-TCW-01",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("duplicate");
  await expect(
    page.getByRole("button", { name: "Accept mock change" }),
  ).toBeDisabled();
  await shot(page, "A43-duplicate2000-payment-rejected.png");
  await back(page);
  await expect(page.getByText("GH₵5,200.00", { exact: true })).toBeVisible();
});
test("H: failed and uncertain supplier payments retain payable; supported confirmation reduces it once", async ({
  page,
}) => {
  await page.goto("/suppliers/SUP-DEMO-01");
  await paymentNote(page);
  for (const action of [
    "Simulate processing",
    "Record failed result",
    "Simulate processing",
    "Record uncertain result",
  ]) {
    await page
      .getByRole("button", { name: action + " SPAY-TCW-02", exact: true })
      .click();
    await accept(page);
  }
  await expect(page.getByText("GH₵5,200.00", { exact: true })).toBeVisible();
  await page
    .getByRole("button", {
      name: "Simulate processing SPAY-TCW-02",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("blindly retried");
  await shot(page, "A43-uncertain-no-blind-retry.png");
  await back(page);
  const old = await state(page);
  await page
    .getByRole("button", {
      name: "Review payment confirmation SPAY-TCW-02",
      exact: true,
    })
    .click();
  await accept(page);
  await expect(page.getByText("GH₵4,200.00", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("GH₵4,200.00", { exact: true })).toBeVisible();
  expect((await state(page)).financialPayments).toEqual(old.financialPayments);
  await expect(
    page.getByText("Confirmed source CONFIRM-TCW-1000-DEMO", { exact: true }),
  ).toBeVisible();
  await shot(page, "A43-confirmed3000-outstanding4200.png");
});
test("F: correction keeps450 original and430 current without changing invoice or paid150", async ({
  page,
}) => {
  await page.goto("/expenses/EXP-REPAIR-DEMO-01");
  await page
    .getByLabel("Correction reason", { exact: true })
    .fill("Specific test correction evidence; invoice remains separate");
  await page
    .getByRole("button", { name: "Review expense correction", exact: true })
    .click();
  await accept(page);
  const card = page
    .getByRole("heading", { name: "EXP-REPAIR-DEMO-01", exact: true })
    .locator("..");
  await expect(card.getByText("GH₵450.00", { exact: true })).toBeVisible();
  await expect(card.getByText("GH₵430.00", { exact: true })).toBeVisible();
  await expect(card.getByText("GH₵150.00", { exact: true })).toBeVisible();
  await expect(card.getByText("GH₵300.00", { exact: true })).toBeVisible();
  await shot(page, "A41-correction-original450-current430.png");
  await page.reload();
  await page
    .getByLabel("Correction reason", { exact: true })
    .fill("Repeat effect");
  await page
    .getByRole("button", { name: "Review expense correction", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("already accepted");
  await back(page);
});
test("H: failed receipt save keeps quantities; same reviewed draft retries safely", async ({
  page,
}) => {
  await approveOrder(page);
  await receiptForm(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page
    .getByRole("button", { name: "Review goods receipt", exact: true })
    .click();
  await page
    .getByLabel(
      "I reviewed this synthetic purchasing action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept mock change", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  expect(
    (await state(page)).purchasingEvents.filter(
      (e: { change: { kind: string } }) => e.change.kind === "goods-receive",
    ),
  ).toHaveLength(0);
  await shot(page, "A45-failed-receipt-no-effect.png");
  await page
    .getByRole("button", { name: "Accept mock change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(
    (await state(page)).purchasingEvents.filter(
      (e: { change: { kind: string } }) => e.change.kind === "goods-receive",
    ),
  ).toHaveLength(1);
});
test("new supplier invoice remains unverified; source duplication and inconsistent supplier prevented", async ({
  page,
}) => {
  await page.goto("/purchases/PO-BIN-DEMO-02");
  await page
    .getByLabel("Invoice reference", { exact: true })
    .fill("TCW-NEW-55");
  await page.getByLabel("Invoice amount GH₵", { exact: true }).fill("6600.00");
  await page
    .getByLabel("Invoice evidence", { exact: true })
    .fill("INVOICE-NEW-55");
  await page
    .getByLabel("Invoice reason", { exact: true })
    .fill("Unverified invoice evidence; no approved authority");
  await page
    .getByRole("button", { name: "Review unverified invoice", exact: true })
    .click();
  await accept(page);
  await expect(
    page.getByText("Unverified · GH₵6,600.00", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Verification unresolved", { exact: true }),
  ).toBeVisible();
  expect((await state(page)).financialPayments).toEqual(
    seedBusiness().financialPayments,
  );
  await shot(page, "A45-unverified-invoice-no-payment.png");
});
test("fuel receipt uses measured litres without issuing or consuming fuel or making usable stock", async ({
  page,
}) => {
  await approveOrder(page, "PO-FUEL-DEMO-01");
  const old = await state(page);
  await page
    .getByRole("button", { name: "Record goods receipt", exact: true })
    .click();
  await page.getByLabel("Delivered FUEL-01", { exact: true }).fill("40");
  await page
    .getByLabel("Goods receipt evidence", { exact: true })
    .fill("MEASURED-FUEL-40L");
  await page
    .getByLabel("Inspection findings", { exact: true })
    .fill("40 measured litres; future office-fuel handoff");
  await page
    .getByLabel("Receipt review note", { exact: true })
    .fill("No stock ledger, issue, consumption or expense effect");
  await page
    .getByRole("button", { name: "Review goods receipt", exact: true })
    .click();
  await accept(page);
  const s = await state(page);
  expect(s.fuelReferences).toEqual(old.fuelReferences);
  expect(s.physicalBins).toEqual(old.physicalBins);
  expect(s.purchasingBase.payments).toEqual(old.purchasingBase.payments);
  await shot(page, "A45-fuel40L-receipt-only.png");
});
test("read-only and capability loss cannot accept purchasing actions", async ({
  page,
}) => {
  await page.goto("/expenses/EXP-REPAIR-DEMO-01");
  await page
    .getByLabel("Correction reason", { exact: true })
    .fill("Permission changed after selection");
  await profile(page, "read-only");
  await page
    .getByRole("button", { name: "Review expense correction", exact: true })
    .click();
  await page
    .getByLabel(
      "I reviewed this synthetic purchasing action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept mock change", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("not authorised");
  expect((await state(page)).purchasingEvents).toEqual(
    seedBusiness().purchasingEvents,
  );
  await shot(page, "A41-permission-denied.png");
});
test("I: schema6 retains accepted refund and custody without hydration write; action writes7 and reset is confirmed", async ({
  page,
}) => {
  let source = seedBusiness();
  const actor: Actor = {
    id: "staff@example.test",
    active: true,
    permissions: ["finance-read", "refund-approve", "refund-process"],
  };
  const changes: FinanceChange[] = [
    {
      kind: "refund-approve",
      refundId: "RF-DEMO-01",
      amountPesewas: 700,
      authorityId: "APR-DEMO-07",
      note: "Retained prior accepted refund",
    },
    { kind: "refund-process", refundId: "RF-DEMO-01", note: "Prior process" },
    {
      kind: "refund-confirm",
      refundId: "RF-DEMO-01",
      evidenceId: "CONFIRM-RF-DEMO-01",
      note: "Prior confirmation",
    },
  ];
  for (const [index, change] of changes.entries()) {
    const out = reduceBusiness(
      source,
      {
        type: "finance",
        change,
        reviewed: true,
        id: "MIG-FIN-" + index,
        expectedRevision: source.revision,
        time: "2027-02-16T10:30:00Z",
      },
      actor,
    );
    expect(out.result.ok).toBe(true);
    source = out.state;
  }
  const old = legacySnapshot(source, 6),
    raw = JSON.stringify({
      version: 6,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
  await page.goto("/expenses");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await expenseForm(page);
  await page
    .getByRole("button", { name: "Review expense draft", exact: true })
    .click();
  await accept(page);
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).version,
      key,
    ),
  ).toBe(14);
  const s = await state(page);
  for (const k of [
    "financialEvents",
    "refundRequests",
    "settlementItems",
    "binMovements",
    "entitlements",
    "vehicles",
    "bookings",
  ])
    expect(s[k]).toEqual(old[k as keyof typeof old]);
  await page.reload();
  await expect(
    page.getByText("Synthetic workshop diagnostic", { exact: true }),
  ).toBeVisible();
  const retained = await page.evaluate((k) => localStorage.getItem(k), key);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(
    retained,
  );
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect(await state(page)).toEqual(seedBusiness());
});
test("screens, filters, navigation and compact tables render at1024 and390 without page overflow or exceptions", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [id, route] of [
    ["A40", "/expenses"],
    ["A41", "/expenses/EXP-REPAIR-DEMO-01"],
    ["A42", "/suppliers"],
    ["A43", "/suppliers/SUP-DEMO-01"],
    ["A44", "/purchases"],
    ["A45", "/purchases/PO-BIN-DEMO-02"],
  ])
    for (const width of [1024, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect(page.locator("main h1")).toHaveCount(1);
      await expect(
        page.getByRole("heading", { name: "Page unavailable", exact: true }),
      ).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      await shot(page, id + "-" + width + ".png");
      const region = page.locator(".table-scroll").first();
      if (await region.count()) {
        await region.focus();
        await expect(region.locator("th").last()).toHaveCSS(
          "position",
          "static",
        );
        await region.evaluate((el) => (el.scrollLeft = el.scrollWidth));
        const bounds = await region.boundingBox(),
          cell = await region
            .locator("tbody tr")
            .first()
            .locator("td")
            .last()
            .boundingBox();
        expect(cell!.x).toBeGreaterThanOrEqual(bounds!.x);
        expect(cell!.x + cell!.width).toBeLessThanOrEqual(
          bounds!.x + bounds!.width + 1,
        );
        if (width === 390) {
          await region.scrollIntoViewIfNeeded();
          await capture(page, {
            path: path.join(output, id + "-390-scrolled.png"),
            fullPage: false,
          });
        }
      }
    }
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/expenses?status=Draft");
  await expect(
    page.getByText("No matching expenses.", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Clear filters", exact: true })
    .click();
  await expect(page).toHaveURL(/\/expenses$/);
  await expect(page.getByLabel("Record status", { exact: true })).toHaveValue("");
  await expect(page.locator("tbody tr")).toHaveCount(4);
  await page
    .getByLabel("Find purchasing records", { exact: true })
    .fill("internet");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page.goto("/suppliers?status=Inactive");
  await expect(
    page.getByText("No matching suppliers.", { exact: true }),
  ).toBeVisible();
  await page.goto("/purchases?supplier=SUP-DEMO-04");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  expect(errors).toEqual([]);
});



