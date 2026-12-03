import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { legacySnapshot } from "../src/test/legacy";
const output = path.resolve(
    evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
      "../../docs/evidence/admin-frontend-acceptance-v02",
  ),
  key = "dumpiit.admin.synthetic.v1";
test.use({ storageState: { cookies: [], origins: [] } });
const external = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const requests: string[] = [];
  external.set(page, requests);
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:5173/") &&
      !r.url().startsWith("data:") &&
      !r.url().startsWith("blob:")
    )
      requests.push(r.url());
  });
});
test.afterEach(({ page }) => expect(external.get(page)).toEqual([]));
async function shot(page: Page, name: string) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, { path: path.join(output, name), fullPage: true });
}
async function save(page: Page, button: string) {
  await page.getByRole("button", { name: button, exact: true }).click();
  await page
    .getByRole("button", { name: "Confirm save draft", exact: true })
    .click();
}
test("Journey A: catalogue draft validation, persistence and original usage", async ({
  page,
}) => {
  await page.goto("/catalogue");
  await page
    .getByRole("button", { name: "Create service draft", exact: true })
    .click();
  await page.getByLabel("Code", { exact: true }).fill("SVC-TEST-01");
  await page.getByLabel("Name", { exact: true }).fill("Test-only service");
  await page
    .getByLabel("Description", { exact: true })
    .fill("Synthetic proposal only; eligibility unresolved.");
  await save(page, "Review service draft");
  await expect(
    page.getByRole("article", { name: "Test-only service", exact: true }),
  ).toContainText("Draft");
  await page.goto("/");
  await page
    .getByRole("link", { name: "Catalogue & pricing", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("article", { name: "Test-only service", exact: true }),
  ).toContainText("Unresolved");
  await page
    .getByRole("button", { name: "Open Test-only service", exact: true })
    .click();
  await expect(
    page.getByRole("textbox", { name: "Description", exact: true }),
  ).toHaveValue("Synthetic proposal only; eligibility unresolved.");
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await page
    .getByRole("button", { name: "Open Bin washing", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("COL-B01-03");
  await expect(page.getByLabel("Name", { exact: true })).toBeDisabled();
  await page
    .getByRole("button", { name: "Create draft revision", exact: true })
    .click();
  await page
    .getByLabel("Name", { exact: true })
    .fill("Washing revision fixture");
  await save(page, "Review service draft");
  await expect(
    page.getByRole("article", {
      name: "Washing revision fixture",
      exact: true,
    }),
  ).toContainText("Revision of SVC-WASH");
  await shot(page, "A12-catalogue-drafts.png");
});
test("Journey B: monthly draft remains four and original subscriptions stay intact", async ({
  page,
}) => {
  await page.goto("/plans");
  await page
    .getByRole("link", { name: "Open Monthly · four collections", exact: true })
    .click();
  await expect(page.getByLabel("Included collections")).toHaveValue("4");
  await expect(page.getByLabel("Included collections")).toBeDisabled();
  await page
    .getByRole("button", { name: "Review publication", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Publication blocked");
  await page.getByRole("button", { name: "Keep draft", exact: true }).click();
  await page
    .getByRole("link", { name: "Create plan revision", exact: true })
    .click();
  await page
    .getByLabel("Plan name", { exact: true })
    .fill("Monthly revision fixture");
  await page.getByLabel("Included collections").fill("5");
  await page.getByRole("button", { name: "Save plan draft" }).click();
  await expect(page.getByRole("alert")).toContainText("exactly four");
  await expect(
    page.getByRole("button", { name: "Confirm save draft" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByLabel("Included collections").fill("4");
  await save(page, "Save plan draft");
  await page.reload();
  await expect(
    page.getByRole("row").filter({ hasText: "Monthly revision fixture" }),
  ).toContainText("Exactly 4");
  await expect(
    page
      .getByRole("row")
      .filter({ hasText: "PLAN-MONTHLY-01" })
      .filter({ hasText: "Policy incomplete" }),
  ).toContainText("5 source bookings");
  await shot(page, "A13-plan-versions.png");
  await page
    .getByRole("link", { name: "Open Monthly revision fixture", exact: true })
    .click();
  await page.getByLabel("Illustration month").fill("2027-04");
  await expect(page.getByText(/2027-04-\d{2} · Proposed only/)).toHaveCount(4);
  await expect(page.getByText("2027-04-30 · Proposed only")).toHaveCount(0);
  await shot(page, "A14-four-collection-draft.png");
  await page.goto("/bookings/COL-B01-05");
  await expect(page.locator(".price-list")).toContainText("Monthly included");
  await expect(
    page.getByText("Included package · Sample record", { exact: false }),
  ).toBeVisible();
});
test("Journey C/G: pricing successor comparison preserves source version and GH₵42 booking", async ({
  page,
}) => {
  await page.goto("/pricing");
  await page
    .getByRole("link", { name: "Create pricing successor", exact: true })
    .click();
  await page
    .getByLabel("Version name", { exact: true })
    .fill("Pricing successor fixture");
  await page.getByLabel("Effective from", { exact: true }).fill("2027-02-16");
  await page
    .getByLabel("Pricing change reason")
    .fill("Synthetic medium 20 to21; accepted work unchanged.");
  await page
    .getByLabel("collection Medium rate (GHS)", { exact: true })
    .fill("21.00");
  await save(page, "Save pricing draft");
  await page.reload();
  const row = page
    .getByRole("row")
    .filter({ hasText: "Pricing successor fixture" });
  await expect(row).toContainText("Draft");
  const href = await row
    .getByRole("link", { name: /^Open PRICE-DRAFT/ })
    .getAttribute("href");
  await row.getByRole("link", { name: /^Open PRICE-DRAFT/ }).click();
  await expect(
    page.getByLabel("collection Medium rate (GHS)", { exact: true }),
  ).toHaveValue("21.00");
  await shot(page, "A16-saved-pricing-draft.png");
  await page.getByRole("link", { name: "Preview these rules" }).click();
  await page.getByLabel("Wash Medium", { exact: true }).fill("1");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵43.00");
  await page.goto("/bookings/COL-B01-03");
  await expect(page.getByText("GH₵42.00", { exact: true })).toBeVisible();
  await expect(
    page.getByText("Pricing reference: SAMPLE-PRICE-01", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Inspect preserved pricing reference" })
    .click();
  await expect(
    page
      .getByRole("row")
      .filter({ hasText: "Collection" })
      .filter({ hasText: "Medium" }),
  ).toContainText("GH₵20.00");
  await expect(
    page.getByRole("link", { name: "Create successor draft", exact: true }),
  ).toBeVisible();
  await page.goto(href!);
  await page
    .getByRole("button", { name: "Review publication proposal" })
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "Publication proposal only; no activation",
  );
  await page
    .getByRole("button", { name: "Record publication proposal" })
    .click();
  await expect(
    page.getByRole("row").filter({ hasText: "Pricing successor fixture" }),
  ).toContainText("Proposed");
  await shot(page, "A15-price-version-proposal.png");
  await page.goto("/");
  await expect(
    page
      .getByRole("region", { name: "Settlement summary", exact: true })
      .locator("strong"),
  ).toHaveText("GH₵82.00");
});
test("Journey D/E: exact components, quantities, washing and temporary rubbish inclusion", async ({
  page,
}) => {
  await page.goto("/price-preview");
  await expect(
    page.getByRole("button", { name: "No washing", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵35.00");
  await page.getByLabel("Wash Medium", { exact: true }).fill("1");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵42.00");
  await expect(
    page.getByRole("button", { name: "All bins", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await shot(page, "A17-calculated-42.png");
  await page.getByLabel("Medium bins", { exact: true }).fill("2");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵62.00");
  await page.getByLabel("Medium bins", { exact: true }).fill("1");
  await page.getByLabel("Temporary Medium", { exact: true }).fill("1");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵50.00");
  await expect(
    page
      .locator(".price-line")
      .filter({ hasText: "Optional temporary (retrieval + rubbish included)" }),
  ).toHaveCount(1);
  await shot(page, "A17-calculated-50.png");
  await page.getByRole("button", { name: "No washing", exact: true }).click();
  await expect(
    page.getByLabel("Temporary Medium", { exact: true }),
  ).toHaveValue("0");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵35.00");
  await page
    .getByRole("checkbox", { name: "Garden waste", exact: true })
    .check();
  await expect(page.getByTestId("price-total")).toHaveText("GH₵45.00");
  await page.getByLabel("Collection date").fill("2027-02-18");
  await expect(page.getByRole("alert")).toContainText("unavailable");
  await expect(page.getByTestId("price-total")).toHaveCount(0);
});
test("Journey F: invalid quantities, unknown waste/vehicle, unconfigured fees and duplicate rules block totals", async ({
  page,
}) => {
  await page.goto("/price-preview");
  await page.getByLabel("Medium bins", { exact: true }).fill("0");
  await expect(page.getByRole("alert")).toContainText(
    "Select at least one bin",
  );
  await page.getByLabel("Medium bins", { exact: true }).fill("-1");
  await expect(page.getByRole("alert")).toContainText("whole");
  await page.getByLabel("Medium bins", { exact: true }).fill("1");
  await page.getByLabel("Preview vehicle").selectOption("VEH-BOX");
  await expect(page.getByRole("alert")).toContainText(
    "Binned fixture includes transport",
  );
  await page.getByLabel("Preview vehicle").selectOption("included");
  await page.getByRole("checkbox", { name: /Rubber\/plastic/ }).check();
  await expect(page.getByRole("alert")).toContainText("unresolved");
  await expect(page.getByTestId("price-total")).toHaveCount(0);
  await shot(page, "A17-unresolved-material.png");
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await page.getByLabel("Enable special Any", { exact: true }).uncheck();
  await page.getByLabel("Effective from", { exact: true }).fill("2027-02-16");
  await page.getByRole("link", { name: "Preview these rules" }).click();
  await page.getByRole("checkbox", { name: /Rubber\/plastic/ }).uncheck();
  await expect(page.getByRole("alert")).toContainText(
    "Missing or conflicting Special date",
  );
  await expect(page.getByTestId("price-total")).toHaveCount(0);
  await page.getByRole("link", { name: "Open pricing configuration" }).click();
  await expect(
    page.getByLabel("Enable special Any", { exact: true }),
  ).not.toBeChecked();
  await page
    .getByRole("button", { name: "Add pricing rule", exact: true })
    .click();
  await page.getByRole("button", { name: "Save pricing draft" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Conflicting enabled rules",
  );
  await expect(
    page.getByRole("button", { name: "Confirm save draft" }),
  ).toBeDisabled();
});
test("included collection and separate loose-load branches preserve explicit fixture eligibility", async ({
  page,
}) => {
  await page.goto("/price-preview");
  await page.getByLabel("Preview plan").selectOption("PLAN-MONTHLY-01");
  await expect(page.getByRole("alert")).toContainText("O1/O3");
  await page.getByLabel("Collection date").fill("2027-02-19");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵0.00");
  await page.getByLabel("Wash Medium", { exact: true }).fill("1");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵7.00");
  await page.getByLabel("Preview plan").selectOption("PLAN-PAYG-01");
  await page.getByLabel("Preview service type").selectOption("Loose load");
  await page.getByLabel("Loose item quantity").fill("6");
  await page
    .getByRole("checkbox", { name: "General household waste", exact: true })
    .uncheck();
  await page
    .getByRole("checkbox", { name: "Bulky items", exact: true })
    .check();
  await expect(page.getByRole("alert")).toContainText("compatibility");
  await page.getByLabel("Preview vehicle").selectOption("VEH-BOX");
  await expect(page.getByTestId("price-total")).toHaveText("GH₵114.00");
  await shot(page, "A17-compatible-loose-114.png");
});
test("Journey H: new pricing persistence survives reload and confirmed reset restores original fixtures", async ({
  page,
}) => {
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await page
    .getByLabel("collection Medium rate (GHS)", { exact: true })
    .fill("23.00");
  await save(page, "Save pricing draft");
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await page.reload();
  await expect(
    page.getByLabel("collection Medium rate (GHS)", { exact: true }),
  ).toHaveValue("23.00");
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page.getByRole("button", { name: "Keep local work" }).click();
  await page.reload();
  await expect(
    page.getByLabel("collection Medium rate (GHS)", { exact: true }),
  ).toHaveValue("23.00");
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await expect(
    page.getByLabel("collection Medium rate (GHS)", { exact: true }),
  ).toHaveValue("22.00");
  await page.reload();
  expect(
    await page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key)!).version,
      key,
    ),
  ).toBe(14);
});
test("v1 migration preserves an accepted assignment, area change and price through refresh", async ({
  page,
}) => {
  await page.goto("/dispatch?booking=COL-B01-03");
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-007");
  await page
    .getByLabel("Company vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm assignment", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("accepted");
  const stored = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    key,
  );
  const old = legacySnapshot(stored.business, 1);
  old.communities = old.communities.map((c) => ({
    ...c,
    name: "Spintex sample",
  }));
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), {
    key,
    raw: JSON.stringify({ ...stored, version: 1, business: old }),
  });
  const raw = await page.evaluate((key) => localStorage.getItem(key), key);
  await page.reload();
  await expect(page.getByRole("alert")).toHaveCount(0);
  expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBe(
    raw,
  );
  await page.goto("/bookings/COL-B01-03");
  await expect(page.getByRole("tabpanel")).toContainText("Yaw Owusu");
  await expect(page.getByText("GH₵42.00", { exact: true })).toBeVisible();
  await expect(
    page.getByText("Accepted location: Spintex / Baatsona", { exact: true }),
  ).toBeVisible();
  await page.goto("/pricing");
  await expect(
    page.getByRole("link", { name: "Open SAMPLE-PRICE-01", exact: true }),
  ).toBeVisible();
});
test("save failure and read-only permission retain price drafts without committing them", async ({
  page,
}) => {
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page
    .getByLabel("collection Medium rate (GHS)", { exact: true })
    .fill("24.00");
  await page.getByRole("button", { name: "Save pricing draft" }).click();
  await page.getByRole("button", { name: "Confirm save draft" }).click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await expect(
    page.getByLabel("collection Medium rate (GHS)", { exact: true }),
  ).toHaveValue("24.00");
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Save pricing draft" }).click();
  await page.getByRole("button", { name: "Confirm save draft" }).click();
  await expect(page.getByRole("alert")).toContainText("Restricted action");
});
test("A12–A17 remain usable at 1024px and preserve local artwork", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [route, id, title] of [
    ["/catalogue?kind=Bin", "A12", "Service catalogue"],
    ["/plans", "A13", "Plan definitions"],
    ["/plans/PLAN-MONTHLY-01", "A14", "Plan definition editor"],
    ["/pricing", "A15", "Pricing versions"],
    ["/pricing/SAMPLE-PRICE-02", "A16", "Pricing rule editor"],
    ["/price-preview", "A17", "Automatic price preview"],
  ]) {
    await page.goto(route);
    await expect(
      page.getByRole("heading", { name: title, level: 1 }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await shot(page, `${id}-1024.png`);
    if (id === "A16")
      expect(
        await page
          .getByLabel("Size collection-Medium", { exact: true })
          .evaluate((el) => el.clientWidth),
      ).toBeGreaterThanOrEqual(110);
    if (id === "A12")
      expect(
        await page
          .locator(".catalogue-image")
          .evaluateAll((imgs) =>
            imgs.every(
              (img) =>
                (img as HTMLImageElement).complete &&
                (img as HTMLImageElement).naturalWidth > 0,
            ),
          ),
      ).toBe(true);
  }
  expect(errors).toEqual([]);
});
