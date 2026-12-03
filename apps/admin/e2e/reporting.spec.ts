import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import fs from "node:fs/promises";
import { seedBusiness } from "../src/data/seed";
import { legacySnapshot } from "../src/test/legacy";
import { reportingFixture, fixtureAction } from "../src/test/reportingFixtures";
import {
  reportRows,
  filterReportRows,
  defaultReportFilters,
  receiptReportMetrics,
  salaryReportMetrics,
  reportingExpenseCategory,
  adjustmentState,
  companyMoney,
  fuelBalance,
  type BusinessState,
} from "@dumpiit/domain";
import { reportActor } from "../src/test/reportingFixtures";
const key = "dumpiit.admin.synthetic.v1",
  output = path.resolve(
    evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
      "../../docs/evidence/admin-frontend-acceptance-v02",
  );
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
async function load(page: Page, s = reportingFixture(), version = 13) {
  await page.addInitScript(
    ({ key, s, version }) => {
      if (!localStorage.getItem(key))
        localStorage.setItem(
          key,
          JSON.stringify({
            version,
            dataset: "dumpiit-synthetic-demo",
            business: s,
          }),
        );
    },
    { key, s, version },
  );
}
async function state(page: Page): Promise<BusinessState> {
  return page.evaluate(
    (k) => JSON.parse(localStorage.getItem(k)!).business,
    key,
  );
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
    .getByLabel("I reviewed this reporting adjustment and its source")
    .check();
  await page
    .getByRole("button", { name: "Accept reporting action", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function propose(page: Page, id = "ADJ-B12-NET") {
  await page.goto("/financial-adjustments");
  await page
    .getByRole("button", { name: "Prepare financial adjustment", exact: true })
    .click();
  await page.getByLabel("Adjustment reference", { exact: true }).fill(id);
  await page
    .getByLabel("Adjustment evidence", { exact: true })
    .fill("EXISTING-NET-CATEGORY-SOURCE");
  await page
    .getByLabel("Adjustment reason", { exact: true })
    .fill(
      "Specific B12 reporting category mapping; retain original200 less20 and current180",
    );
  await page
    .getByRole("button", { name: "Review proposed adjustment", exact: true })
    .click();
}
async function approval(
  page: Page,
  id = "ADJ-B12-NET",
  action = "Review approval",
  reverse = false,
) {
  await page
    .getByLabel("Adjustment approval authority", { exact: true })
    .fill(reverse ? "APP-B12-NET-REVERSAL" : "APP-B12-NET-CATEGORY");
  await page
    .getByLabel("Adjustment outcome evidence", { exact: true })
    .fill(reverse ? "B12-NET-REVERSAL-EVIDENCE" : "B12-NET-CATEGORY-EVIDENCE");
  await page
    .getByLabel("Adjustment review reason", { exact: true })
    .fill(
      "Separately reviewed source mapping, no money, salary, stock or service effect",
    );
  await page
    .getByRole("button", { name: action + " " + id, exact: true })
    .click();
}
function card(page: Page, title: string) {
  return page
    .locator(".card")
    .filter({ has: page.getByRole("heading", { name: title, exact: true }) });
}
test("A: source-derived overview and three owning-module drill-downs preserve custom reporting dates", async ({
  page,
}) => {
  await load(page);
  const url =
    "/financial-overview?start=2027-02-15&end=2027-02-19&preset=custom";
  await page.goto(url);
  const s = await state(page),
    metric = receiptReportMetrics(s, reportActor, {
      ...defaultReportFilters(),
      start: "2027-02-15",
      end: "2027-02-19",
    });
  expect(metric.find((r) => r.cohort === "Operational source")).toMatchObject({
    knownConfirmed: 8200,
    confirmedRefunds: 700,
    knownNetRetained: 7500,
  });
  await expect(
    card(page, "Customer receipt flows by source cohort"),
  ).toContainText("GH₵82.00");
  await expect(
    card(page, "Customer receipt flows by source cohort"),
  ).toContainText("GH₵75.00");
  await shot(page, "A60-source-overview.png");
  for (const [label, route] of [
    ["SET-DEMO-01", "/settlements/SET-DEMO-01"],
    ["Open salary periods", "/salary-periods"],
    ["Open business accounts", "/money-accounts"],
  ]) {
    await page.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(route));
    await page
      .getByRole("link", { name: "Return to financial report", exact: true })
      .click();
    await expect(
      page.getByLabel("Report start date", { exact: true }),
    ).toHaveValue("2027-02-15");
    await expect(
      page.getByLabel("Report end date", { exact: true }),
    ).toHaveValue("2027-02-19");
  }
  expect(await state(page)).toEqual(s);
});
test("B:142 gross/3fee/139 settlement stays one transfer and does not create a second sale", async ({
  page,
}) => {
  await load(page);
  await page.goto("/financial-overview");
  const row = page
    .getByRole("region", { name: "Settlement summary table", exact: true })
    .getByRole("row")
    .filter({
      has: page.getByRole("link", { name: "SET-DEMO-01", exact: true }),
    });
  await expect(row).toContainText("GH₵142.00 gross");
  await expect(row).toContainText("GH₵3.00 recorded fee");
  await expect(row).toContainText("GH₵139.00 transfer");
  await shot(page, "A60-settlement142-fee3-transfer139.png");
  await page.getByRole("link", { name: "Income", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Income source ledger", exact: true }),
  ).not.toContainText("SET-DEMO-01");
  expect(
    reportRows(await state(page), "Customer receipts", reportActor).some(
      (r) => r.sourceId === "SET-DEMO-01",
    ),
  ).toBe(false);
});
test("C: paid subscription unknown amount, four entitlements and two fulfilled services remain separate from earned revenue", async ({
  page,
}) => {
  await load(page);
  await page.goto("/income-ledger");
  await page.getByLabel("Include undated source snapshots separately").check();
  await page
    .getByLabel("Income customer", { exact: true })
    .selectOption("CUS-AMA");
  await page
    .getByRole("button", { name: "Inspect PAY-SUB-AMA01", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "Exactly four monthly collection slots",
  );
  await expect(page.getByRole("dialog")).toContainText("2 fulfilled of 4");
  await expect(page.getByRole("dialog")).toContainText("Not calculated");
  await expect(
    page
      .getByRole("dialog")
      .locator(".detail-list > div")
      .filter({
        has: page.getByText("Accepted price / payment amount", { exact: true }),
      }),
  ).toContainText("Amount not recorded");
  await shot(page, "A61-subscription-four-slots-recognition-unresolved.png");
  await page
    .getByRole("link", {
      name: "Open subscription entitlement ledger",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/subscriptions\/SUB-FEB-AMA/);
  await page
    .getByRole("link", { name: "Return to financial report", exact: true })
    .click();
  await expect(
    page.getByLabel("Include undated source snapshots separately"),
  ).toBeChecked();
});
test("D: salary2850 terms/1700paid/1150outstanding and supplier sources are not duplicate expenses", async ({
  page,
}) => {
  await load(page);
  await page.goto("/financial-overview");
  expect(
    salaryReportMetrics(await state(page), reportActor, defaultReportFilters()),
  ).toMatchObject({
    obligations: 285000,
    paidCurrent: 170000,
    outstandingCurrent: 115000,
  });
  const salary = card(page, "Salary obligations and settlements");
  await expect(salary).toContainText("GH₵2,850.00");
  await expect(salary).toContainText("GH₵1,700.00");
  await expect(salary).toContainText("GH₵1,150.00");
  await page.goto("/profit-loss");
  const costRows = page.getByRole("region", {
    name: "Provisional cost source table",
    exact: true,
  });
  await expect(costRows).not.toContainText("SALPAY-YAW-500");
  await expect(costRows).not.toContainText("SPAY-TCW-01");
  await shot(page, "A63-obligation-costs-not-payments.png");
  await page.goto("/suppliers/SUP-DEMO-01");
  await expect(
    page.getByText("GH₵5,200.00", { exact: true }).first(),
  ).toBeVisible();
});
test("E: fuel20L issued is not consumption and minus2L variance has no recognised financial loss", async ({
  page,
}) => {
  await load(page);
  await page.goto("/reports?kind=Fuel");
  const rows = page.getByRole("region", {
    name: "Report result table",
    exact: true,
  });
  await expect(rows).toContainText("REPORT-FI-12");
  await expect(rows).toContainText("12 L");
  await expect(rows).toContainText("8 L");
  await expect(rows).toContainText("-2 L");
  await expect(rows).toContainText("Consumption / costing unmeasured");
  await expect(rows).not.toContainText("GH₵0.00");
  expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(40000);
  await shot(page, "A64-fuel-issues-and-unvalued-variance.png");
  await page.goto("/profit-loss");
  await expect(card(page, "Provisional basis — incomplete")).toContainText(
    "Not measured",
  );
  await expect(card(page, "Provisional basis — incomplete")).toContainText(
    "Not calculated",
  );
});
test("F: actual pending adjustment, accepted mapping once, preserved original180 amount and traceable reversal", async ({
  page,
}) => {
  await load(page);
  const initial = reportingFixture();
  await propose(page);
  await accept(page);
  expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("pending");
  expect(
    reportingExpenseCategory(
      await state(page),
      "EXP-NET-DEMO-01",
      "Communication and software",
    ),
  ).toBe("Communication and software");
  await shot(page, "A62-pending-mapping-no-financial-effect.png");
  const before = companyMoney(await state(page));
  await approval(page);
  await accept(page);
  const s = await state(page);
  expect(reportingExpenseCategory(s, "EXP-NET-DEMO-01", "Original")).toBe(
    "Software and communication",
  );
  expect(companyMoney(s)).toEqual(before);
  expect(s.purchasingEvents).toEqual(initial.purchasingEvents);
  await shot(page, "A62-accepted-mapping-original-history.png");
  await approval(page);
  await expect(page.getByRole("alert")).toContainText("no longer pending");
  await expect(
    page.getByRole("button", { name: "Accept reporting action", exact: true }),
  ).toBeDisabled();
  await shot(page, "A62-duplicate-mapping-blocked.png");
  await page
    .getByRole("button", { name: "Back to adjustment", exact: true })
    .click();
  await page.goto("/expenses/EXP-NET-DEMO-01");
  await expect(card(page, "Reporting classification")).toContainText(
    "Software and communication",
  );
  await expect(
    page.getByText("GH₵180.00", { exact: true }).first(),
  ).toBeVisible();
  await page.goto("/financial-adjustments");
  await approval(page, "ADJ-B12-NET", "Review reversal", true);
  await accept(page);
  expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("reverse");
  expect(
    reportingExpenseCategory(
      await state(page),
      "EXP-NET-DEMO-01",
      "Communication and software",
    ),
  ).toBe("Communication and software");
});
test("G: stale competing proposal and rejected review retain accepted classification and money", async ({
  page,
}) => {
  await load(page);
  await propose(page, "FIRST");
  await accept(page);
  await propose(page, "SECOND");
  await accept(page);
  await approval(page, "FIRST");
  await accept(page);
  const before = await state(page);
  await approval(page, "SECOND");
  await expect(page.getByRole("alert")).toContainText("stale");
  await expect(
    page.getByRole("button", { name: "Accept reporting action", exact: true }),
  ).toBeDisabled();
  await shot(page, "A62-stale-proposal-preserves-current-map.png");
  await page
    .getByRole("button", { name: "Back to adjustment", exact: true })
    .click();
  await approval(page, "SECOND", "Review rejection");
  await accept(page);
  expect(adjustmentState(await state(page), "SECOND")).toBe("reject");
  expect(companyMoney(await state(page))).toEqual(companyMoney(before));
});
test("H: incomplete or empty selected period never fabricates recognised revenue, consumption or complete profit", async ({
  page,
}) => {
  await load(page);
  await page.goto("/profit-loss");
  await expect(page.getByRole("status")).toContainText(
    "Profit: Not calculated",
  );
  await page
    .getByLabel("Profit vehicle context", { exact: true })
    .selectOption("FUEL-TEST-A");
  await expect(card(page, "Unallocated operating costs")).toContainText(
    "EXP-NET-DEMO-01",
  );
  await expect(page.getByRole("status")).toContainText("Not calculated");
  await page
    .getByLabel("Reporting period preset", { exact: true })
    .selectOption("today");
  await expect(
    page.getByLabel("Report start date", { exact: true }),
  ).toHaveValue(new Date().toISOString().slice(0, 10));
  await expect(page.getByRole("status")).toContainText("Not calculated");
  await expect(
    page.getByText("No matching dated verified price components.", {
      exact: true,
    }),
  ).toBeVisible();
  await shot(page, "A63-incomplete-empty-period-no-profit.png");
});
test("I: filtered report chart/table share source rows and an actual CSV download contains the selected records", async ({
  page,
}) => {
  await load(page);
  await page.goto("/reports?kind=Fuel");
  await page
    .getByLabel("Report vehicle", { exact: true })
    .selectOption("FUEL-TEST-B");
  const result = page.getByRole("region", {
    name: "Report result table",
    exact: true,
  });
  await expect(result).toContainText("REPORT-FI-8");
  await expect(result).not.toContainText("REPORT-FI-12");
  const r = filterReportRows(
    reportRows(await state(page), "Fuel", reportActor),
    { ...defaultReportFilters(), vehicleId: "FUEL-TEST-B" },
  );
  expect(r).toHaveLength(1);
  await expect(
    card(page, "Known recorded amounts by source category"),
  ).toContainText("1 filtered source records");
  const downloaded = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download filtered CSV", exact: true })
    .click();
  const download = await downloaded;
  const target = path.join(output, "A64-filtered-fuel.csv");
  await download.saveAs(target);
  const csv = await fs.readFile(target, "utf8");
  expect(csv).toContain("REPORT-FI-8");
  expect(csv).not.toContain("REPORT-FI-12");
  expect(csv).toContain(',8000,"mL",');
  expect(csv).toContain('"2027-02-01","2027-02-28"');
  await expect(page.getByRole("status")).toContainText(
    "CSV download generated for 1",
  );
  await shot(page, "A64-filtered-report-real-csv.png");
});
test("J: accepted500 transfer is paired and conserved without appearing as income or operating expense", async ({
  page,
}) => {
  await load(page);
  await page.goto("/reports?kind=Money+movements");
  const rows = page
    .getByRole("region", { name: "Report result table", exact: true })
    .locator("tbody tr")
    .filter({
      has: page.getByRole("link", { name: "TRF-MOMO-BANK-500", exact: true }),
    });
  await expect(rows).toHaveCount(2);
  expect(
    reportRows(await state(page), "Money movements", reportActor)
      .filter((r) => r.sourceId === "TRF-MOMO-BANK-500")
      .reduce((n, r) => n + r.amountPesewas!, 0),
  ).toBe(0);
  await shot(page, "A64-internal-transfer-paired-net-zero.png");
  await page
    .getByLabel("Report family", { exact: true })
    .selectOption("Customer receipts");
  await expect(
    page.getByRole("region", { name: "Report result table", exact: true }),
  ).not.toContainText("TRF-MOMO-BANK-500");
});
test("K: schema10 migration does not write on hydration; accepted mapping saves11, refresh and confirmed reset are coherent", async ({
  page,
}) => {
  const old = legacySnapshot(reportingFixture(), 10),
    raw = JSON.stringify({
      version: 10,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
  await page.goto("/financial-overview");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await propose(page);
  await accept(page);
  await approval(page);
  await accept(page);
  const saved = await state(page);
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).version,
      key,
    ),
  ).toBe(14);
  for (const k of [
    "financialEvents",
    "purchasingEvents",
    "treasuryEvents",
    "inventoryEvents",
    "fuelEvents",
    "vehicles",
    "bookings",
    "entitlementEvents",
  ] as const)
    expect(saved[k]).toEqual(old[k]);
  await page.reload();
  expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("approve");
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  expect(await state(page)).toEqual(saved);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect(await state(page)).toEqual(seedBusiness());
  await page.goto("/financial-overview");
  expect(
    salaryReportMetrics(await state(page), reportActor, defaultReportFilters())
      ?.paidCurrent,
  ).toBe(120000);
});
test("read-only reports hide payroll/fuel and cannot approve adjustments or export restricted evidence", async ({
  page,
}) => {
  await load(page);
  await propose(page);
  await accept(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await approval(page);
  await page
    .getByLabel("I reviewed this reporting adjustment and its source")
    .check();
  await expect(
    page.getByRole("button", { name: "Accept reporting action", exact: true }),
  ).toBeDisabled();
  await shot(page, "A62-read-only-approval-denied.png");
  await page
    .getByRole("button", { name: "Back to adjustment", exact: true })
    .click();
  await page
    .getByRole("navigation", {
      name: "Financial reporting navigation",
      exact: true,
    })
    .getByRole("link", { name: "Reports", exact: true })
    .click();
  for (const kind of ["Payroll", "Fuel"]) {
    await page.getByLabel("Report family", { exact: true }).selectOption(kind);
    await expect(page.getByRole("alert")).toContainText(
      "cannot access this report family",
    );
    await expect(
      page.getByRole("button", { name: "Download filtered CSV", exact: true }),
    ).toHaveCount(0);
  }
  await shot(page, "A64-restricted-fuel-report.png");
});
test("failed approval save keeps pending proposal and retries the same reviewed mapping once", async ({
  page,
}) => {
  await load(page);
  await propose(page);
  await accept(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await approval(page);
  await page
    .getByLabel("I reviewed this reporting adjustment and its source")
    .check();
  await page
    .getByRole("button", { name: "Accept reporting action", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("pending");
  await shot(page, "A62-failed-approval-no-partial-effect.png");
  await page
    .getByRole("button", { name: "Accept reporting action", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("approve");
});
test("CSV text quoting and formula protection survive a real browser export of an arbitrary draft source", async ({
  page,
}) => {
  let s = reportingFixture();
  s = fixtureAction(s, {
    type: "purchasing",
    reviewed: true,
    change: {
      kind: "expense-create",
      record: {
        id: "CSV-TEXT-DRAFT",
        description: "Untrusted text export study",
        category: "Communication and software",
        amountPesewas: 123,
        sourceDate: "2027-02-19",
        recordedDate: "2027-02-19",
        supplierId: null,
        invoiceId: null,
        evidenceRef: '=SUM(1,2)\n"quoted"',
        vehicleId: null,
        employeeId: null,
        status: "Draft",
      },
      note: "Safe CSV source text, no incurred expense or payment",
    },
  });
  await load(page, s);
  await page.goto("/reports?kind=Operating+costs");
  await page.getByLabel("Report status", { exact: true }).selectOption("Draft");
  const wait = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download filtered CSV", exact: true })
    .click();
  const download = await wait,
    target = path.join(output, "A64-safe-draft-text.csv");
  await download.saveAs(target);
  const csv = await fs.readFile(target, "utf8");
  expect(csv).toContain('"\u0027=SUM(1,2)\n""quoted"""');
  expect(csv).toContain("Draft, not incurred");
  expect(csv).not.toContain("EXP-REPAIR-DEMO-01");
});
test("all five primaries and compact source columns remain usable at1024 and390 without page overflow", async ({
  page,
}) => {
  // Full UI setup plus ten captures uses the same bounded budget as the
  // comprehensive fuel capture journey; individual assertions stay unchanged.
  test.setTimeout(120000);
  await load(page);
  await propose(page);
  await accept(page);
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, id, title] of [
      ["/financial-overview", "A60", "Financial overview"],
      ["/income-ledger", "A61", "Income and earned-revenue ledger"],
      ["/financial-adjustments", "A62", "Financial adjustments"],
      ["/profit-loss", "A63", "Provisional profit and loss"],
      ["/reports?kind=Money+movements", "A64", "Reports and analytics"],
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
      if (width === 390 && id !== "A62") {
        const region = page.getByRole("region", {
          name:
            id === "A60"
              ? "Settlement summary table"
              : id === "A61"
                ? "Income source ledger"
                : id === "A63"
                  ? "Provisional cost source table"
                  : "Report result table",
          exact: true,
        });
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
