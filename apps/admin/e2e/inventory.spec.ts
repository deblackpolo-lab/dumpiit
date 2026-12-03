import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { legacySnapshot } from "../src/test/legacy";
import {
  stockBalance,
  inventoryRecords,
  inventoryLedger,
  countState,
  companyAssets,
  companyMoney,
  purchasingSummary,
  binView,
  type BusinessState,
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
async function state(page: Page): Promise<BusinessState> {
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
      "I reviewed this synthetic inventory action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept inventory change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function back(page: Page) {
  await page
    .getByRole("button", { name: "Back to source", exact: true })
    .click();
}
async function purchasingAccept(page: Page) {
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
async function proposal(
  page: Page,
  id: string,
  type = "Issue",
  item = "DET-001",
  quantity = "4",
  condition = "Usable",
  issue = "",
) {
  await page.goto("/stock-movements?new=" + type + "&item=" + item);
  await page.getByLabel("Movement reference", { exact: true }).fill(id);
  await page
    .getByLabel("Movement quantity (whole units)", { exact: true })
    .fill(quantity);
  if (type === "Return")
    await page
      .getByLabel("Original accepted issue", { exact: true })
      .selectOption(issue);
  if (type === "Transfer")
    await page
      .getByLabel("Movement destination location", { exact: true })
      .selectOption("ST-DEP");
  await page
    .getByLabel("Returned or issued condition", { exact: true })
    .selectOption(condition);
  await page
    .getByLabel("Movement supporting evidence", { exact: true })
    .fill("INSPECT-" + id);
  await page
    .getByLabel("Movement reason", { exact: true })
    .fill("Synthetic source movement; no cost or consumption claim");
  await page
    .getByRole("button", { name: "Review pending movement", exact: true })
    .click();
}
async function outcome(page: Page, id: string, label = "Confirm movement") {
  await page
    .getByLabel("Movement outcome evidence " + id, { exact: true })
    .fill(
      (label === "Confirm movement" ? "ACCEPT-" : "OUTCOME-" + label + "-") +
        id,
    );
  await page
    .getByLabel("Movement outcome reason " + id, { exact: true })
    .fill("Separate synthetic physical evidence; same movement identity");
  await page
    .getByRole("button", { name: label + " " + id, exact: true })
    .click();
}
async function issue(page: Page, id = "ISS-4") {
  await proposal(page, id);
  await accept(page);
  await outcome(page, id);
  await accept(page);
}
async function count(page: Page, id = "COUNT-38", physical = "38") {
  await page.goto("/stock-counts");
  await page.getByLabel("Count reference", { exact: true }).fill(id);
  await page
    .getByRole("button", { name: "Capture recorded snapshot", exact: true })
    .click();
  await page
    .getByLabel("Physical count LIN-001", { exact: true })
    .fill(physical);
  await page
    .getByLabel("Count investigation reason", { exact: true })
    .fill("Compare measured38 to recorded40; variance only");
  await page
    .getByRole("button", { name: "Review saved count draft", exact: true })
    .click();
  await accept(page);
  await page
    .getByLabel("Count review reason " + id, { exact: true })
    .fill("Review source investigation; no automatic financial loss");
}
async function incident(page: Page, id = "INC-PW") {
  await page.goto("/incidents?target=Equipment&asset=PW-001");
  await page.getByLabel("Incident reference", { exact: true }).fill(id);
  await page
    .getByLabel("Incident description", { exact: true })
    .fill("Synthetic damaged pressure washer; preserve custody");
  await page
    .getByLabel("Incident supporting evidence", { exact: true })
    .fill("DAMAGE-REF");
  await page
    .getByLabel("Proposed incident remedy", { exact: true })
    .fill("Inspect and repair separately; no liability decision");
  await page
    .getByLabel("Incident report reason", { exact: true })
    .fill("Physical incident only; O2/O7 remain unresolved");
}
test("A/I: A45 accepted55 contributes once to reusable-bin intake, with rejected5,undelivered40 and no new financial effect", async ({
  page,
}) => {
  await page.goto("/purchases/PO-BIN-DEMO-02");
  const old = await state(page);
  await page
    .getByLabel("Order action reason", { exact: true })
    .fill("Specific B08 synthetic approval");
  await page
    .getByRole("button", { name: "Review submission", exact: true })
    .click();
  await purchasingAccept(page);
  await page
    .getByRole("button", { name: "Review test-only approval", exact: true })
    .click();
  await purchasingAccept(page);
  await page
    .getByRole("button", { name: "Record goods receipt", exact: true })
    .click();
  await page.getByLabel("Delivered BIN-02", { exact: true }).fill("60");
  await page.getByLabel("Rejected BIN-02", { exact: true }).fill("5");
  await page
    .getByLabel("Goods receipt evidence", { exact: true })
    .fill("DELIVERY-55-INVENTORY");
  await page
    .getByLabel("Inspection findings", { exact: true })
    .fill("60 delivered;5 rejected;55 accepted. Disposition unresolved");
  await page
    .getByLabel("Receipt review note", { exact: true })
    .fill("Same physical source; no second purchase expense");
  await page
    .getByRole("button", { name: "Review goods receipt", exact: true })
    .click();
  await purchasingAccept(page);
  await page
    .getByRole("link", {
      name: "View accepted receipt quantities in stock",
      exact: true,
    })
    .click();
  await expect(
    page.getByText(
      /100 ordered \/ 60 delivered \/ 5 rejected \/ 55 accepted \/ 40 undelivered/,
    ),
  ).toBeVisible();
  const s = await state(page);
  expect(
    inventoryLedger(s).filter((m) => m.source.includes("PO-BIN-DEMO-02")),
  ).toHaveLength(1);
  expect(stockBalance(s, "BIN-INTAKE").recorded).toBe(115);
  expect(stockBalance(s, "BIN-INTAKE").available).toBe(0);
  expect(s.physicalBins).toEqual(old.physicalBins);
  expect(companyMoney(s)).toEqual(companyMoney(old));
  expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
  await shot(page, "A52-accepted55-rejected5-undelivered40.png");
  await page.reload();
  expect(
    inventoryLedger(await state(page)).filter((m) =>
      m.source.includes("PO-BIN-DEMO-02"),
    ),
  ).toHaveLength(1);
  await page
    .getByRole("link", { name: "Open purchase PO-BIN-DEMO-02", exact: true })
    .click();
  await page
    .getByRole("button", {
      name: "Recheck same receipt DELIVERY-55-INVENTORY",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("Duplicate receipt");
});
test("B: pending stock issue preserves20, accepted4 leaves16/14 and duplicate confirmation cannot deduct again", async ({
  page,
}) => {
  await proposal(page, "ISS-4");
  await accept(page);
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(20);
  await page.goto("/stock/DET-001");
  await expect(
    page.getByRole("link", { name: "Pending source ISS-4", exact: true }),
  ).toBeVisible();
  await shot(page, "A51-pending-issue-keeps20.png");
  await page
    .getByRole("link", { name: "Pending source ISS-4", exact: true })
    .click();
  await outcome(page, "ISS-4");
  await accept(page);
  expect(stockBalance(await state(page), "DET-001")).toMatchObject({
    recorded: 16,
    available: 14,
  });
  await outcome(page, "ISS-4");
  await expect(page.getByRole("alert")).toContainText("already confirmed");
  await shot(page, "A52-duplicate-issue-rejected.png");
  await back(page);
  await page.goto("/stock/DET-001");
  await shot(page, "A51-issued4-recorded16-available14.png");
  await page.reload();
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(16);
});
test("C: unused2 restores18 once; damaged return and excessive returned quantity cannot become usable stock", async ({
  page,
}) => {
  await issue(page);
  await proposal(page, "RET-2", "Return", "DET-001", "2", "Usable", "ISS-4");
  await accept(page);
  await outcome(page, "RET-2");
  await accept(page);
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(18);
  await page.goto("/stock/DET-001");
  await shot(page, "A51-returned2-recorded18.png");
  await proposal(
    page,
    "RET-DAMAGED",
    "Return",
    "DET-001",
    "2",
    "Damaged",
    "ISS-4",
  );
  await accept(page);
  await outcome(page, "RET-DAMAGED");
  await expect(page.getByRole("alert")).toContainText("usable condition");
  await shot(page, "A52-damaged-return-not-usable.png");
  await back(page);
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(18);
  await proposal(page, "RET-OVER", "Return", "DET-001", "3", "Usable", "ISS-4");
  await accept(page);
  await outcome(page, "RET-OVER");
  await expect(page.getByRole("alert")).toContainText("unreturned quantity");
  await shot(page, "A52-excess-return-rejected.png");
});
test("D: failed transfer leaves quantities, retry moves3 with conserved company20, repeat is rejected", async ({
  page,
}) => {
  await proposal(page, "TRANSFER-3", "Transfer", "DET-001", "3");
  await accept(page);
  await outcome(page, "TRANSFER-3", "Record movement failure");
  await accept(page);
  expect(stockBalance(await state(page), "DET-001", "ST-OF").recorded).toBe(20);
  await shot(page, "A52-failed-transfer-no-movement.png");
  await outcome(page, "TRANSFER-3", "Review failed movement retry");
  await accept(page);
  await outcome(page, "TRANSFER-3", "Record uncertain movement");
  await accept(page);
  expect(stockBalance(await state(page), "DET-001", "ST-OF").recorded).toBe(20);
  await outcome(page, "TRANSFER-3", "Review failed movement retry");
  await expect(page.getByRole("alert")).toContainText("uncertain outcome");
  await shot(page, "A52-uncertain-transfer-no-blind-retry.png");
  await back(page);
  await outcome(page, "TRANSFER-3");
  await accept(page);
  const s = await state(page);
  expect(stockBalance(s, "DET-001", "ST-OF").recorded).toBe(17);
  expect(stockBalance(s, "DET-001", "ST-DEP").recorded).toBe(3);
  expect(stockBalance(s, "DET-001").recorded).toBe(20);
  await outcome(page, "TRANSFER-3");
  await expect(page.getByRole("alert")).toContainText("already confirmed");
  await shot(page, "A52-duplicate-transfer-rejected.png");
  await back(page);
  await page.goto("/stock/DET-001");
  await shot(page, "A51-transfer3-office17-depot3-total20.png");
});
test("E: count40/38 is variance only; submit and specific correction apply-minus2 once without a financial loss", async ({
  page,
}) => {
  const old = seedBusiness();
  await count(page);
  await expect(
    page.getByRole("heading", { name: "Captured count draft", exact: true }),
  ).toHaveCount(0);
  expect(stockBalance(await state(page), "LIN-001", "ST-OF").recorded).toBe(40);
  await shot(page, "A53-count40-physical38-variance-only.png");
  await page
    .getByRole("button", { name: "Submit count COUNT-38", exact: true })
    .click();
  await accept(page);
  await page
    .getByRole("button", {
      name: "Review authorised correction COUNT-38",
      exact: true,
    })
    .click();
  await accept(page);
  let s = await state(page);
  expect(stockBalance(s, "LIN-001", "ST-OF").recorded).toBe(38);
  expect(s.treasuryEvents).toEqual(old.treasuryEvents);
  expect(purchasingSummary(s)).toEqual(purchasingSummary(old));
  await shot(page, "A53-accepted-correction-recorded38.png");
  await page
    .getByRole("button", {
      name: "Review authorised correction COUNT-38",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("stale/repeated");
  await shot(page, "A53-repeat-correction-rejected.png");
  await back(page);
  await page.reload();
  s = await state(page);
  expect(countState(s, "COUNT-38")).toBe("Corrected");
  await page.goto("/incidents?count=COUNT-38");
  await page
    .getByLabel("Incident reference", { exact: true })
    .fill("INC-COUNT-38");
  await page
    .getByLabel("Incident description", { exact: true })
    .fill("Same two-unit count shortage; no second physical or financial loss");
  await page
    .getByLabel("Incident supporting evidence", { exact: true })
    .fill("COUNT-38-SOURCE");
  await page
    .getByLabel("Proposed incident remedy", { exact: true })
    .fill("Retain investigation with accepted correction source");
  await page
    .getByLabel("Incident report reason", { exact: true })
    .fill("One physical shortage, linked case");
  await page
    .getByRole("button", { name: "Review property incident", exact: true })
    .click();
  await accept(page);
  expect(stockBalance(await state(page), "LIN-001", "ST-OF")).toMatchObject({
    recorded: 38,
    held: 0,
    available: 38,
  });
  await shot(page, "A55-count-linked-no-second-shortage.png");
});
test("F: later liner transfer makes submitted count stale; correction preserves the later39 balance", async ({
  page,
}) => {
  await count(page, "STALE-COUNT");
  await page
    .getByRole("button", { name: "Submit count STALE-COUNT", exact: true })
    .click();
  await accept(page);
  await proposal(page, "LATER-LIN", "Transfer", "LIN-001", "1");
  await accept(page);
  await outcome(page, "LATER-LIN");
  await accept(page);
  await page.goto("/stock-counts?count=STALE-COUNT");
  await page
    .getByLabel("Count review reason STALE-COUNT", { exact: true })
    .fill("Try original count without overwriting accepted movement");
  await page
    .getByRole("button", {
      name: "Review authorised correction STALE-COUNT",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("stale/repeated");
  expect(stockBalance(await state(page), "LIN-001", "ST-OF").recorded).toBe(39);
  await shot(page, "A53-stale-count-keeps-later39.png");
  await back(page);
  await page.reload();
  expect(countState(await state(page), "STALE-COUNT")).toBe("Stale snapshot");
});
test("G: assets link to the exact canonical bin and vehicle without duplicating custody or fleet records", async ({
  page,
}) => {
  await page.goto("/assets");
  const old = await state(page),
    bin = binView(old, "DMP-M01")!,
    vehicle = old.vehicles[0];
  await page
    .getByRole("link", { name: "DMP-M01 · company bin", exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Bin identity and custody timeline",
      exact: true,
    }),
  ).toBeVisible();
  expect(binView(await state(page), "DMP-M01")).toEqual(bin);
  await page
    .getByRole("link", { name: "Open canonical asset projection", exact: true })
    .click();
  await page.goto("/assets?type=Vehicle");
  await page
    .getByRole("link", { name: vehicle.registration, exact: true })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Vehicle details, maintenance and fuel history",
      exact: true,
    }),
  ).toBeVisible();
  const current = await state(page);
  expect(current.vehicles).toEqual(old.vehicles);
  expect(current.binMovements).toEqual(old.binMovements);
});
test("H: damage preserves custody and financial sources, equipment transfer stays unavailable until separate repair", async ({
  page,
}) => {
  await incident(page);
  const old = await state(page);
  await page
    .getByRole("button", { name: "Review property incident", exact: true })
    .click();
  await accept(page);
  const s = await state(page);
  for (const k of [
    "treasuryEvents",
    "financialEvents",
    "purchasingEvents",
    "binMovements",
    "bookings",
  ] as const)
    expect(s[k]).toEqual(old[k]);
  await shot(page, "A55-damage-no-payroll-or-financial-posting.png");
  await page.goto("/assets?asset=PW-001");
  expect(
    companyAssets(await state(page)).find((a) => a.id === "PW-001")!.available,
  ).toBe(false);
  await page
    .getByLabel("Equipment location PW-001", { exact: true })
    .selectOption("ST-OF");
  await page
    .getByLabel("Equipment evidence PW-001", { exact: true })
    .fill("MOVE-TO-WORKSHOP");
  await page
    .getByLabel("Equipment action reason PW-001", { exact: true })
    .fill("Transfer only, still unavailable");
  await page
    .getByRole("button", { name: "Review custody PW-001", exact: true })
    .click();
  await accept(page);
  expect(
    companyAssets(await state(page)).find((a) => a.id === "PW-001")!.available,
  ).toBe(false);
  await shot(page, "A54-damaged-equipment-retained-custody.png");
  await page
    .getByLabel("Equipment evidence PW-001", { exact: true })
    .fill("REPAIR-PW-001");
  await page
    .getByRole("button", {
      name: "Review repair or recovery PW-001",
      exact: true,
    })
    .click();
  await accept(page);
  expect(
    companyAssets(await state(page)).find((a) => a.id === "PW-001")!.available,
  ).toBe(true);
  await shot(page, "A54-separate-repair-available.png");
});
test("stock damage holds2 while recorded20 and payroll/cashbook stay unchanged", async ({
  page,
}) => {
  await incident(page, "INC-STOCK");
  await page
    .getByLabel("Incident target type", { exact: true })
    .selectOption("Stock");
  await page.getByLabel("Incident quantity", { exact: true }).fill("2");
  await page
    .getByLabel("Incident location or last recorded context", { exact: true })
    .fill("ST-OF");
  await page
    .getByRole("button", { name: "Review property incident", exact: true })
    .click();
  await accept(page);
  const s = await state(page);
  expect(stockBalance(s, "DET-001")).toMatchObject({
    recorded: 20,
    held: 2,
    available: 16,
  });
  expect(s.treasuryEvents).toEqual(seedBusiness().treasuryEvents);
  await page.goto("/stock/DET-001");
  await shot(page, "A51-damage-held2-no-automatic-loss.png");
});
test("item drafts validate identity and unit; threshold is explicit and saved draft has no invented stock", async ({
  page,
}) => {
  await page.goto("/stock");
  await page
    .getByRole("button", { name: "Create item draft", exact: true })
    .click();
  await page
    .getByLabel("Stock item identity", { exact: true })
    .fill("NEW-OFFICE-ITEM");
  await page
    .getByLabel("Item name", { exact: true })
    .fill("Synthetic office supplies");
  await page
    .getByLabel("Item description", { exact: true })
    .fill("Unreceived office source draft");
  await page
    .getByLabel("Item change reason", { exact: true })
    .fill("Create draft, no assumed opening quantity");
  await page
    .getByRole("button", { name: "Review item changes", exact: true })
    .click();
  await accept(page);
  expect(stockBalance(await state(page), "NEW-OFFICE-ITEM").recorded).toBe(0);
  await page.getByLabel("Stock item identity", { exact: true }).fill("det001");
  await page
    .getByRole("button", { name: "Review item changes", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "Duplicate item identity",
  );
  await shot(page, "A50-duplicate-item-rejected.png");
  await back(page);
  await page.goto("/stock/DET-001");
  await page
    .getByRole("button", { name: "Stock settings", exact: true })
    .click();
  await page
    .getByLabel("Low-stock threshold (blank means unset)", { exact: true })
    .fill("5");
  await page
    .getByLabel("Item change reason", { exact: true })
    .fill("Specific synthetic low-stock threshold");
  await page
    .getByRole("button", { name: "Review item changes", exact: true })
    .click();
  await accept(page);
  await page.reload();
  expect(
    inventoryRecords(await state(page)).items.find((i) => i.id === "DET-001")!
      .threshold,
  ).toBe(5);
});
test("equipment draft cannot duplicate a canonical bin, infer receipt or become available from a purchase reference", async ({
  page,
}) => {
  await page.goto("/assets");
  await page
    .getByRole("button", { name: "Register equipment draft", exact: true })
    .click();
  await page.getByLabel("Equipment identity", { exact: true }).fill("DMP-M01");
  await page
    .getByLabel("Equipment name", { exact: true })
    .fill("Synthetic equipment draft");
  await page
    .getByLabel("Equipment acquisition source", { exact: true })
    .fill("Proposed purchase only");
  await page
    .getByLabel("Equipment draft reason", { exact: true })
    .fill("No receipt or assignment inferred");
  await page
    .getByRole("button", { name: "Review equipment draft", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "unique equipment identity",
  );
  await back(page);
  await page
    .getByLabel("Equipment identity", { exact: true })
    .fill("EQ-NEW-01");
  await page
    .getByRole("button", { name: "Review equipment draft", exact: true })
    .click();
  await accept(page);
  expect(
    companyAssets(await state(page)).find((a) => a.id === "EQ-NEW-01")!
      .available,
  ).toBe(false);
  await page.goto("/assets?asset=EQ-NEW-01");
  await shot(page, "A54-equipment-draft-not-received.png");
});
test("failed save leaves source stock untouched; same reviewed movement retries once", async ({
  page,
}) => {
  await proposal(page, "FAILED-ISS");
  await accept(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await outcome(page, "FAILED-ISS");
  await page
    .getByLabel(
      "I reviewed this synthetic inventory action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept inventory change", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("save failed");
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(20);
  await shot(page, "A52-failed-save-retains-stock20.png");
  await page
    .getByRole("button", { name: "Accept inventory change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(16);
});
test("read-only mock access can inspect inventory but cannot accept a new issue", async ({
  page,
}) => {
  await page.goto("/stock-movements?new=Issue");
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page
    .getByLabel("Movement reference", { exact: true })
    .fill("READONLY-ISS");
  await page
    .getByLabel("Movement supporting evidence", { exact: true })
    .fill("READONLY-SOURCE");
  await page
    .getByLabel("Movement reason", { exact: true })
    .fill("Permission-aware operation");
  await page
    .getByRole("button", { name: "Review pending movement", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Restricted action");
  await expect(
    page.getByRole("button", { name: "Accept inventory change", exact: true }),
  ).toBeDisabled();
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(20);
  await shot(page, "A52-read-only-movement-denied.png");
});
test("J: schema8 hydration writes nothing, action saves10, refresh retains shared stock and confirmed reset restores all fixtures", async ({
  page,
}) => {
  const old = legacySnapshot(seedBusiness(), 8),
    raw = JSON.stringify({
      version: 8,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
  await page.goto("/stock");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await issue(page, "PERSISTED-ISS");
  const s = await state(page);
  for (const k of [
    "bookings",
    "financialEvents",
    "purchasingEvents",
    "treasuryEvents",
    "binMovements",
    "vehicles",
    "entitlements",
  ] as const)
    expect(s[k]).toEqual(old[k]);
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).version,
      key,
    ),
  ).toBe(14);
  await page.reload();
  expect(stockBalance(await state(page), "DET-001").recorded).toBe(16);
  const saved = await page.evaluate((k) => localStorage.getItem(k), key);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(saved);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect(await state(page)).toEqual(seedBusiness());
});
test("filters use item/category/location and actual movement type; empty states are honest", async ({
  page,
}) => {
  await page.goto("/stock");
  await page
    .getByLabel("Stock category filter", { exact: true })
    .selectOption("Washing supplies");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page
    .getByLabel("Stock location filter", { exact: true })
    .selectOption("ST-DEP");
  await expect(page.locator("tbody tr").locator("td").nth(2)).toHaveText("0");
  await page
    .getByLabel("Find stock item", { exact: true })
    .fill("No such stock");
  await expect(
    page.getByText("No matching stock items.", { exact: true }),
  ).toBeVisible();
  await page.goto("/stock-movements");
  await page
    .getByLabel("Ledger movement filter", { exact: true })
    .selectOption("Historical write-off");
  await expect(
    page
      .getByRole("region", { name: "Accepted stock movements", exact: true })
      .locator("tbody tr"),
  ).toHaveCount(1);
  await expect(page.locator("tbody tr")).toContainText("WO-PPE-HIST-01");
  await page.getByText("Source details", { exact: true }).click();
  await expect(
    page.getByText("Original physical-unit study; no new financial posting", {
      exact: true,
    }),
  ).toBeVisible();
});
test("six primaries at1024 and390 preserve readable controls, source columns and contained table scrolling", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [id, route] of [
    ["A50", "/stock"],
    ["A51", "/stock/DET-001"],
    ["A52", "/stock-movements"],
    ["A53", "/stock-counts"],
    ["A54", "/assets"],
    ["A55", "/incidents"],
  ])
    for (const width of [1024, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect(page.locator("main h1")).toHaveCount(1);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      await shot(page, id + "-" + width + ".png");
      const region = page.locator(".table-scroll").first();
      if (await region.count()) {
        await region.focus();
        await page.keyboard.press("ArrowRight");
        await expect
          .poll(() => region.evaluate((el) => el.scrollLeft))
          .toBeGreaterThan(0);
        await region.evaluate((el) => (el.scrollLeft = el.scrollWidth));
        await expect(region.locator("th").last()).toHaveCSS(
          "position",
          "static",
        );
        const bounds = await region.boundingBox(),
          last = await region
            .locator("tbody tr")
            .first()
            .locator("td")
            .last()
            .boundingBox();
        expect(last!.x).toBeGreaterThanOrEqual(bounds!.x);
        expect(last!.x + last!.width).toBeLessThanOrEqual(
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
  expect(errors).toEqual([]);
});



