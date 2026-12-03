import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { returnAma } from "./bin-helpers";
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
  await capture(page, { path: path.join(output, name), fullPage: true });
}
async function confirm(page: Page) {
  await page
    .getByRole("button", { name: "Confirm synthetic change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function stored(page: Page) {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!).business,
    key,
  );
}
async function profile(page: Page, value: string) {
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption(value);
  await page.getByRole("button", { name: "Close dialog" }).click();
}
async function assign(page: Page, booking = "COL-B01-05", driver = "DRV-007") {
  await page.goto(`/dispatch?booking=${booking}`);
  await page.getByLabel("Company driver", { exact: true }).selectOption(driver);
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
}
test("A/H: create two-address account, edit stable identity, refresh and confirmed reset", async ({
  page,
}) => {
  await page.goto("/customers");
  await page
    .getByRole("link", { name: "Create synthetic account", exact: true })
    .click();
  await page.getByRole("button", { name: "Review account changes" }).click();
  await expect(page.getByRole("alert")).toContainText("valid synthetic email");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page
    .getByLabel("Customer name", { exact: true })
    .fill("Review Test Stores");
  await page
    .getByLabel("Customer email", { exact: true })
    .fill("review.stores@example.test");
  await page.getByLabel("Customer account type").selectOption("Business");
  await page.getByLabel("Address 1 text").fill("15 Test Lane");
  await page.getByRole("button", { name: "Add service address" }).click();
  await page.getByLabel("Address 2 text").fill("17 Test Lane");
  await page
    .getByLabel("Profile change reason")
    .fill("Synthetic account review");
  await page.getByRole("button", { name: "Review account changes" }).click();
  await expect(page.getByRole("dialog")).toContainText("17 Test Lane");
  await confirm(page);
  const url = page.url();
  await expect(
    page.getByRole("heading", { name: "Review Test Stores · Business" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("17 Test Lane · Spintex / Baatsona", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edit account / addresses" }).click();
  await page
    .getByLabel("Customer name", { exact: true })
    .fill("Renamed Review Stores");
  await page.getByLabel("Customer phone").fill("+233 000 000 000");
  await page
    .getByLabel("Profile change reason")
    .fill("Synthetic contact correction");
  await page.getByRole("button", { name: "Review account changes" }).click();
  await confirm(page);
  expect(page.url()).toBe(url);
  await page.reload();
  const s = await stored(page),
    customer = s.customers.find(
      (c: { name: string }) => c.name === "Renamed Review Stores",
    );
  expect(
    s.addresses.filter(
      (a: { customerId: string }) => a.customerId === customer.id,
    ),
  ).toHaveLength(2);
  await shot(page, "A21-created-account.png");
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  await page.goto("/customers");
  await expect(page.getByRole("row")).toHaveCount(10);
  await page.reload();
  const reset = await stored(page);
  expect(
    reset.customers.some((c: { id: string }) => c.id === customer.id),
  ).toBe(false);
  expect(reset.subscriptions).toHaveLength(3);
  expect(reset.entitlements).toHaveLength(12);
  expect(reset.driverPeriods).toEqual([]);
});
test("B/H: four-slot monthly ledger rejects fifth proposal, keeps terms, and saves a no-payment draft", async ({
  page,
}) => {
  await page.goto(
    "/subscriptions?status=Active+sample&plan=PLAN-MONTHLY-01&area=SUB-BA01&q=Ama",
  );
  await expect(page.getByRole("row")).toHaveCount(2);
  await page
    .getByRole("link", { name: "Open SUB-FEB-AMA", exact: true })
    .click();
  await expect(page.getByRole("row")).toHaveCount(5);
  await expect(
    page.getByText("2 fulfilled · 1 reserved · 1 available · 0 unresolved"),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Original plan version", exact: true })
    .click();
  await expect(page.getByLabel("Included collections")).toHaveValue("4");
  await page.goBack();
  await page
    .getByRole("button", { name: "Review management proposal" })
    .click();
  await page.getByLabel("Requested included collections").fill("5");
  await page
    .getByLabel("Management review note")
    .fill("Test fifth included collection");
  await page
    .getByRole("button", { name: "Review subscription proposal" })
    .click();
  await expect(page.getByRole("alert")).toContainText("exactly four");
  await expect(
    page.getByRole("button", { name: "Confirm synthetic change" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByLabel("Requested included collections").fill("4");
  await page
    .getByRole("button", { name: "Review subscription proposal" })
    .click();
  await confirm(page);
  const before = await stored(page);
  await page.goto("/subscriptions/new");
  await page.getByLabel("Subscription customer").selectOption("CUS-AMA");
  await page
    .getByLabel("Subscription draft note")
    .fill("Proposed monthly service, activation unresolved");
  await page
    .getByLabel("Subscription change reason")
    .fill("Synthetic reviewed draft");
  await page.getByRole("button", { name: "Review subscription draft" }).click();
  await confirm(page);
  await expect(
    page.getByRole("heading", { name: "No paid period" }),
  ).toBeVisible();
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  const after = await stored(page);
  expect(after.payments).toEqual(before.payments);
  expect(after.entitlements).toEqual(before.entitlements);
  expect(after.bookings).toEqual(before.bookings);
  expect(
    after.subscriptions.find((s: { id: string }) => s.id === "SUB-FEB-AMA"),
  ).toEqual(
    before.subscriptions.find((s: { id: string }) => s.id === "SUB-FEB-AMA"),
  );
  await shot(page, "A19-saved-draft.png");
});
test("C: covered booking links to its entitlement and failed/retried completion fulfils once without PAYG charge", async ({
  page,
}) => {
  await page.goto("/bookings/COL-B01-05");
  await page
    .getByRole("link", { name: /Subscription and entitlement/ })
    .click();
  await expect(
    page.getByRole("row").filter({ hasText: "ENT-COL-B01-05-1" }),
  ).toContainText("Reserved");
  await page
    .getByRole("link", { name: "Open covered booking COL-B01-05" })
    .click();
  await page.getByRole("button", { name: "Back to subscription" }).click();
  await expect(page).toHaveURL(/SUB-COVERAGE-COL-B01-05/);
  await assign(page);
  const before = await stored(page);
  await page.goto("/routes?booking=COL-B01-05");
  for (const step of ["En route", "Arrived", "Waste emptied"])
    await page
      .getByRole("button", { name: `Record ${step}`, exact: true })
      .click();
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page
    .getByRole("button", { name: "Record Completed", exact: true })
    .click();
  await page.getByLabel("Agreed waste was emptied").check();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  const failed = await stored(page);
  expect(failed.entitlementEvents).toEqual(before.entitlementEvents);
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Record Completed", exact: true }),
  ).toHaveCount(0);
  const s = await stored(page);
  expect(
    s.entitlementEvents.filter(
      (e: { bookingId: string }) => e.bookingId === "COL-B01-05",
    ),
  ).toHaveLength(1);
  expect(s.payments).toEqual(before.payments);
  expect(
    s.bookings.find((b: { id: string }) => b.id === "COL-B01-05").charges,
  ).toEqual([]);
  await page.goto("/subscriptions/SUB-COVERAGE-COL-B01-05");
  await expect(
    page.getByRole("row").filter({ hasText: "ENT-COL-B01-05-1" }),
  ).toContainText("Fulfilled");
  await expect(
    page.getByText(/1 fulfilled · 0 reserved · 0 available · 3 unresolved/),
  ).toBeVisible();
  await shot(page, "A19-covered-fulfilled.png");
});
test("D: newer pricing draft preserves customer accepted GH₵42 and monthly snapshots", async ({
  page,
}) => {
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await page
    .getByLabel("collection Medium rate (GHS)", { exact: true })
    .fill("24.00");
  await page.getByRole("button", { name: "Save pricing draft" }).click();
  await page.getByRole("button", { name: "Confirm save draft" }).click();
  await expect(page).toHaveURL(/\/pricing$/);
  await page.goto("/customers/CUS-B01-3?tab=Bookings");
  await page
    .getByRole("link", { name: "COL-B01-03 · Adjoa Asare", exact: true })
    .click();
  await expect(page.getByText("GH₵42.00", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Back to customer" }).click();
  await expect(page).toHaveURL(/CUS-B01-3\?tab=Bookings/);
  const customerUrl = page.url();
  const originalState = await stored(page);
  await page.getByRole("button", { name: "Edit account / addresses" }).click();
  await page
    .getByLabel("Customer name", { exact: true })
    .fill("Adjoa Asare sample");
  await page
    .getByLabel("Customer email", { exact: true })
    .fill("adjoa.updated@example.test");
  await page
    .getByLabel("Profile change reason")
    .fill("Synthetic contact update preserving accepted work");
  await page.getByRole("button", { name: "Review account changes" }).click();
  await confirm(page);
  await page.goto(customerUrl);
  await page.reload();
  await expect(
    page.getByRole("link", {
      name: "COL-B01-03 · Adjoa Asare sample",
      exact: true,
    }),
  ).toBeVisible();
  const s = await stored(page);
  expect(s.bookings).toEqual(originalState.bookings);
  expect(s.bins).toEqual(originalState.bins);
  expect(s.payments).toEqual(originalState.payments);
  const terms = s.subscriptions.find(
    (x: { id: string }) => x.id === "SUB-FEB-AMA",
  ).terms;
  expect(terms.collections).toBe(4);
  expect(terms.amountPesewas).toBeNull();
  expect(terms.pricingReference).toBeNull();
  expect(
    s.bookings.find((b: { id: string }) => b.id === "COL-B01-03")
      .pricingReference,
  ).toBe("SAMPLE-PRICE-01");
  await page.goto("/subscriptions/SUB-FEB-AMA?tab=Paid+period");
  await expect(
    page.locator("p").filter({
      has: page.getByRole("link", { name: "PAY-REN-AMA01", exact: true }),
    }),
  ).toContainText("No new period or entitlement created");
  await shot(page, "A19-payment-coverage.png");
});
test("E: Ama original-return event updates customer and Routes; temporary bin stays owed after refresh and handover", async ({
  page,
}) => {
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await expect(page.getByText(/Ready at depot · return owed/)).toBeVisible();
  await returnAma(page);
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await expect(
    page.getByText("DMP-M01 · With Ama Mensah", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(/retrieval and included rubbish owed/),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("DMP-M01 · With Ama Mensah", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Simulate accepted return DMP-M01" }),
  ).toHaveCount(0);
  await shot(page, "A21-Ama-original-returned.png");
  const before = await stored(page);
  await page.goto("/routes?view=bins");
  const row = page.locator(".record-row").filter({ hasText: "DMP-M01" });
  await expect(row).toContainText("With Ama Mensah");
  await expect(row).toContainText("TMP-M01");
  await expect(row).toContainText("Retrieve TMP-M01 with included rubbish");
  await expect(row).toContainText("retrieval");
  await page.goto("/handover");
  await page
    .getByLabel("Handover note (required)")
    .fill(
      "Original DMP-M01 returned; TMP-M01 retrieval and included rubbish remain owed.",
    );
  await page
    .getByRole("button", { name: "Review and record handover" })
    .click();
  await page
    .getByRole("checkbox", { name: /I reviewed the listed unfinished work/ })
    .check();
  await page
    .getByRole("button", { name: "Record handover", exact: true })
    .click();
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await expect(
    page.getByText(/retrieval and included rubbish owed/),
  ).toBeVisible();
  const after = await stored(page);
  expect(after.payments).toEqual(before.payments);
  expect(after.entitlementEvents).toEqual(before.entitlementEvents);
  expect(after.custodyEvents).toHaveLength(1);
  await shot(page, "A21-custody-after-handover.png");
});
test("F: Yaw access revocation retains shared identity, unfinished and historical work, and blocks dispatch", async ({
  page,
}) => {
  await page.goto("/drivers/DRV-007");
  await expect(
    page.getByText(/DRV-007 · PERSON-007 · Linked employee EMP-007/),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Review driver access", exact: true })
    .click();
  await page
    .getByLabel("Driver access reason")
    .fill("Synthetic staff access review");
  await page
    .getByRole("button", { name: "Review access change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Revoked");
  await confirm(page);
  const s = await stored(page);
  expect(
    s.persons.filter((p: { id: string }) => p.id === "PERSON-007"),
  ).toHaveLength(1);
  expect(
    s.employees.find((p: { id: string }) => p.id === "EMP-007").personId,
  ).toBe("PERSON-007");
  expect(s.assignments).toHaveLength(2);
  await page.reload();
  await shot(page, "A23-revoked-retained-work.png");
  await page.goto("/drivers?access=false");
  await expect(
    page.getByRole("row").filter({ hasText: "Yaw Owusu" }),
  ).toContainText("Revoked");
  await page.goto("/dispatch?booking=COL-B01-05");
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-007");
  await page
    .getByLabel("Company vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("authorised");
  expect((await stored(page)).assignments).toEqual(s.assignments);
  await page.goto("/attention?q=DRV-007");
  await page
    .getByRole("button", { name: "Inspect issue DRIVER-ACCESS-DRV-007" })
    .click();
  await page.getByRole("link", { name: "Open source driver" }).click();
  await expect(page).toHaveURL(/drivers\/DRV-007$/);
  await expect(page.getByText(/RET-FEB-02|DMP-M01/).first()).toBeVisible();
});
test("G: known conflicting assignment and availability changes are rejected; dated restriction persists", async ({
  page,
}) => {
  await page.goto("/dispatch?booking=COL-B01-05");
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-008");
  await page
    .getByLabel("Company vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Driver conflict");
  await page.goto("/drivers/DRV-008");
  await page.getByRole("button", { name: "Edit driver availability" }).click();
  await page
    .getByLabel("Availability change reason")
    .fill("Test known active work conflict");
  await page
    .getByRole("button", { name: "Review availability change" })
    .click();
  await expect(page.getByRole("alert")).toContainText("conflicts");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByLabel("Availability date").fill("2027-02-16");
  await page
    .getByRole("button", { name: "Review availability change" })
    .click();
  await confirm(page);
  await page.reload();
  await expect(
    page.getByText("2027-02-16 · Unavailable · 09:00–12:00"),
  ).toBeVisible();
  await shot(page, "A23-dated-availability.png");
  const s = await stored(page);
  expect(s.assignments).toHaveLength(2);
  expect(s.driverPeriods).toHaveLength(1);
});
test("safe v2 migration retains saved assignment/pricing draft and writes v6 only after accepted change", async ({
  page,
}) => {
  await assign(page, "COL-B01-03");
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await page
    .getByLabel("collection Medium rate (GHS)", { exact: true })
    .fill("23.00");
  await page.getByRole("button", { name: "Save pricing draft" }).click();
  await page.getByRole("button", { name: "Confirm save draft" }).click();
  await expect(page).toHaveURL(/\/pricing$/);
  const current = await stored(page),
    old = legacySnapshot(current, 2),
    raw = JSON.stringify({
      version: 2,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), {
    key,
    raw,
  });
  await page.reload();
  expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBe(
    raw,
  );
  await page.goto("/pricing/SAMPLE-PRICE-02");
  await expect(
    page.getByLabel("collection Medium rate (GHS)", { exact: true }),
  ).toHaveValue("23.00");
  await page.goto("/bookings/COL-B01-03");
  await expect(page.getByRole("tabpanel")).toContainText("Yaw Owusu");
  await expect(page.getByText("GH₵42.00", { exact: true })).toBeVisible();
  await page.goto("/drivers/DRV-007");
  await page
    .getByRole("button", { name: "Review driver access", exact: true })
    .click();
  await page
    .getByLabel("Driver access reason")
    .fill("Post-migration synthetic change");
  await page
    .getByRole("button", { name: "Review access change", exact: true })
    .click();
  await confirm(page);
  expect(
    await page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key)!).version,
      key,
    ),
  ).toBe(14);
  const after = await stored(page);
  expect(after.assignments).toEqual(old.assignments);
  expect(after.pricingVersions).toEqual(old.pricingVersions);
  expect(after.entitlements).toHaveLength(12);
  await page.reload();
  await expect(page.getByText("Operational access: Revoked")).toBeVisible();
});
test("failed saves, read-only profile and session recovery guard new customer/driver routes", async ({
  page,
}) => {
  await page.goto("/customers/CUS-B01-1");
  await page.getByRole("button", { name: "Edit account / addresses" }).click();
  await page
    .getByLabel("Customer name", { exact: true })
    .fill("Kofi test rename");
  await page.getByLabel("Profile change reason").fill("Review failure fixture");
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Review account changes" }).click();
  await page.getByRole("button", { name: "Confirm synthetic change" }).click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await expect(page.getByLabel("Customer name", { exact: true })).toHaveValue(
    "Kofi test rename",
  );
  await profile(page, "read-only");
  await page.getByRole("button", { name: "Review account changes" }).click();
  await page.getByRole("button", { name: "Confirm synthetic change" }).click();
  await expect(page.getByRole("alert")).toContainText("Restricted action");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByRole("button", { name: "Cancel account edit" }).click();
  await profile(page, "full");
  await page.goto("/drivers/DRV-007");
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Expire sample session" }).click();
  await page.getByRole("button", { name: "Resume sample session" }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("246810");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page).toHaveURL(/drivers\/DRV-007$/);
  await expect(
    page.getByRole("heading", {
      name: "Driver profile, access and availability",
      exact: true,
    }),
  ).toBeVisible();
});
test("all six primaries are usable at 1024px with working lists and no page overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [route, id, title] of [
    ["/subscriptions", "A18", "Subscriptions"],
    [
      "/subscriptions/SUB-FEB-AMA",
      "A19",
      "Subscription detail and entitlement ledger",
    ],
    ["/customers", "A20", "Customer and business accounts"],
    ["/customers/CUS-AMA?tab=Bins", "A21", "Customer account details"],
    ["/drivers", "A22", "Drivers"],
    ["/drivers/DRV-007", "A23", "Driver profile, access and availability"],
  ]) {
    await page.goto(route);
    await expect(
      page.getByRole("heading", { name: title, level: 1, exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await shot(page, `${id}-1024.png`);
  }
  await page.goto("/customers?type=Business&q=Mensah");
  await expect(page.getByRole("row")).toHaveCount(2);
  await page
    .getByRole("link", { name: "Open Mensah Stores", exact: true })
    .click();
  await expect(
    page.getByText("12 Market Lane · Spintex / Baatsona", { exact: true }),
  ).toBeVisible();
  await page.goto("/drivers?q=EMP-007");
  await expect(page.getByRole("row")).toHaveCount(2);
  expect(errors).toEqual([]);
});
