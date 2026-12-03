import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { legacySnapshot } from "../src/test/legacy";
import {
  accountView,
  companyMoney,
  salaryView,
  fundView,
  projectPurchasing,
  purchasingSummary,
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
      "I reviewed this synthetic payroll or money action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept treasury change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function back(page: Page) {
  await page
    .getByRole("button", { name: "Back to source", exact: true })
    .click();
}
async function approve(page: Page) {
  await page.goto("/salary-periods/SAL-FEB-DEMO-01");
  await page
    .getByLabel("Period approval reason", { exact: true })
    .fill("APR-SAL-FEB-01 source review; O6/O7 unresolved");
  await page
    .getByRole("button", { name: "Review salary source approval", exact: true })
    .click();
  await accept(page);
}
async function salaryReason(page: Page) {
  await page
    .getByLabel("Salary action reason SAL-YAW-FEB", { exact: true })
    .fill("Exact synthetic500 evidence; no second salary cost");
}
async function salary500(page: Page) {
  await approve(page);
  await salaryReason(page);
  await page
    .getByRole("button", {
      name: "Simulate salary processing SALPAY-YAW-500",
      exact: true,
    })
    .click();
  await accept(page);
  await page
    .getByRole("button", {
      name: "Review salary confirmation SALPAY-YAW-500",
      exact: true,
    })
    .click();
  await accept(page);
}
async function issue(page: Page, id = "ADV-EMP007-DEMO-01") {
  await page.goto("/staff-funds?fund=" + id);
  await page
    .getByLabel("Fund action reason " + id, { exact: true })
    .fill("B09 specific approval and separate cash handover evidence");
  for (const action of [
    "Review fund approval",
    "Simulate fund processing",
    "Confirm synthetic issue",
  ]) {
    await page
      .getByRole("button", { name: action + " " + id, exact: true })
      .click();
    await accept(page);
  }
}
async function profile(page: Page, value: string) {
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption(value);
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
}
async function transferReason(page: Page) {
  await page
    .getByLabel("Transfer reason TRF-MOMO-BANK-500", { exact: true })
    .fill("Explicit test transfer500; no sale or expense");
}
test("A: create uncalculated period draft, retain it after refresh and reject overlapping employee periods", async ({
  page,
}) => {
  await page.goto("/salary-periods");
  await page
    .getByRole("button", { name: "Create period draft", exact: true })
    .click();
  await page
    .getByLabel("Salary period reference", { exact: true })
    .fill("April source draft");
  await page.getByRole("checkbox", { name: /^EMP-007 ·/ }).check();
  await page
    .getByLabel("Salary period reason", { exact: true })
    .fill("Future terms remain unverified");
  await page
    .getByRole("button", { name: "Review period draft", exact: true })
    .click();
  await accept(page);
  await expect(
    page.getByText(
      "Effective salary terms unverified. No obligation, payment or deduction has been generated.",
      { exact: true },
    ),
  ).toBeVisible();
  const url = page.url();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "April source draft", exact: true }),
  ).toBeVisible();
  await page.goto("/salary-periods");
  await page
    .getByRole("button", { name: "Create period draft", exact: true })
    .click();
  await page
    .getByLabel("Salary period reference", { exact: true })
    .fill("Another April");
  await page.getByRole("checkbox", { name: /^EMP-007 ·/ }).check();
  await page
    .getByLabel("Salary period reason", { exact: true })
    .fill("Overlapping employee");
  await page
    .getByRole("button", { name: "Review period draft", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("overlapping");
  await expect(
    page.getByRole("button", { name: "Accept treasury change" }),
  ).toBeDisabled();
  await back(page);
  await page.goto(url);
  await shot(page, "A47-future-draft-no-salary.png");
});
test("B/G: Yaw1500+100+50 yields1650,500 confirmation leaves1150 once and shares employee/cashbook sources", async ({
  page,
}) => {
  const before = seedBusiness();
  await salary500(page);
  const s = await state(page);
  expect(salaryView(s, "SAL-YAW-FEB")).toMatchObject({
    original: 170000,
    total: 165000,
    paid: 50000,
    outstanding: 115000,
  });
  expect(accountView(s, "MOMO-DEMO-B")!.closing).toBe(115000);
  expect(s.treasuryBase.lines).toEqual(before.treasuryBase.lines);
  await shot(page, "A47-salary500-unpaid1150.png");
  await page
    .getByRole("button", {
      name: "Review salary confirmation SALPAY-YAW-500",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("repeats");
  await shot(page, "A47-duplicate500-rejected.png");
  await back(page);
  await page.reload();
  expect(salaryView(await state(page), "SAL-YAW-FEB")!.paid).toBe(50000);
  await page.getByRole("link", { name: "EMP-007", exact: true }).click();
  await expect(
    page.getByRole("heading", {
      name: "Payroll and staff funding sources",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("link", { name: "SAL-YAW-FEB", exact: true }).click();
  await page
    .getByRole("link", { name: "Open cashbook source", exact: true })
    .first()
    .click();
  await expect(
    page.getByRole("link", { name: "Open source SALPAY-YAW-500", exact: true }),
  ).toBeVisible();
});
test("C: proposed correction preserves original1700/current1650, original correction cannot run twice", async ({
  page,
}) => {
  await page.goto("/salary-periods/SAL-FEB-DEMO-01");
  await salaryReason(page);
  await page
    .getByText("Propose salary correction", { exact: true })
    .first()
    .click();
  await page
    .getByLabel("Proposed salary amount GH₵ SAL-YAW-FEB", { exact: true })
    .fill("-1");
  await page
    .getByRole("button", {
      name: "Review correction proposal SAL-YAW-FEB",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("positive");
  await back(page);
  await page
    .getByLabel("Proposed salary amount GH₵ SAL-YAW-FEB", { exact: true })
    .fill("1600.00");
  await page
    .getByRole("button", {
      name: "Review correction proposal SAL-YAW-FEB",
      exact: true,
    })
    .click();
  await accept(page);
  expect(salaryView(await state(page), "SAL-YAW-FEB")).toMatchObject({
    original: 170000,
    total: 165000,
  });
  await page
    .getByRole("button", { name: "Recheck original correction", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("already applied");
  await shot(page, "A47-original-correction-retained.png");
});
test("D: advance300, pending recovery then separately confirmed100 gives200 without salary deduction", async ({
  page,
}) => {
  await issue(page);
  const before = await state(page);
  await page
    .getByRole("button", { name: "Review recovery proposal", exact: true })
    .click();
  await accept(page);
  expect(fundView(await state(page), "ADV-EMP007-DEMO-01")!.outstanding).toBe(
    30000,
  );
  await page
    .getByRole("button", { name: "Confirm voluntary recovery", exact: true })
    .click();
  await accept(page);
  const s = await state(page);
  expect(fundView(s, "ADV-EMP007-DEMO-01")).toMatchObject({
    issued: 30000,
    recovered: 10000,
    outstanding: 20000,
  });
  expect(salaryView(s, "SAL-YAW-FEB")).toEqual(
    salaryView(before, "SAL-YAW-FEB"),
  );
  await shot(page, "A48-advance300-recovery100-outstanding200.png");
  await page
    .getByRole("button", { name: "Confirm voluntary recovery", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("unused");
  await back(page);
  await page.reload();
  expect(fundView(await state(page), "ADV-EMP007-DEMO-01")!.outstanding).toBe(
    20000,
  );
});
test("E/I: float200 with uncertain spend then supported120 and return50 leaves30 without duplicate cost or money outflow", async ({
  page,
}) => {
  const old = seedBusiness();
  await issue(page, "FLT-DRV007-DEMO-01");
  await page
    .getByRole("button", { name: "Start float Spending", exact: true })
    .click();
  await accept(page);
  await page
    .getByRole("button", {
      name: "Record uncertain float Spending",
      exact: true,
    })
    .click();
  await accept(page);
  let s = await state(page);
  expect(fundView(s, "FLT-DRV007-DEMO-01")).toMatchObject({
    issued: 20000,
    spent: 0,
    outstanding: 20000,
  });
  expect(accountView(s, "CASH-DEMO")!.closing).toBe(60000);
  await shot(page, "A48-uncertain-float-no-settlement.png");
  await page
    .getByRole("button", { name: "Start float Spending", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("uncertain");
  await back(page);
  await page
    .getByRole("button", { name: "Confirm float Spending", exact: true })
    .click();
  await accept(page);
  expect(accountView(await state(page), "CASH-DEMO")!.closing).toBe(60000);
  await page
    .getByRole("button", { name: "Start float Return", exact: true })
    .click();
  await accept(page);
  await page
    .getByRole("button", { name: "Confirm float Return", exact: true })
    .click();
  await accept(page);
  s = await state(page);
  expect(fundView(s, "FLT-DRV007-DEMO-01")).toMatchObject({
    issued: 20000,
    spent: 12000,
    returned: 5000,
    outstanding: 3000,
  });
  expect(projectPurchasing(s).expenses).toHaveLength(
    projectPurchasing(old).expenses.length,
  );
  expect(purchasingSummary(s).provisional).toBe(
    purchasingSummary(old).provisional,
  );
  expect(accountView(s, "CASH-DEMO")!.closing).toBe(65000);
  await shot(page, "A48-float200-spent120-return50-unsettled30.png");
  await page
    .getByRole("link", {
      name: "Open existing supported expense EXP-FLOAT-120",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", { name: "EXP-FLOAT-120", exact: true }),
  ).toBeVisible();
  await expect(
    page
      .locator(".detail-list > div")
      .filter({ hasText: "Confirmed payment" })
      .locator("dd"),
  ).toHaveText("GH₵120.00");
  await page.goto("/money-accounts");
  const pending = page
    .getByRole("heading", {
      name: "Pending and unresolved actions",
      exact: true,
    })
    .locator("..");
  await expect(pending).toContainText(
    "FLT-DRV007-DEMO-01 · Issued · Outstanding GH₵30.00",
  );
  await shot(page, "A49-unsettled-float30.png");
});
test("F:500 MoMo-to-bank transfer has paired legs and conserves aggregate; repeat creates no second move", async ({
  page,
}) => {
  await page.goto("/money-accounts");
  const before = companyMoney(await state(page)).total;
  await transferReason(page);
  await page
    .getByRole("button", {
      name: "Simulate transfer processing TRF-MOMO-BANK-500",
      exact: true,
    })
    .click();
  await accept(page);
  expect(companyMoney(await state(page)).total).toBe(before);
  await page
    .getByRole("button", {
      name: "Confirm internal transfer TRF-MOMO-BANK-500",
      exact: true,
    })
    .click();
  await accept(page);
  const s = await state(page);
  expect(accountView(s, "MOMO-DEMO-B")!.closing).toBe(115000);
  expect(accountView(s, "BANK-DEMO-A")!.closing).toBe(863900);
  expect(companyMoney(s).total).toBe(before);
  await shot(page, "A49-transfer500-conserved.png");
  await page
    .getByRole("button", {
      name: "Confirm internal transfer TRF-MOMO-BANK-500",
      exact: true,
    })
    .click();
  await expect(page.getByRole("alert")).toContainText("duplicate");
  await shot(page, "A49-duplicate-transfer-rejected.png");
  await back(page);
  await page.reload();
  expect(companyMoney(await state(page)).total).toBe(before);
});
test("G/H: supplier2000 and settlement139 cashbook links retain payable,fees and customer sales without reposting", async ({
  page,
}) => {
  await page.goto("/money-accounts?source=SPAY-TCW-01");
  await expect(
    page.getByRole("link", { name: "Open source SPAY-TCW-01", exact: true }),
  ).toBeVisible();
  const old = await state(page);
  await shot(page, "A49-existing-supplier2000-source.png");
  await page
    .getByRole("link", { name: "Open source SPAY-TCW-01", exact: true })
    .click();
  await expect(page.getByText("GH₵5,200.00", { exact: true })).toBeVisible();
  await page
    .getByRole("link", { name: "Open supplier cashbook source", exact: true })
    .first()
    .click();
  await expect(
    page.getByRole("link", { name: "Open source SPAY-TCW-01", exact: true }),
  ).toBeVisible();
  await page.goto("/money-accounts?source=PAY-B01-03");
  await expect(
    page.getByRole("link", { name: "Open source SET-DEMO-01", exact: true }),
  ).toBeVisible();
  await shot(page, "A49-net139-no-extra-sale.png");
  await page
    .getByRole("link", { name: "Open source SET-DEMO-01", exact: true })
    .click();
  await expect(page.getByText("GH₵142.00", { exact: true })).toBeVisible();
  await expect(page.getByText("GH₵3.00", { exact: true })).toBeVisible();
  await expect(
    page
      .getByRole("heading", { name: "Payout components", exact: true })
      .locator("..")
      .getByText("GH₵139.00", { exact: true }),
  ).toBeVisible();
  expect((await state(page)).financialEvents).toEqual(old.financialEvents);
  expect((await state(page)).purchasingEvents).toEqual(old.purchasingEvents);
});
test("I: failed salary and pending/failed transfer preserve confirmed balances; reviewed retry succeeds", async ({
  page,
}) => {
  await approve(page);
  await salaryReason(page);
  await page
    .getByRole("button", {
      name: "Simulate salary processing SALPAY-YAW-500",
      exact: true,
    })
    .click();
  await accept(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page
    .getByRole("button", {
      name: "Review salary confirmation SALPAY-YAW-500",
      exact: true,
    })
    .click();
  await page
    .getByLabel(
      "I reviewed this synthetic payroll or money action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept treasury change", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  expect(salaryView(await state(page), "SAL-YAW-FEB")!.paid).toBe(0);
  await shot(page, "A47-failed-save-no-salary-payment.png");
  await page
    .getByRole("button", { name: "Accept treasury change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/money-accounts");
  await transferReason(page);
  const before = companyMoney(await state(page)).total;
  await page
    .getByRole("button", {
      name: "Simulate transfer processing TRF-MOMO-BANK-500",
      exact: true,
    })
    .click();
  await accept(page);
  await page
    .getByRole("button", {
      name: "Record transfer failure TRF-MOMO-BANK-500",
      exact: true,
    })
    .click();
  await accept(page);
  expect(companyMoney(await state(page)).total).toBe(before);
  await shot(page, "A49-failed-transfer-no-movement.png");
});
test("account-only access masks payroll identities and cannot open payroll or accept actions", async ({
  page,
}) => {
  await salary500(page);
  const acceptedBeforeDenial = await state(page);
  await profile(page, "read-only");
  await expect(
    page.getByRole("heading", { name: "Restricted access", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("alert")).toContainText(
    "Required capability: payroll-read",
  );
  await expect(page.getByText("SALPAY-YAW-500", { exact: false })).toHaveCount(
    0,
  );
  await page.goto("/money-accounts");
  await expect(
    page.getByText("Restricted staff-finance source", { exact: false }),
  ).toHaveCount(2);
  await expect(page.getByText("SALPAY-YAW-500", { exact: false })).toHaveCount(
    0,
  );
  await expect(page.getByText("EMP-007", { exact: false })).toHaveCount(0);
  await shot(page, "A49-account-only-masked-staff.png");
  await transferReason(page);
  await page
    .getByRole("button", {
      name: "Simulate transfer processing TRF-MOMO-BANK-500",
      exact: true,
    })
    .click();
  await page
    .getByLabel(
      "I reviewed this synthetic payroll or money action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept treasury change", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("not authorised");
  await back(page);
  await page
    .getByRole("link", { name: "Dashboard", exact: true })
    .first()
    .click();
  await expect(page.getByText(/salary-confirm.*SALPAY-YAW/)).toHaveCount(0);
  expect(await state(page)).toEqual(acceptedBeforeDenial);
});
test("unmatched source account allocation has one money effect and no repeated expense payment", async ({
  page,
}) => {
  await page.goto("/money-accounts?source=DPAY-NET-180");
  await page
    .getByLabel("Source account EXPENSE:DPAY-NET-180", { exact: true })
    .selectOption("CASH-DEMO");
  await page
    .getByLabel("Account link evidence EXPENSE:DPAY-NET-180", { exact: true })
    .fill("B09 explicitly reviewed test account allocation");
  await page
    .getByLabel("Account link reason EXPENSE:DPAY-NET-180", { exact: true })
    .fill(
      "Preserve the existing confirmed source; no payable or expense effect",
    );
  await page
    .getByRole("button", {
      name: "Review source account DPAY-NET-180",
      exact: true,
    })
    .click();
  await accept(page);
  const s = await state(page);
  expect(accountView(s, "CASH-DEMO")!.closing).toBe(62000);
  expect(s.purchasingEvents).toEqual(seedBusiness().purchasingEvents);
  await expect(
    page.getByRole("button", {
      name: "Review source account DPAY-NET-180",
      exact: true,
    }),
  ).toHaveCount(0);
  await shot(page, "A49-linked-existing-payment180.png");
});
test("cash proposals remain pending until explicit owner-funding case confirmation; not customer revenue", async ({
  page,
}) => {
  await page.goto("/money-accounts");
  await page
    .getByRole("button", { name: "Record cash movement", exact: true })
    .click();
  await page
    .getByLabel("Cash review reason", { exact: true })
    .fill("Explicit100 owner-funding study; not a customer sale");
  const before = companyMoney(await state(page)).total;
  await page
    .getByRole("button", { name: "Review cash proposal", exact: true })
    .click();
  await accept(page);
  expect(companyMoney(await state(page)).total).toBe(before);
  await page
    .getByRole("button", { name: "Confirm test funding", exact: true })
    .click();
  await accept(page);
  expect(accountView(await state(page), "CASH-DEMO")!.closing).toBe(90000);
  expect((await state(page)).financialPayments).toEqual(
    seedBusiness().financialPayments,
  );
  await expect(
    page.getByText("CASH-FUNDING-100 · Confirmed", { exact: true }),
  ).toHaveCount(0);
  await shot(page, "A49-owner-funding100-not-revenue.png");
});
test("J: schema7 migration retains all earlier accepted sources without hydration writes, saves8 and confirmed reset restores coherent fixtures", async ({
  page,
}) => {
  const old = legacySnapshot(seedBusiness(), 7),
    raw = JSON.stringify({
      version: 7,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
  await page.goto("/money-accounts");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await salary500(page);
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).version,
      key,
    ),
  ).toBe(14);
  const s = await state(page);
  for (const k of [
    "financialEvents",
    "bookings",
    "refundRequests",
    "settlements",
    "binMovements",
    "entitlements",
    "vehicles",
    "payReferences",
  ] as const)
    expect(s[k]).toEqual(old[k]);
  expect(s.purchasingEvents.slice(0, old.purchasingEvents.length)).toEqual(
    old.purchasingEvents,
  );
  await page.reload();
  expect(salaryView(await state(page), "SAL-YAW-FEB")!.paid).toBe(50000);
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
test("unconfigured account opening stays unknown and blocks outgoing transfer without inventing zero money", async ({
  page,
}) => {
  await page.goto("/money-accounts");
  await page
    .getByRole("button", { name: "New account draft", exact: true })
    .click();
  await page
    .getByLabel("New account name", { exact: true })
    .fill("Unconfigured cash study");
  await page
    .getByLabel("Account draft reason", { exact: true })
    .fill("Opening source remains unresolved");
  await page
    .getByRole("button", { name: "Review account draft", exact: true })
    .click();
  await accept(page);
  const s = await state(page);
  expect(companyMoney(s).accounts).toHaveLength(4);
  expect(companyMoney(s).total).toBeNull();
  await shot(page, "A49-opening-unconfigured-total-unresolved.png");
  await page
    .getByRole("button", { name: "New internal transfer", exact: true })
    .click();
  const account = companyMoney(s).accounts.find(
    (a) => a.name === "Unconfigured cash study",
  )!;
  await page
    .getByLabel("New transfer reference", { exact: true })
    .fill("NO-OPENING-TRANSFER");
  await page
    .getByLabel("Transfer source account", { exact: true })
    .selectOption(account.id);
  await page.getByLabel("Transfer amount GH₵", { exact: true }).fill("1.00");
  await page
    .getByLabel("Transfer instruction reason", { exact: true })
    .fill("Unconfigured source cannot fund outgoing movement");
  await page
    .getByRole("button", { name: "Review pending transfer", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("opening basis");
  await expect(
    page.getByRole("button", { name: "Accept treasury change", exact: true }),
  ).toBeDisabled();
});
test("four primaries and compact scrolled data tables render at1024 and390; filters retain source context", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [id, route] of [
    ["A46", "/salary-periods"],
    ["A47", "/salary-periods/SAL-FEB-DEMO-01"],
    ["A48", "/staff-funds"],
    ["A49", "/money-accounts"],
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
        await expect(region.locator("th").last()).toHaveCSS(
          "position",
          "static",
        );
        await region.evaluate((el) => (el.scrollLeft = el.scrollWidth));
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
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/salary-periods?status=Draft");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page.goto(
    "/money-accounts?account=BANK-DEMO-A&direction=1&source=SET-DEMO-01&date=2027-02-16",
  );
  await expect(
    page.getByRole("link", { name: "Open source SET-DEMO-01", exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});



