import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { returnAma } from "./bin-helpers";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { legacySnapshot } from "../src/test/legacy";
const output = path.resolve(
    evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ?? "../../docs/evidence/admin-frontend-acceptance-v02",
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
async function state(page: Page) {
  return page.evaluate(
    (k) => JSON.parse(localStorage.getItem(k)!).business,
    key,
  );
}
async function shot(page: Page, name: string) {
  await capture(page, { path: path.join(output, name), fullPage: true });
}
async function confirm(page: Page) {
  await page
    .getByRole("button", { name: "Confirm reviewed change", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function newIssue(page: Page) {
  await page.goto("/vehicles/GA-2418-24");
  await page
    .getByRole("button", { name: "Record maintenance issue", exact: true })
    .click();
  await page
    .getByLabel("Maintenance issue description")
    .fill("Synthetic brake inspection, retain assigned handovers");
  await page.getByLabel("Maintenance odometer (km)").fill("12000");
  await page.getByLabel("Planned maintenance date").fill("2027-02-16");
  await page
    .getByLabel("Maintenance review reason")
    .fill("Mock workshop report");
  await page
    .getByRole("button", { name: "Review maintenance issue", exact: true })
    .click();
  await confirm(page);
  const s = await state(page);
  return s.maintenance.find((m: { description: string }) =>
    m.description.startsWith("Synthetic brake"),
  ).id as string;
}
async function restrict(page: Page, id: string, dated = false) {
  await page
    .getByRole("button", { name: `Review restriction for ${id}`, exact: true })
    .click();
  if (dated) {
    await page.getByLabel("Specific date and window").check();
    await page.getByLabel("Restriction date").fill("2027-02-16");
  }
  await page
    .getByLabel("Restriction reason")
    .fill("Synthetic maintenance restriction; retain all work");
  await page
    .getByRole("button", { name: "Review vehicle restriction", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("RET-FEB-02");
  await expect(page.getByRole("dialog")).toContainText("DEL-M5-01");
  await confirm(page);
}
test("A: employee/Driver identity and contact edits stay connected without rewriting pay or assigned work", async ({
  page,
}) => {
  await page.goto("/employees?q=EMP-007");
  await page.getByRole("link", { name: "Yaw Owusu", exact: true }).click();
  await page
    .getByRole("link", { name: "Open linked Driver DRV-007", exact: true })
    .click();
  await expect(
    page.getByText(/DRV-007 · PERSON-007 · Linked employee EMP-007/),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Open linked Employee EMP-007", exact: true })
    .click();
  await page.getByRole("button", { name: "Edit employee / status" }).click();
  await page
    .getByLabel("Employee name", { exact: true })
    .fill("Yaw Owusu sample");
  await page
    .getByLabel("Employee email", { exact: true })
    .fill("yaw.updated@example.test");
  await page.getByLabel("Employee phone").fill("+233 000 000 000");
  await page
    .getByLabel("Employee change reason")
    .fill("Synthetic profile correction");
  await page.getByRole("button", { name: "Review employee change" }).click();
  await expect(page.getByRole("dialog")).toContainText("ASG-M5-COMPLETED");
  await confirm(page);
  await page.reload();
  await expect(
    page.getByText("yaw.updated@example.test", { exact: true }),
  ).toBeVisible();
  const s = await state(page);
  expect(
    s.employees.filter(
      (e: { personId: string }) => e.personId === "PERSON-007",
    ),
  ).toHaveLength(1);
  expect(s.drivers.find((d: { id: string }) => d.id === "DRV-007").name).toBe(
    "Yaw Owusu sample",
  );
  expect(s.payReferences).toHaveLength(3);
  await shot(page, "A25-Yaw-updated.png");
  await page
    .getByRole("link", { name: "Open linked Driver DRV-007", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Yaw Owusu sample", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("yaw.updated@example.test", { exact: true }),
  ).toBeVisible();
});
test("B/H: new employee validates fields/contact, persists, grants no Driver access, and confirmed reset restores relationships", async ({
  page,
}) => {
  await page.goto("/employees/new");
  await page.getByRole("button", { name: "Review employee change" }).click();
  await expect(page.getByRole("alert")).toContainText("required");
  await expect(
    page.getByRole("button", { name: "Confirm reviewed change" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page
    .getByLabel("Employee name", { exact: true })
    .fill("Review Office Employee");
  await page
    .getByLabel("Employee email", { exact: true })
    .fill("yaw.owusu@example.test");
  await page.getByLabel("Job title").fill("Office assistant");
  await page
    .getByLabel("Employee change reason")
    .fill("Synthetic onboarding, no app grant");
  await page.getByRole("button", { name: "Review employee change" }).click();
  await expect(page.getByRole("alert")).toContainText("another person");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page
    .getByLabel("Employee email", { exact: true })
    .fill("review.employee@example.test");
  await page.getByRole("button", { name: "Review employee change" }).click();
  await confirm(page);
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(
    page.getByText("No Driver account or application grant", { exact: true }),
  ).toBeVisible();
  let s = await state(page);
  expect(s.drivers).toHaveLength(2);
  expect(s.employees).toHaveLength(8);
  await page.getByRole("button", { name: "Pay history", exact: true }).click();
  await expect(
    page.getByText("Pay records not configured for this employee."),
  ).toBeVisible();
  await shot(page, "A25-new-employee-no-pay.png");
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  await page.goto("/employees");
  await page.reload();
  s = await state(page);
  expect(s.employees).toHaveLength(7);
  expect(s.drivers).toHaveLength(2);
  expect(s.vehicles).toHaveLength(4);
  expect(s.assignments).toHaveLength(2);
  await expect(page.getByRole("row")).toHaveCount(8);
});
test("C/D: maintenance restriction blocks Dispatch; recovery requires completed maintenance and retains all customer work", async ({
  page,
}) => {
  const id = await newIssue(page),
    before = await state(page);
  await restrict(page, id);
  let s = await state(page);
  const rid = s.vehicleRestrictions[0].id;
  expect(
    s.vehicles.find((v: { id: string }) => v.id === "GA-2418-24").available,
  ).toBe(false);
  expect(s.assignments).toEqual(before.assignments);
  expect(s.bins).toEqual(before.bins);
  await shot(page, "A27-maintenance-restriction.png");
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
  await expect(page.getByRole("alert")).toContainText("Vehicle unavailable");
  await page.goto("/attention?q=GA-2418-24");
  await page
    .getByRole("button", { name: "Inspect issue VEHICLE-ACCESS-GA-2418-24" })
    .click();
  await page.getByRole("link", { name: "Open source vehicle" }).click();
  await page.getByRole("button", { name: "Assignments", exact: true }).click();
  await expect(page.getByText("COL-M5-01", { exact: true })).toBeVisible();
  await expect(page.getByText(/RET-FEB-02/)).toBeVisible();
  await page.getByRole("button", { name: "Maintenance", exact: true }).click();
  await page
    .getByRole("button", { name: `Review recovery ${rid}`, exact: true })
    .click();
  await page
    .getByLabel("Vehicle recovery reason")
    .fill("Attempt recovery before work complete");
  await page.getByRole("button", { name: "Review restored readiness" }).click();
  await expect(page.getByRole("alert")).toContainText("Complete all open");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByRole("button", { name: "Cancel recovery" }).click();
  await page
    .getByRole("button", { name: `Complete maintenance ${id}`, exact: true })
    .click();
  await page
    .getByLabel("Completion evidence")
    .fill("Synthetic inspection passed; no customer work completed");
  await page
    .getByRole("button", { name: "Review completed maintenance" })
    .click();
  await confirm(page);
  s = await state(page);
  expect(
    s.vehicles.find((v: { id: string }) => v.id === "GA-2418-24").available,
  ).toBe(false);
  await page
    .getByRole("button", { name: `Review recovery ${rid}`, exact: true })
    .click();
  await page
    .getByLabel("Vehicle recovery reason")
    .fill("Review passed inspection and restore original availability");
  await page.getByRole("button", { name: "Review restored readiness" }).click();
  await confirm(page);
  await page.reload();
  s = await state(page);
  expect(
    s.vehicles.find((v: { id: string }) => v.id === "GA-2418-24").available,
  ).toBe(true);
  expect(s.progress).toEqual(before.progress);
  expect(s.assignments).toEqual(before.assignments);
  expect(s.payReferences).toEqual(before.payReferences);
  await shot(page, "A27-maintenance-recovered.png");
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
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Close dialog" }).click();
});
test("E: accepted booking assignment resolves identically in Booking, Dispatch, Routes, Driver and Vehicle details", async ({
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
  const s = await state(page),
    a = s.assignments.find((a: { bookingIds: string[] }) =>
      a.bookingIds.includes("COL-B01-03"),
    );
  expect(a.driverId).toBe("DRV-007");
  expect(a.vehicleId).toBe("GA-2418-24");
  for (const route of [
    "/bookings/COL-B01-03",
    "/routes?booking=COL-B01-03",
    "/drivers/DRV-007",
    "/vehicles/GA-2418-24?tab=Assignments",
  ]) {
    await page.goto(route);
    await expect(page.locator("main")).toContainText("Yaw Owusu");
    await expect(page.locator("main")).toContainText("GA-2418-24");
    await expect(page.locator("main")).toContainText("COL-B01-03");
  }
  await shot(page, "A27-connected-assignment.png");
  await page.goto("/bookings/COL-B01-03");
  await page.getByRole("link", { name: "GA-2418-24", exact: true }).click();
  await expect(page).toHaveURL(/vehicles\/GA-2418-24$/);
  await page.goto("/handover");
  await expect(page.locator("main")).toContainText("COL-B01-03");
});
test("F: duplicate registration and invalid/unconfigured vehicle assignments are blocked", async ({
  page,
}) => {
  await page.goto("/vehicles/new");
  await page
    .getByLabel("Vehicle registration", { exact: true })
    .fill("GA-2418-24");
  await page
    .getByLabel("Vehicle name", { exact: true })
    .fill("Duplicate example");
  await page.getByLabel("Vehicle change reason").fill("Duplicate validation");
  await page.getByRole("button", { name: "Review vehicle changes" }).click();
  await expect(page.getByRole("alert")).toContainText("already exists");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page
    .getByLabel("Vehicle registration", { exact: true })
    .fill("GA-DEMO-NEW");
  await page.getByRole("button", { name: "Review vehicle changes" }).click();
  await confirm(page);
  await page.reload();
  await expect(
    page.getByText("Base state: Draft", { exact: true }),
  ).toBeVisible();
  const s = await state(page),
    id = s.vehicles.find(
      (v: { registration: string }) => v.registration === "GA-DEMO-NEW",
    ).id;
  await page.goto("/dispatch?booking=COL-B01-03");
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-007");
  await page.getByLabel("Company vehicle", { exact: true }).selectOption(id);
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("compatibility");
  expect((await state(page)).assignments).toHaveLength(2);
  await shot(page, "A26-unconfigured-dispatch-blocked.png");
});
test("G: B05 20L issue is not consumption and unknown vehicle fuel types remain unknown", async ({
  page,
}) => {
  await page.goto("/vehicles/GA-2418-24?tab=Fuel+issued");
  await expect(page.getByText(/Real fuel type: Unresolved/)).toBeVisible();
  await page
    .getByRole("button", { name: "View fuel source FUEL-ISS-007" })
    .click();
  await expect(page.getByRole("dialog")).toContainText("20 L issued");
  await expect(page.getByRole("dialog")).toContainText(
    "Consumption not recorded",
  );
  await expect(page.getByRole("dialog")).toContainText(
    "Real vehicle fuel type unresolved",
  );
  await shot(page, "A27-fuel-source-20L.png");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.goto("/vehicles/GA-3260-24?tab=Fuel+issued");
  await expect(page.getByText(/Real fuel type: Unresolved/)).toBeVisible();
  await expect(page.getByText("No fuel issue sources loaded.")).toBeVisible();
});
test("employment status separately blocks new Driver work and retains explicit authorisation and history", async ({
  page,
}) => {
  await page.goto("/employees/EMP-007");
  await page.getByRole("button", { name: "Edit employee / status" }).click();
  await page
    .getByLabel("Employee status", { exact: true })
    .selectOption("Left sample");
  await page
    .getByLabel("Employee change reason")
    .fill("Synthetic leaving review, explicit access follow-up needed");
  await page.getByRole("button", { name: "Review employee change" }).click();
  await expect(page.getByRole("dialog")).toContainText("RET-FEB-02");
  await confirm(page);
  await page
    .getByRole("link", { name: "Open linked Driver DRV-007", exact: true })
    .click();
  await expect(page.getByText("Operational access: Authorised")).toBeVisible();
  await expect(page.getByText(/Employment: Left sample/)).toContainText(
    "New dispatch blocked",
  );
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
  await expect(page.getByRole("alert")).toContainText("authorised");
  const s = await state(page);
  expect(s.drivers[0].authorised).toBe(true);
  expect(s.assignments).toHaveLength(2);
  expect(s.payReferences).toHaveLength(3);
  await page.goto("/employees/EMP-007?tab=History");
  await shot(page, "A25-employment-access-review.png");
});
test("schema3 accepted customer/custody/pricing data migrates without hydration writes and later saves schema6", async ({
  page,
}) => {
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await returnAma(page);
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const current = await state(page),
    old = legacySnapshot(current, 3),
    raw = JSON.stringify({
      version: 3,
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
  await expect(
    page.getByText("DMP-M01 · With Ama Mensah", { exact: true }),
  ).toBeVisible();
  await page.goto("/employees/EMP-007");
  await page.getByRole("button", { name: "Edit employee / status" }).click();
  await page.getByLabel("Employee phone").fill("+233 000 000 000");
  await page
    .getByLabel("Employee change reason")
    .fill("Post-migration profile update");
  await page.getByRole("button", { name: "Review employee change" }).click();
  await confirm(page);
  expect(
    await page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key)!).version,
      key,
    ),
  ).toBe(14);
  const n = await state(page);
  expect(n.bins).toEqual(old.bins);
  expect(n.bookings).toEqual(old.bookings);
  expect(n.subscriptions).toEqual(old.subscriptions);
  expect(n.pricingVersions).toEqual(old.pricingVersions);
});
test("restricted personnel/pay/fuel, failed save and session recovery preserve accepted data and destination", async ({
  page,
}) => {
  await page.goto("/employees/EMP-007?tab=Pay+history");
  await page
    .getByRole("button", { name: "View pay source B05-PAY-EMP007-JAN" })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Paid");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Personnel details restricted",
  );
  await expect(page.getByText("B05-PAY-EMP007-JAN")).toHaveCount(0);
  await page
    .locator("main")
    .getByRole("link", { name: "Vehicles", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Open GA-2418-24", exact: true })
    .click();
  await page.getByRole("button", { name: "Fuel issued", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Fuel source detail restricted",
  );
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("full");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.goto("/employees/EMP-007");
  await page.getByRole("button", { name: "Edit employee / status" }).click();
  await page.getByLabel("Employee phone").fill("+233 000 000 000");
  await page.getByLabel("Employee change reason").fill("Failure fixture");
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Review employee change" }).click();
  await page.getByRole("button", { name: "Confirm reviewed change" }).click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await expect(page.getByLabel("Employee phone")).toHaveValue(
    "+233 000 000 000",
  );
  await page.getByRole("button", { name: "Review employee change" }).click();
  await confirm(page);
  await page.goto("/vehicles/GA-2418-24?tab=Maintenance");
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Expire sample session" }).click();
  await page.getByRole("button", { name: "Resume sample session" }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("246810");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page).toHaveURL(/vehicles\/GA-2418-24\?tab=Maintenance$/);
});
test("dated restrictions block the selected booking window; switching back to all dates ignores hidden blank times", async ({
  page,
}) => {
  const id = await newIssue(page);
  await page
    .getByRole("button", { name: `Review restriction for ${id}`, exact: true })
    .click();
  await page.getByLabel("Specific date and window").check();
  await page
    .getByLabel("Restriction reason")
    .fill("Synthetic dated vehicle restriction");
  await page
    .getByRole("button", { name: "Review vehicle restriction", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("09:00–12:00");
  await confirm(page);
  const before = await state(page);
  expect(
    before.vehicles.find((v: { id: string }) => v.id === "GA-2418-24")
      .available,
  ).toBe(true);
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
  await expect(page.getByRole("alert")).toContainText("Vehicle unavailable");
  await page.goto("/vehicles/GA-2418-24?tab=Maintenance");
  await shot(page, "A27-dated-restriction.png");
  await page.goto("/vehicles/GA-3260-24");
  await page.getByRole("button", { name: "Propose unavailability" }).click();
  await page.getByLabel("Specific date and window").check();
  await page.getByLabel("Restriction start").fill("");
  await page.getByLabel("Restriction end").fill("");
  await page.getByLabel("Specific date and window").uncheck();
  await page
    .getByLabel("Restriction reason")
    .fill("All dates until review, prior configuration still unresolved");
  await page
    .getByRole("button", { name: "Review vehicle restriction", exact: true })
    .click();
  await confirm(page);
  await page.reload();
  const s = await state(page);
  expect(
    s.vehicleRestrictions.find(
      (r: { vehicleId: string }) => r.vehicleId === "GA-3260-24",
    ),
  ).toMatchObject({ date: null, start: 0, end: 1440 });
  await expect(page.getByRole("alert")).toHaveCount(0);
});
test("all four primaries have readable controls at 1024px without page overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [route, id, title] of [
    ["/employees", "A24", "Employees"],
    ["/employees/EMP-007", "A25", "Employee profile and pay history"],
    ["/vehicles", "A26", "Vehicles"],
    [
      "/vehicles/GA-2418-24",
      "A27",
      "Vehicle details, maintenance and fuel history",
    ],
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
  await page.goto("/employees?status=Inactive+sample");
  await expect(page.getByRole("row")).toHaveCount(2);
  await page.goto("/vehicles?status=Under+maintenance");
  await expect(page.getByRole("row")).toHaveCount(2);
  expect(errors).toEqual([]);
});



