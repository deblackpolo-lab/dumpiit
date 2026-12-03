import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { legacySnapshot } from "../src/test/legacy";
import { encodeDemo } from "../src/data/persistence";
import {
  fuelBalance,
  fuelLedger,
  fuelRecords,
  fuelRequestState,
  fuelCountState,
  projectPurchasing,
  payable,
  companyMoney,
  moneySources,
  reduceBusiness,
  FUEL_STUDY_ORDER,
  FUEL_STUDY_INVOICE,
  FUEL_STUDY_PAYMENT,
  type BusinessState,
  type Actor,
} from "@dumpiit/domain";
const output = path.resolve(
    evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
      "../../docs/evidence/admin-frontend-acceptance-v02",
  ),
  key = "dumpiit.admin.synthetic.v1";
test.use({ storageState: { cookies: [], origins: [] } });
const external = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const list: string[] = [];
  external.set(page, list);
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:5173/") &&
      !r.url().startsWith("data:") &&
      !r.url().startsWith("blob:")
    )
      list.push(r.url());
  });
});
test.afterEach(({ page }) => expect(external.get(page)).toEqual([]));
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
    .getByLabel("I reviewed this synthetic fuel action and its source evidence")
    .check();
  await page
    .getByRole("button", { name: "Accept fuel action", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function back(page: Page) {
  await page
    .getByRole("button", { name: "Back to fuel source", exact: true })
    .click();
}
async function study(page: Page) {
  await page.goto("/fuel");
  const b = page.getByRole("button", {
    name: "Load B11 fuel study",
    exact: true,
  });
  if (await b.count()) {
    await b.click();
    await accept(page);
  }
}
async function proposeReceipt(
  page: Page,
  id = "FR-B11-60",
  amount = "60",
  rejected = "0",
) {
  await page.goto("/fuel-purchases");
  await page
    .getByRole("button", { name: "Record measured receipt", exact: true })
    .click();
  await page.getByLabel("Fuel movement reference", { exact: true }).fill(id);
  await page
    .getByLabel("Measured delivered litres", { exact: true })
    .fill(amount);
  await page.getByLabel("Rejected litres", { exact: true }).fill(rejected);
  await page
    .getByLabel("Fuel source evidence", { exact: true })
    .fill("MEASURED-" + id);
  await page
    .getByLabel("Fuel movement reason", { exact: true })
    .fill("Inspected measured Diesel, synthetic source; payment separate");
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
}
async function outcome(
  page: Page,
  id: string,
  action = "Confirm physical movement",
) {
  await page
    .getByLabel("Fuel outcome evidence", { exact: true })
    .fill("OUTCOME-" + id);
  await page
    .getByLabel("Fuel outcome reason", { exact: true })
    .fill("Separate physical outcome evidence, no consumption or cost claim");
  await page
    .getByRole("button", { name: action + " " + id, exact: true })
    .click();
}
async function received(page: Page) {
  await study(page);
  await proposeReceipt(page);
  await accept(page);
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(0);
  await outcome(page, "FR-B11-60");
  await accept(page);
}
async function proposeIssue(
  page: Page,
  id = "FI-B11-12",
  amount = "12",
  vehicle = "FUEL-TEST-A",
  driver = "DRV-007",
  fixture = true,
) {
  await page.goto("/fuel-issues");
  await page
    .getByRole("button", { name: "Record fuel issue", exact: true })
    .click();
  await page.getByLabel("Fuel movement reference", { exact: true }).fill(id);
  await page.getByLabel("Measured litres", { exact: true }).fill(amount);
  await page
    .getByLabel("Fuel issue vehicle", { exact: true })
    .selectOption(vehicle);
  await page
    .getByLabel("Responsible Driver", { exact: true })
    .selectOption(driver);
  await page
    .getByLabel(
      "Use isolated test-only Diesel compatibility for the selected eligible study vehicle",
    )
    .setChecked(fixture);
  await page
    .getByLabel("Fuel source evidence", { exact: true })
    .fill("ISSUE-" + id);
  await page
    .getByLabel("Fuel movement reason", { exact: true })
    .fill(
      "Synthetic physical vehicle handover; consumption remains unmeasured",
    );
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
}
async function issue(
  page: Page,
  id = "FI-B11-12",
  amount = "12",
  vehicle = "FUEL-TEST-A",
  driver = "DRV-007",
) {
  await proposeIssue(page, id, amount, vehicle, driver);
  await accept(page);
  await outcome(page, id);
  await accept(page);
}
async function forty(page: Page) {
  await received(page);
  await issue(page);
  await issue(page, "FI-B11-8", "8", "FUEL-TEST-B", "DRV-008");
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(40000);
}
async function saveCount(page: Page, id = "FCOUNT-38") {
  await page.goto("/fuel-counts");
  await page.getByLabel("Fuel count reference", { exact: true }).fill(id);
  await page
    .getByRole("button", { name: "Capture fuel ledger snapshot", exact: true })
    .click();
  await page
    .getByLabel("Physically measured fuel litres", { exact: true })
    .fill("38");
  await page
    .getByLabel("Fuel count evidence", { exact: true })
    .fill("MEASURED-" + id);
  await page
    .getByLabel("Fuel count investigation notes", { exact: true })
    .fill("Investigate missing2 L, no automatic accounting loss");
  await page
    .getByRole("button", { name: "Review fuel count draft", exact: true })
    .click();
  await accept(page);
  await page
    .getByLabel("Fuel count review reason", { exact: true })
    .fill("Submit measured difference for investigation");
  await page
    .getByRole("button", { name: "Submit fuel count " + id, exact: true })
    .click();
  await accept(page);
}
async function correction(page: Page, id = "FCOUNT-38") {
  await page
    .getByLabel("Fuel correction authority", { exact: true })
    .fill("APP-FUEL-40-38");
  await page
    .getByLabel("Fuel correction evidence", { exact: true })
    .fill("FUEL-COUNT-40-38-EVIDENCE");
  await page
    .getByLabel("Fuel count review reason", { exact: true })
    .fill("Specific one-time B11 correction; no financial loss");
  await page
    .getByRole("button", { name: "Review fuel correction " + id, exact: true })
    .click();
}
test("A/B/C/I: actual UI60 receipt, independent12/8 issues and40L; canonical vehicles and consumption stay unchanged", async ({
  page,
}) => {
  await received(page);
  const before = await state(page),
    cash = companyMoney(before);
  await shot(page, "A57-accepted60-one-source.png");
  await issue(page);
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(48000);
  await page.goto("/vehicles/FUEL-TEST-A");
  await expect(
    page.getByRole("heading", {
      name: "Accepted measured fuel issues and returns",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("FI-B11-12 · Issue · 12 L", { exact: true }),
  ).toBeVisible();
  await shot(page, "A58-first-vehicle-history12.png");
  await issue(page, "FI-B11-8", "8", "FUEL-TEST-B", "DRV-008");
  const s = await state(page);
  expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(40000);
  expect(
    fuelLedger(s)
      .filter((r) => r.kind === "Issue")
      .map((r) => r.millilitres),
  ).toEqual([12000, 8000]);
  expect(s.vehicles.filter((v) => !v.id.startsWith("FUEL-TEST-"))).toEqual(
    seedBusiness().vehicles,
  );
  expect(s.fuelReferences).toEqual(seedBusiness().fuelReferences);
  expect(companyMoney(s)).toEqual(cash);
  await shot(page, "A58-independent12-and8.png");
  await page.goto("/fuel");
  await expect(page.getByTestId("fuel-recorded-FC-DEMO-01")).toHaveText("40 L");
  await expect(page.getByText("Not measured", { exact: true })).toBeVisible();
  await shot(page, "A56-office40-consumption-unmeasured.png");
  await page.goto("/vehicles/FUEL-TEST-B");
  await expect(
    page.getByText("FI-B11-8 · Issue · 8 L", { exact: true }),
  ).toBeVisible();
});
test("H:900 invoice/300 confirmed payment/600 payable shared with supplier, A45 and cashbook; paid-only stock0", async ({
  page,
}) => {
  await study(page);
  const s = await state(page);
  expect(payable(s, FUEL_STUDY_INVOICE)).toMatchObject({
    amount: 90000,
    paid: 30000,
    outstanding: 60000,
  });
  expect(
    moneySources(s).filter((x) => x.sourceId === FUEL_STUDY_PAYMENT),
  ).toHaveLength(1);
  expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(0);
  await page.goto("/fuel-purchases");
  await shot(page, "A57-paid300-no-physical-receipt.png");
  await page.getByRole("link", { name: FUEL_STUDY_ORDER, exact: true }).click();
  await expect(page).toHaveURL(new RegExp("/purchases/" + FUEL_STUDY_ORDER));
  await expect(
    page.getByText(FUEL_STUDY_ORDER, { exact: true }).first(),
  ).toBeVisible();
  await page.goto("/suppliers/SUP-DEMO-04");
  await expect(
    page.getByText("INV-FUEL-B11-DEMO-01", { exact: false }).first(),
  ).toBeVisible();
  await page.goto("/money-accounts?q=" + FUEL_STUDY_PAYMENT);
  await expect(
    page.getByText(FUEL_STUDY_PAYMENT, { exact: false }).first(),
  ).toBeVisible();
  await shot(page, "A57-linked-existing300-cashbook.png");
});
test("D: unknown real fuel, incompatible product, unavailable vehicle and invalid precision are blocked", async ({
  page,
}) => {
  await received(page);
  await proposeIssue(page, "UNKNOWN", "12", "GA-2418-24", "DRV-007", false);
  await expect(page.getByRole("alert")).toContainText(
    "Verified compatible fuel",
  );
  await expect(
    page.getByRole("button", { name: "Accept fuel action", exact: true }),
  ).toBeDisabled();
  await shot(page, "A58-unknown-real-eligibility-blocked.png");
  await back(page);
  await page
    .getByLabel("Movement fuel product", { exact: true })
    .selectOption("PETROL");
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("correct fuel product");
  await back(page);
  await page
    .getByLabel("Movement fuel product", { exact: true })
    .selectOption("DIESEL");
  await page
    .getByLabel("Fuel issue vehicle", { exact: true })
    .selectOption("GA-3260-24");
  await page
    .getByLabel(
      "Use isolated test-only Diesel compatibility for the selected eligible study vehicle",
    )
    .check();
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("unavailable");
  await back(page);
  await page
    .getByLabel("Fuel issue vehicle", { exact: true })
    .selectOption("FUEL-TEST-A");
  for (const n of ["0", "-1", "0.0001"]) {
    await page.getByLabel("Measured litres", { exact: true }).fill(n);
    await page
      .getByRole("button", { name: "Review fuel request", exact: true })
      .click();
    await expect(
      page.getByRole("button", { name: "Accept fuel action", exact: true }),
    ).toBeDisabled();
    await back(page);
  }
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(60000);
});
test("E: insufficient41 from40 rejected with no deduction or money effect", async ({
  page,
}) => {
  await forty(page);
  const s = await state(page);
  await proposeIssue(page, "OVER-41", "41");
  await expect(page.getByRole("alert")).toContainText(
    "Insufficient available litres",
  );
  await expect(
    page.getByRole("button", { name: "Accept fuel action", exact: true }),
  ).toBeDisabled();
  await shot(page, "A58-insufficient41-available40.png");
  expect(await state(page)).toEqual(s);
});
test("repeated receipt/issue confirms and duplicate source identities cannot add/deduct again", async ({
  page,
}) => {
  await received(page);
  await outcome(page, "FR-B11-60");
  await expect(page.getByRole("alert")).toContainText(
    "cannot be confirmed again",
  );
  await shot(page, "A57-duplicate-receipt-blocked.png");
  await back(page);
  await issue(page);
  await outcome(page, "FI-B11-12");
  await expect(page.getByRole("alert")).toContainText(
    "cannot be confirmed again",
  );
  await shot(page, "A58-duplicate-issue-blocked.png");
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(48000);
});
test("pending/failure/uncertain recovery does not move stock; blind uncertain retry rejected", async ({
  page,
}) => {
  await received(page);
  await proposeIssue(page, "OUTCOME-12");
  await accept(page);
  expect(fuelBalance(await state(page), "FC-DEMO-01")).toMatchObject({
    recordedML: 60000,
    availableML: 60000,
    pendingML: 12000,
  });
  await shot(page, "A58-pending12-keeps60.png");
  await outcome(page, "OUTCOME-12", "Record failed movement");
  await accept(page);
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(60000);
  await outcome(page, "OUTCOME-12", "Review failed retry");
  await accept(page);
  await outcome(page, "OUTCOME-12", "Record uncertain outcome");
  await accept(page);
  await outcome(page, "OUTCOME-12", "Review failed retry");
  await expect(page.getByRole("alert")).toContainText("not blind resend");
  await shot(page, "A58-uncertain-no-blind-retry.png");
  await back(page);
  await outcome(page, "OUTCOME-12");
  await accept(page);
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(48000);
});
test("F/G:40/38 variance stays unadjusted until specific correction; repeated correction blocked and no financial loss", async ({
  page,
}) => {
  await forty(page);
  const before = await state(page);
  await saveCount(page);
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(40000);
  await expect(
    page.getByLabel("Physically measured fuel litres", { exact: true }),
  ).toHaveCount(0);
  await shot(page, "A59-count40-measured38-ledger40.png");
  await correction(page);
  await accept(page);
  const after = await state(page);
  expect(fuelCountState(after, "FCOUNT-38")).toBe("correct");
  expect(fuelBalance(after, "FC-DEMO-01").recordedML).toBe(38000);
  expect(companyMoney(after)).toEqual(companyMoney(before));
  expect(projectPurchasing(after).expenses).toEqual(
    projectPurchasing(before).expenses,
  );
  const correctionRow = page
    .getByRole("region", { name: "Accepted fuel movement table", exact: true })
    .locator("tbody tr")
    .filter({ has: page.getByText("FCOUNT-38", { exact: true }) });
  await expect(correctionRow).toContainText("-2 L");
  await expect(correctionRow).toContainText("FC-DEMO-01 · quantity correction");
  await expect(correctionRow).not.toContainText("Vehicle");
  await shot(page, "A59-authorised-correction38.png");
  await correction(page);
  await expect(
    page.getByRole("button", { name: "Accept fuel action", exact: true }),
  ).toBeDisabled();
  await expect(page.getByRole("alert")).toContainText("already corrected");
  await shot(page, "A59-duplicate-correction-rejected.png");
});
test("G: later issue invalidates earlier count and preserves39L through reload", async ({
  page,
}) => {
  await forty(page);
  await saveCount(page);
  await issue(page, "LATER-1", "1");
  await page.goto("/fuel-counts");
  await correction(page);
  await expect(page.getByRole("alert").last()).toContainText("stale");
  await expect(
    page.getByRole("button", { name: "Accept fuel action", exact: true }),
  ).toBeDisabled();
  await shot(page, "A59-stale-count-keeps39.png");
  await back(page);
  await page.reload();
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(39000);
});
test("exact container transfer conserves40L, usable return restores2L, and invalid return is blocked", async ({
  page,
}) => {
  await forty(page);
  await page.goto("/fuel-issues");
  await page
    .getByRole("button", { name: "Record fuel transfer", exact: true })
    .click();
  await page
    .getByLabel("Fuel movement reference", { exact: true })
    .fill("TRANSFER-5-125");
  await page.getByLabel("Measured litres", { exact: true }).fill("5.125");
  await page
    .getByLabel("Fuel source evidence", { exact: true })
    .fill("MEASURED-TRANSFER");
  await page
    .getByLabel("Fuel movement reason", { exact: true })
    .fill("Same measured Diesel between study cans");
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
  await accept(page);
  await outcome(page, "TRANSFER-5-125");
  await accept(page);
  let s = await state(page);
  expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(34875);
  expect(fuelBalance(s, "FC-DEMO-02").recordedML).toBe(5125);
  await shot(page, "A56-transfer34-875-plus5-125.png");
  await page
    .getByRole("button", { name: "Record fuel return", exact: true })
    .click();
  await page
    .getByLabel("Fuel movement reference", { exact: true })
    .fill("RETURN-2");
  await page
    .getByLabel("Original accepted fuel issue", { exact: true })
    .selectOption("FI-B11-12");
  await page.getByLabel("Measured litres", { exact: true }).fill("2");
  await page
    .getByLabel("Fuel source evidence", { exact: true })
    .fill("USABLE-MEASURED-RETURN2");
  await page
    .getByLabel("Fuel movement reason", { exact: true })
    .fill("Separately measured usable return against original12 L");
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
  await accept(page);
  await outcome(page, "RETURN-2");
  await accept(page);
  s = await state(page);
  expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(36875);
  const returnRow = page
    .getByRole("region", { name: "Accepted fuel movement table", exact: true })
    .locator("tbody tr")
    .filter({ has: page.getByText("RETURN-2", { exact: true }) });
  await expect(returnRow).toContainText("Vehicle → FC-DEMO-01");
  await shot(page, "A58-usable-return2.png");
  await page
    .getByRole("button", { name: "Record fuel return", exact: true })
    .click();
  await page
    .getByLabel("Fuel movement reference", { exact: true })
    .fill("RETURN-OVER");
  await page
    .getByLabel("Original accepted fuel issue", { exact: true })
    .selectOption("FI-B11-12");
  await page.getByLabel("Measured litres", { exact: true }).fill("11");
  await page
    .getByLabel("Fuel source evidence", { exact: true })
    .fill("USABLE-OVER");
  await page
    .getByLabel("Fuel movement reason", { exact: true })
    .fill("Cannot return more than original issue remaining quantity");
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "remaining issued quantity",
  );
  await expect(
    page.getByRole("button", { name: "Accept fuel action", exact: true }),
  ).toBeDisabled();
  expect(await state(page)).toEqual(s);
});
test("fractional partial delivery30.125/rejected0.125 accepts30 without changing supplier money", async ({
  page,
}) => {
  await study(page);
  const cash = companyMoney(await state(page));
  await proposeReceipt(page, "PARTIAL-30", "30.125", "0.125");
  await accept(page);
  await outcome(page, "PARTIAL-30");
  await accept(page);
  const s = await state(page);
  expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(30000);
  expect(
    projectPurchasing(s).receipts.find((r) => r.id === "PARTIAL-30")?.lines[0],
  ).toMatchObject({ delivered: 30.125, rejected: 0.125 });
  expect(companyMoney(s)).toEqual(cash);
  await shot(page, "A57-partial30-125-rejected0-125.png");
});
test("existing accepted A45 physical source associates once without recreating a receipt", async ({
  page,
}) => {
  let s = seedBusiness();
  const actor: Actor = {
    id: "staff@example.test",
    active: true,
    permissions: [
      "read",
      "fuel-read",
      "fuel-write",
      "purchasing-write",
      "finance-read",
    ],
  };
  s = reduceBusiness(
    s,
    {
      type: "fuel",
      id: "B11-OPEN",
      expectedRevision: s.revision,
      time: "2027-02-19T08:00:00Z",
      reviewed: true,
      change: { kind: "study-start", note: "Isolated B11 initial source" },
    },
    actor,
  ).state;
  s = reduceBusiness(
    s,
    {
      type: "purchasing",
      id: "A45-RECEIPT",
      expectedRevision: s.revision,
      time: "2027-02-19T09:00:00Z",
      reviewed: true,
      change: {
        kind: "goods-receive",
        record: {
          id: "GR-A45-60",
          orderId: FUEL_STUDY_ORDER,
          supplierId: "SUP-DEMO-04",
          evidenceRef: "A45-MEASURED-60",
          inspection: "Measured Diesel accepted",
          lines: [
            {
              lineId: "FUEL-B11-60",
              unit: "litres",
              delivered: 60,
              rejected: 0,
            },
          ],
        },
        note: "Existing A45 accepted physical source",
      },
    },
    actor,
  ).state;
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw: encodeDemo(s) },
  );
  await page.goto("/fuel-purchases");
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(0);
  await page
    .getByRole("button", {
      name: "Associate accepted A45 receipt GR-A45-60",
      exact: true,
    })
    .click();
  await page
    .getByLabel("Fuel movement reference", { exact: true })
    .fill("ASSOCIATE-A45");
  await page
    .getByLabel("Fuel movement reason", { exact: true })
    .fill(
      "Accept matching type/container association to original physical source",
    );
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
  await accept(page);
  await outcome(page, "ASSOCIATE-A45");
  await accept(page);
  expect(
    projectPurchasing(await state(page)).receipts.filter(
      (r) => r.orderId === FUEL_STUDY_ORDER,
    ),
  ).toHaveLength(1);
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(60000);
  await shot(page, "A57-associated-A45-same60.png");
});
test("failed browser save retains pending source and read-only profile cannot accept fuel action", async ({
  page,
}) => {
  await received(page);
  await proposeIssue(page, "SAVE-FAIL");
  await back(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page
    .getByRole("button", { name: "Review fuel request", exact: true })
    .click();
  await page
    .getByLabel("I reviewed this synthetic fuel action and its source evidence")
    .check();
  await page
    .getByRole("button", { name: "Accept fuel action", exact: true })
    .click();
  await expect(page.getByRole("alert").last()).toContainText(
    "Simulated save failed",
  );
  expect(
    fuelRecords(await state(page)).requests.some((r) => r.id === "SAVE-FAIL"),
  ).toBe(false);
  await shot(page, "A58-failed-save-keeps60.png");
  await page
    .getByRole("button", { name: "Accept fuel action", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Restricted fuel view");
  await expect(
    page.getByRole("button", { name: "Accept fuel action", exact: true }),
  ).toHaveCount(0);
  expect(fuelRequestState(await state(page), "SAVE-FAIL")).toBe("pending");
  await shot(page, "A58-read-only-confirm-denied.png");
});
test("J: schema9 hydration preserves raw data, accepted fuel saves10, refresh/reset retain consistent identities", async ({
  page,
}) => {
  const old = legacySnapshot(seedBusiness(), 9),
    raw = JSON.stringify({
      version: 9,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
  await page.goto("/fuel");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await received(page);
  await issue(page);
  const s = await state(page);
  for (const k of [
    "bookings",
    "financialEvents",
    "purchasingEvents",
    "treasuryEvents",
    "inventoryEvents",
    "binMovements",
    "assignments",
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
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(48000);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  expect(await state(page)).toEqual(s);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect(await state(page)).toEqual(seedBusiness());
  await page.reload();
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBeNull();
});
test("four primary screens and compact data tables render with contained keyboard horizontal scrolling", async ({
  page,
}) => {
  // This case performs the full receipt/two-issue/count journey plus eight
  // captures. Keep the normal assertion limits; allow bounded setup/capture time.
  test.setTimeout(120000);
  await forty(page);
  await saveCount(page);
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, id, title] of [
      ["/fuel", "A56", "Office fuel balances"],
      ["/fuel-purchases", "A57", "Fuel purchases and receipts"],
      ["/fuel-issues", "A58", "Fuel issues to vehicles"],
      ["/fuel-counts", "A59", "Fuel count and variances"],
    ]) {
      await page.goto(route);
      await expect(
        page.getByRole("heading", { name: title, exact: true }),
      ).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      ).toBe(true);
      await shot(page, id + "-" + width + ".png");
      const region = page.getByRole("region", {
        name:
          route === "/fuel"
            ? "Office fuel balance table"
            : route === "/fuel-purchases"
              ? "Fuel purchase table"
              : route === "/fuel-issues"
                ? "Fuel request table"
                : "Accepted fuel movement table",
        exact: true,
      });
      if (width === 390) {
        await region.focus();
        await region.press("ArrowRight");
        await expect
          .poll(() => region.evaluate((e) => e.scrollLeft))
          .toBeGreaterThan(0);
        await region.evaluate((e) => {
          e.scrollLeft = e.scrollWidth;
        });
        const bounds = await region.evaluate((e) => ({
          r: e.getBoundingClientRect().right,
          c:
            e
              .querySelector("tr:last-child td:last-child")
              ?.getBoundingClientRect().right ?? 0,
        }));
        expect(bounds.c).toBeLessThanOrEqual(bounds.r + 1);
        await capture(page, {
          path: path.join(output, id + "-390-scrolled.png"),
        });
      }
    }
  }
});
test("Dashboard, Attention and Handover retain the unresolved fuel count after a recorded handover", async ({
  page,
}) => {
  test.setTimeout(120000);
  await forty(page);
  await saveCount(page);
  const before = await state(page);
  for (const route of ["/", "/attention", "/handover"]) {
    await page.goto(route);
    if (route === "/") {
      const compact = page.getByRole("region", {
        name: "Stock & Fuel summary",
        exact: true,
      });
      await expect(compact).toContainText("Fuel exceptions: 1");
      await compact
        .getByRole("link", {
          name: "Fuel exceptions: 1 · Open fuel",
          exact: true,
        })
        .click();
      await expect(
        page.getByRole("link", { name: /FCOUNT-38/ }).first(),
      ).toBeVisible();
      expect((await state(page)).fuelEvents).toEqual(before.fuelEvents);
      continue;
    }
    const follow = page.locator(".card").filter({
      has: page.getByRole("heading", {
        name: "Office fuel follow-up",
        exact: true,
      }),
    });
    await expect(follow).toContainText("FCOUNT-38");
    await expect(follow).toContainText("-2 L discrepancy");
  }
  await page
    .getByLabel("Handover note (required)")
    .fill("Fuel40/38 variance remains open for source investigation");
  await page
    .getByRole("button", { name: "Review and record handover", exact: true })
    .click();
  await page
    .getByLabel(
      "I reviewed the listed unfinished work, follow-up actions and pending confirmations.",
    )
    .check();
  await page
    .getByRole("button", { name: "Record handover", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect((await state(page)).fuelEvents).toEqual(before.fuelEvents);
  expect(fuelCountState(await state(page), "FCOUNT-38")).toBe("submit");
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(40000);
  await shot(page, "A59-handover-retains-open-variance.png");
});
test("fuel filters and source disclosure operate without changing accepted records", async ({
  page,
}) => {
  test.setTimeout(120000);
  await forty(page);
  const before = await state(page);
  await page.goto("/fuel");
  await page
    .getByLabel("Fuel product filter", { exact: true })
    .selectOption("PETROL");
  await expect(
    page.getByText("No matching fuel container.", { exact: true }),
  ).toBeVisible();
  await page
    .getByLabel("Fuel product filter", { exact: true })
    .selectOption("DIESEL");
  await page
    .getByLabel("Fuel container filter", { exact: true })
    .selectOption("FC-DEMO-02");
  await expect(page.getByTestId("fuel-recorded-FC-DEMO-02")).toHaveText("0 L");
  await expect(page.getByTestId("fuel-recorded-FC-DEMO-01")).toHaveCount(0);
  await page.goto("/fuel-issues");
  await page
    .getByLabel("Find fuel request or vehicle", { exact: true })
    .fill("FUEL-TEST-B");
  await expect(
    page.getByRole("region", { name: "Fuel request table", exact: true }),
  ).toContainText("FI-B11-8");
  await expect(
    page.getByRole("region", { name: "Fuel request table", exact: true }),
  ).not.toContainText("FI-B11-12");
  await page
    .getByLabel("Fuel request status filter", { exact: true })
    .selectOption("pending");
  await expect(
    page.getByText("No matching fuel request.", { exact: true }),
  ).toBeVisible();
  expect(await state(page)).toEqual(before);
});
