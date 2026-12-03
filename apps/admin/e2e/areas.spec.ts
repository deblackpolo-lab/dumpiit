import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
const output = path.resolve(
  evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
    "../../docs/evidence/admin-frontend-acceptance-v02",
);
const key = "dumpiit.admin.synthetic.v1";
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
async function shot(page: Page, name: string) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, { path: path.join(output, name), fullPage: true });
}
async function review(page: Page) {
  await page
    .getByRole("button", { name: "Review change", exact: true })
    .click();
}
async function configure(page: Page) {
  await page.goto("/areas");
  await page.getByRole("link", { name: "Open Baatsona", exact: true }).click();
  await page
    .getByRole("button", { name: "Edit coverage", exact: true })
    .click();
  await page.getByLabel("Tuesday", { exact: true }).check();
  await page
    .getByLabel("Service restrictions")
    .fill("Synthetic test: general waste; other materials need review.");
  await page
    .getByLabel("Change reason")
    .fill("Reviewable synthetic coverage update.");
  await review(page);
}
test("Journey A: coverage configuration survives reopening and browser refresh", async ({
  page,
}) => {
  await configure(page);
  await expect(page.getByRole("dialog")).toContainText("Affected bookings: 7");
  await page
    .getByRole("button", { name: "Accept configuration", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByText("Tuesday, Friday", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Tuesday, Friday", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Synthetic test: general waste; other materials need review.",
      { exact: true },
    ),
  ).toBeVisible();
  await shot(page, "A10-persisted-coverage.png");
  await page
    .getByRole("link", { name: "Open booking COL-B01-03", exact: true })
    .click();
  await expect(page.getByText("GH₵42.00")).toBeVisible();
  await expect(page.getByRole("tabpanel")).toContainText(
    "15 Feb 2027 · 09:00–12:00",
  );
});
test("Journey B/C/E: calendar derives reservations and blocks invalid capacity or closure", async ({
  page,
}) => {
  await page.goto("/calendar?area=SUB-BA01&date=2027-02-15");
  await expect(
    page.getByRole("button", { name: "2027-02-15 Full", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".calendar-layout .detail-list")).toContainText(
    "5 / 5",
  );
  await expect(page.locator(".calendar-layout .detail-list")).toContainText(
    "2 / 2",
  );
  await expect(page.locator(".calendar-layout .detail-list")).toContainText(
    "1 / 2",
  );
  await shot(page, "A11-reservations.png");
  await page.getByRole("button", { name: "Edit date availability" }).click();
  await page.getByLabel("Collection slots", { exact: true }).fill("4");
  await page.getByLabel("Change reason").fill("Test insufficient capacity.");
  await review(page);
  await expect(page.getByRole("alert")).toContainText(
    "5 reservations exceed 4",
  );
  await expect(
    page.getByRole("button", { name: "Accept configuration" }),
  ).toBeDisabled();
  await shot(page, "A11-capacity-rejected.png");
  await page.getByRole("alert").scrollIntoViewIfNeeded();
  await shot(page, "A11-capacity-rejected-actions.png");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByLabel("Collection slots", { exact: true }).fill("5");
  await page
    .getByLabel("Date availability", { exact: true })
    .selectOption("Closed");
  await review(page);
  await expect(page.getByRole("alert")).toContainText("accepted work exists");
  await expect(
    page.getByRole("button", { name: "Accept configuration" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Discard change" }).click();
  await page
    .getByRole("link", { name: "Open booking COL-B01-03", exact: true })
    .click();
  await expect(page.getByText("GH₵42.00")).toBeVisible();
  await expect(page.getByRole("tabpanel")).toContainText("Not started");
  await expect(page.getByRole("tabpanel")).toContainText(
    "15 Feb 2027 · 09:00–12:00",
  );
  await page
    .getByRole("link", { name: "Service calendar", exact: true })
    .click();
  await page
    .getByRole("button", { name: "2027-02-18 Closure", exact: true })
    .click();
  await expect(page.locator(".calendar-layout")).toContainText("Closed date");
  await expect(
    page.getByRole("row").filter({ hasText: "COL-B01-03" }),
  ).toHaveCount(0);
  // The existing unresolved paid request cannot gain eligibility on an unavailable date.
  await page.goto("/dispatch?booking=PAY-B01-06");
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-007");
  await page
    .getByLabel("Company vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "does not permit dispatch",
  );
});
test("Journey D: area/calendar context connects to dispatch and all accepted state persists", async ({
  page,
}) => {
  await page.goto("/bookings/COL-B01-03");
  await page
    .getByRole("link", { name: "Service calendar", exact: true })
    .click();
  await expect(page).toHaveURL(/area=SUB-BA01&date=2027-02-15/);
  await page
    .getByRole("link", { name: "Open booking COL-B01-03", exact: true })
    .click();
  await page.getByRole("link", { name: "Assign work", exact: true }).click();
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
  await expect(page.getByRole("status")).toContainText(
    "Internal assignment accepted",
  );
  await page.goto("/routes?booking=COL-B01-03");
  await expect(
    page.getByRole("row").filter({ hasText: "COL-B01-03" }),
  ).toContainText("Yaw Owusu");
  await page.reload();
  await expect(
    page.getByRole("row").filter({ hasText: "COL-B01-03" }),
  ).toContainText("Not started");
  await page.goto("/");
  await expect(
    page.locator(".metric").filter({ hasText: "Unassigned" }),
  ).toContainText("1");
  await expect(
    page.getByText("5 / 5 collection reservations", { exact: false }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Service calendar", exact: true })
    .click();
  await expect(
    page.getByText("4 of 5 accepted collection reservations assigned.", {
      exact: false,
    }),
  ).toBeVisible();
  await shot(page, "A11-persisted-assignment.png");
});
test("Journey F: explicit reset discards accepted area changes only after confirmation", async ({
  page,
}) => {
  await configure(page);
  await page
    .getByRole("button", { name: "Accept configuration", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByText("Tuesday, Friday", { exact: true }),
  ).toBeVisible();
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page.getByRole("button", { name: "Keep local work" }).click();
  await page.reload();
  await expect(
    page.getByText("Tuesday, Friday", { exact: true }),
  ).toBeVisible();
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  await page.goto("/areas/SUB-BA01");
  await expect(page.getByText("Friday", { exact: true })).toBeVisible();
  await expect(
    page.getByText("1 retained configuration versions", { exact: true }),
  ).toBeVisible();
  await page.goto("/");
  await expect(
    page.locator(".metric").filter({ hasText: "Unassigned" }),
  ).toContainText("2");
  await page.reload();
  await expect(
    page.locator(".metric").filter({ hasText: "Unassigned" }),
  ).toContainText("2");
});
test("area editing uses stable IDs, validates duplicates, and keeps new locations unpublished", async ({
  page,
}) => {
  await page.goto("/areas");
  await page
    .getByRole("button", { name: "Add community", exact: true })
    .click();
  await page.getByLabel("Name", { exact: true }).fill(" spintex ");
  await review(page);
  await expect(page.getByRole("alert")).toContainText("already exists");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Test community");
  await review(page);
  await page.getByRole("button", { name: "Accept configuration" }).click();
  await page
    .getByRole("button", { name: "Add subarea to Test community", exact: true })
    .click();
  await page.getByLabel("Name", { exact: true }).fill("Test subarea");
  await review(page);
  await page.getByRole("button", { name: "Accept configuration" }).click();
  await expect(
    page.getByRole("row").filter({ hasText: "Test subarea" }),
  ).toContainText("Unpublished synthetic draft");
  await page
    .getByRole("button", { name: "Edit subarea Baatsona", exact: true })
    .click();
  await page.getByLabel("Name", { exact: true }).fill("Baatsona sample");
  await review(page);
  await expect(page.getByRole("dialog")).toContainText("Affected bookings: 9");
  await page.getByRole("button", { name: "Accept configuration" }).click();
  await page
    .getByRole("link", { name: "Open Baatsona sample", exact: true })
    .click();
  await expect(page).toHaveURL(/areas\/SUB-BA01$/);
  await page.reload();
  await page
    .getByRole("link", { name: "Open booking COL-B01-03", exact: true })
    .click();
  await expect(
    page.getByText("Accepted location: Spintex / Baatsona", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("GH₵42.00")).toBeVisible();
  await page.goto("/areas?q=not-present");
  await expect(
    page.getByText("No subareas match these filters."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await shot(page, "A09-hierarchy-drafts.png");
});
test("incompatible and corrupted storage need explicit recovery without silent replacement", async ({
  page,
}) => {
  await page.goto("/");
  for (const raw of [
    "{bad",
    JSON.stringify({ version: 999, dataset: "dumpiit-synthetic-demo" }),
  ]) {
    await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), {
      key,
      raw,
    });
    await page.reload();
    await expect(page.getByRole("alert")).toContainText(
      "Demo storage needs recovery",
    );
    expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBe(
      raw,
    );
    await page.locator(".account-button").click();
    await page
      .getByRole("button", { name: "Reset Demo Data", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
      .click();
    await expect(page.getByRole("alert")).toHaveCount(0);
  }
});
test("save failure, read-only permission and session recovery preserve the configuration draft", async ({
  page,
}) => {
  await page.goto("/areas/SUB-BA01");
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Edit coverage" }).click();
  await page
    .getByLabel("Change reason")
    .fill("Retain draft after test failure.");
  await review(page);
  await page.getByRole("button", { name: "Accept configuration" }).click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await expect(page.getByLabel("Change reason")).toHaveValue(
    "Retain draft after test failure.",
  );
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Edit coverage" }).click();
  await page.getByLabel("Change reason").fill("Read-only test.");
  await review(page);
  await page.getByRole("button", { name: "Accept configuration" }).click();
  await expect(page.getByRole("alert")).toContainText("Restricted action");
  await page.getByRole("button", { name: "Discard change" }).click();
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Expire sample session" }).click();
  await page.getByRole("button", { name: "Resume sample session" }).click();
  await page.getByLabel("Staff email address").fill("staff@example.test");
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("246810");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page).toHaveURL(/areas\/SUB-BA01$/);
});
test("A09–A11 remain usable at 1024px with keyboard-accessible forms and bounded calendar scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [route, name, title] of [
    ["/areas", "A09-1024.png", "Communities and subareas"],
    ["/areas/SUB-BA01", "A10-1024.png", "Area detail and coverage"],
    ["/calendar", "A11-1024.png", "Service calendar and capacity"],
  ]) {
    await page.goto(route);
    await expect(
      page.getByRole("heading", { name: title, level: 1 }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await shot(page, name);
  }
  await page.getByRole("button", { name: "Edit date availability" }).click();
  await page.getByLabel("Change reason").fill("Keyboard test draft.");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Edit date availability" }),
  ).toBeFocused();
  expect(errors).toEqual([]);
});
