import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { physicalAction, returnAma } from "./bin-helpers";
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
    .getByRole("button", { name: "Accept bin operation", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function proposal(
  page: Page,
  driver = "DRV-007",
  vehicle = "GA-2418-24",
  date = "2027-02-15",
) {
  await page
    .getByRole("button", {
      name: "Propose appointment / resources",
      exact: true,
    })
    .click();
  await page.getByLabel("Return date", { exact: true }).fill(date);
  await page
    .getByLabel("Proposed driver", { exact: true })
    .selectOption(driver);
  await page
    .getByLabel("Proposed vehicle", { exact: true })
    .selectOption(vehicle);
  await page
    .getByLabel("Appointment reason")
    .fill("Synthetic return planning review; no new paid collection");
  await page
    .getByRole("button", { name: "Review appointment proposal", exact: true })
    .click();
  await accept(page);
  const s = await state(page);
  return s.returnPlans.at(-1).id as string;
}
async function finishPickup(page: Page) {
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
  await page.goto("/routes?booking=COL-B01-03");
  for (const phase of ["En route", "Arrived", "Waste emptied"])
    await page
      .getByRole("button", { name: `Record ${phase}`, exact: true })
      .click();
  await page
    .getByRole("button", { name: "Record Completed", exact: true })
    .click();
  await page.getByLabel("Agreed waste was emptied").check();
  await page.getByLabel("DMP-M04 was taken for washing").check();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
test("A: register/edit a company bin, reject duplicate registration and double reservation, retain allocation through refresh", async ({
  page,
}) => {
  await page.goto("/bins/new");
  await page.getByLabel("Unique physical bin ID").fill("DMP-DEMO-TEST");
  await page
    .getByLabel("Initial observed condition")
    .selectOption("Serviceable");
  await page
    .getByLabel("Bin profile reason")
    .fill("Synthetic stock receipt identity");
  await page
    .getByRole("button", { name: "Review bin registration or edit" })
    .click();
  await accept(page);
  await expect(page.getByText("Unallocated", { exact: true })).toBeVisible();
  await page.reload();
  await expect(
    page.getByText("Available for a reviewed allocation"),
  ).toBeVisible();
  const s = await state(page);
  expect(s.bookings).toHaveLength(9);
  await page.getByRole("button", { name: "Edit descriptive details" }).click();
  await page.getByLabel("Bin notes").fill("Synthetic physical label inspected");
  await page.getByLabel("Bin profile reason").fill("Update descriptive note");
  await page
    .getByRole("button", { name: "Review bin registration or edit" })
    .click();
  await accept(page);
  expect((await state(page)).binMovements).toEqual(s.binMovements);
  await page.goto("/bins/new");
  await page.getByLabel("Unique physical bin ID").fill("DMP-DEMO-TEST");
  await page.getByLabel("Bin profile reason").fill("Attempt duplicate");
  await page
    .getByRole("button", { name: "Review bin registration or edit" })
    .click();
  await expect(page.getByRole("alert")).toContainText("already registered");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.goto("/bins/DMP-DEMO-TEST");
  await page
    .getByRole("button", { name: "Review customer reservation" })
    .click();
  await page.getByLabel("Reservation customer").selectOption("CUS-AMA");
  await page.getByLabel("Observed physical bin ID").fill("DMP-DEMO-TEST");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Reserve current unallocated stock; no customer handover");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page.getByRole("button", { name: "Review physical action" }).click();
  await accept(page);
  await page.reload();
  await expect(page.getByText("Serviceable · Reserved")).toBeVisible();
  await page
    .getByRole("link", { name: "Open allocated customer", exact: true })
    .click();
  await expect(
    page.getByRole("link", { name: "DMP-DEMO-TEST", exact: true }),
  ).toBeVisible();
  await page.goto("/bins/DMP-DEMO-TEST");
  await page
    .getByRole("button", { name: "Review customer reservation" })
    .click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-DEMO-TEST");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Attempt second allocation");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page.getByRole("button", { name: "Review physical action" }).click();
  await expect(page.getByRole("alert")).toContainText("reserved once");
  await shot(page, "A29-double-allocation-blocked.png");
});
test("B: actual pickup creates taken custody; intake, start, completion and inspection each advance only their own stage", async ({
  page,
}) => {
  await page.goto("/washing/DMP-M04");
  await page
    .getByRole("button", { name: "Record washing completed", exact: true })
    .click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-M04");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Attempt skipping physical intake");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page.getByRole("button", { name: "Review physical action" }).click();
  await expect(page.getByRole("alert")).toContainText("accepted intake/start");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByRole("button", { name: "Cancel physical action" }).click();
  await finishPickup(page);
  const before = await state(page);
  await page.goto("/washing/DMP-M04");
  await expect(
    page.getByRole("heading", {
      name: "DMP-M04 · Awaiting depot intake",
      exact: true,
    }),
  ).toBeVisible();
  for (const button of [
    "Record depot intake",
    "Record washing started",
    "Record washing completed",
  ])
    await physicalAction(page, button, "DMP-M04");
  await expect(
    page.getByRole("heading", {
      name: "DMP-M04 · Washing completed",
      exact: true,
    }),
  ).toBeVisible();
  await physicalAction(page, "Record inspection accepted", "DMP-M04");
  await expect(
    page.getByRole("heading", {
      name: "DMP-M04 · Ready for return",
      exact: true,
    }),
  ).toBeVisible();
  const s = await state(page);
  expect(
    s.bins.find((b: { binId: string }) => b.binId === "DMP-M04")
      .originalReturned,
  ).toBe(false);
  expect(s.payments).toEqual(before.payments);
  expect(s.bookings).toEqual(before.bookings);
  await shot(page, "A31-DMP-M04-ready-not-returned.png");
  await page
    .getByRole("link", { name: "Open source booking COL-B01-03", exact: true })
    .click();
  await expect(page.getByText("GH₵42.00", { exact: true })).toBeVisible();
});
test("B no replacement: Kofi washing can finish without future paid collection or automatic original return", async ({
  page,
}) => {
  await page.goto("/washing/DMP-M02");
  await expect(
    page.getByText("No temporary selected", { exact: true }),
  ).toBeVisible();
  await physicalAction(page, "Record washing completed", "DMP-M02");
  await physicalAction(page, "Record inspection accepted", "DMP-M02");
  await page
    .getByRole("link", { name: "Open return WASH-KOFI", exact: true })
    .click();
  await expect(
    page.getByText("Same original still owed", { exact: false }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "DMP-M02 — Original", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Confirm temporary retrieval" }),
  ).toHaveCount(0);
  await expect(
    page.getByText("Appointment unresolved; no guaranteed turnaround"),
  ).toBeVisible();
  await shot(page, "A33-Kofi-ready-no-replacement.png");
});
test("C/H: Ama original release and handover agree across customer, register, timeline, planner, Routes and Handover", async ({
  page,
}) => {
  await page.goto("/returns/RET-FEB-02");
  await physicalAction(page, "Prepare depot release", "DMP-M01");
  const released = await state(page);
  expect(
    released.bins.find((b: { id: string }) => b.id === "RET-FEB-02")
      .originalReturned,
  ).toBe(false);
  await expect(
    page.getByText(/With Yaw Owusu · customer handover owed/),
  ).toBeVisible();
  await shot(page, "A33-Ama-depot-release-only.png");
  await physicalAction(page, "Confirm original handover", "DMP-M01");
  const s = await state(page);
  expect(s.payments).toEqual(released.payments);
  expect(s.entitlements).toEqual(released.entitlements);
  for (const route of [
    "/customers/CUS-AMA?tab=Bins",
    "/bins/DMP-M01",
    "/returns/RET-FEB-02",
    "/routes?view=bins",
    "/handover",
  ]) {
    await page.goto(route);
    await expect(page.locator("main")).toContainText("With Ama Mensah");
    await expect(page.locator("main")).toContainText("TMP-M01");
  }
  await page.reload();
  await expect(
    page
      .getByText("Originals still owed", { exact: true })
      .locator("..")
      .locator("dd"),
  ).toHaveText("1");
  await expect(
    page
      .getByText("Temporary retrievals", { exact: true })
      .locator("..")
      .locator("dd"),
  ).toHaveText("1");
  await page.goto("/bins?q=DMP-M01");
  await expect(
    page.getByRole("row").filter({ hasText: "DMP-M01" }),
  ).toContainText("With Ama Mensah");
  await page.goto("/returns?q=RET-FEB-02");
  await expect(
    page.getByRole("row").filter({ hasText: "RET-FEB-02" }),
  ).toContainText("Partial");
  await page.goto("/bins/DMP-M01");
  await expect(
    page.getByText("Original handed back", { exact: true }),
  ).toBeVisible();
  await shot(page, "A29-Ama-return-event.png");
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await shot(page, "A21-Ama-original-returned-temporary-owed.png");
});
test("D: temporary retrieval, included rubbish and depot intake remain distinct without another charge or credit debit", async ({
  page,
}) => {
  await returnAma(page);
  const before = await state(page);
  await physicalAction(page, "Confirm temporary retrieval", "TMP-M01");
  await expect(
    page.getByText("Partial · work remains", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Retrieval fulfilled · Included rubbish owed", {
      exact: true,
    }),
  ).toBeVisible();
  await physicalAction(page, "Record included rubbish", "TMP-M01");
  await expect(
    page.getByText("Customer handovers complete", { exact: true }),
  ).toBeVisible();
  await page.goto("/bins/TMP-M01");
  await expect(page.getByText(/depot intake pending/).first()).toBeVisible();
  await expect(
    page.getByText("Not available for another allocation"),
  ).toBeVisible();
  await page.goto("/handover");
  await expect(
    page.getByText("TMP-M01 · Company custody", { exact: true }),
  ).toBeVisible();
  await page.goto("/returns/RET-FEB-02");
  await physicalAction(page, "Receive temporary at depot", "TMP-M01");
  await page.reload();
  const s = await state(page);
  expect(s.payments).toEqual(before.payments);
  expect(s.bookings).toEqual(before.bookings);
  expect(s.entitlementEvents).toEqual(before.entitlementEvents);
  await shot(page, "A33-Ama-independent-exchange-complete.png");
  await page.goto("/bins?allocation=Available&q=TMP-M01");
  await expect(
    page.getByRole("row").filter({ hasText: "TMP-M01" }),
  ).toContainText("Available at depot");
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await expect(
    page.getByText(
      /TMP-M01 · Retrieved · included rubbish handled · Company depot/,
    ),
  ).toBeVisible();
});
test("E: typed identity lookup alone cannot move custody; wrong original, duplicate handover and repeated stage are rejected", async ({
  page,
}) => {
  await page.goto("/returns/RET-FEB-02");
  await page.getByRole("button", { name: "Confirm original handover" }).click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-M01");
  await page.getByRole("button", { name: "Check typed identity" }).click();
  await expect(page.getByRole("status")).toContainText("No physical movement");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Attempt before depot release");
  await page.getByRole("button", { name: "Review physical action" }).click();
  await expect(page.getByRole("alert")).toContainText("depot release");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByRole("button", { name: "Cancel physical action" }).click();
  await physicalAction(page, "Prepare depot release", "DMP-M01");
  const before = await state(page);
  await page.getByRole("button", { name: "Confirm original handover" }).click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-M02");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Wrong original test");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page.getByRole("button", { name: "Review physical action" }).click();
  await expect(page.getByRole("alert")).toContainText("Wrong physical bin");
  await shot(page, "A33-wrong-original-rejected.png");
  expect((await state(page)).binMovements).toEqual(before.binMovements);
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-M01");
  await page.getByRole("button", { name: "Review physical action" }).click();
  await accept(page);
  const completed = await state(page);
  await page.getByRole("button", { name: "Confirm original handover" }).click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-M01");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Repeat physical return");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page.getByRole("button", { name: "Review physical action" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "duplicates are rejected",
  );
  expect((await state(page)).binMovements).toEqual(completed.binMovements);
});
test("F: failed and pending observations preserve released custody and survive navigation/refresh with a partial return", async ({
  page,
}) => {
  await page.goto("/returns/RET-FEB-02");
  await physicalAction(page, "Prepare depot release", "DMP-M01");
  const before = await state(page);
  await page
    .getByLabel("Observation note DMP-M01", { exact: true })
    .fill("Customer inaccessible; original remains with company driver");
  await page
    .getByRole("button", { name: "Record observation DMP-M01", exact: true })
    .click();
  await accept(page);
  await page.getByLabel("Observation outcome DMP-M01").selectOption("Pending");
  await page
    .getByLabel("Observation note DMP-M01", { exact: true })
    .fill("Unverified observation awaiting office review");
  await page
    .getByRole("button", { name: "Record observation DMP-M01", exact: true })
    .click();
  await accept(page);
  await page.reload();
  expect((await state(page)).binMovements).toEqual(before.binMovements);
  await page.goto("/customers/CUS-AMA?tab=Bins");
  await expect(page.getByText(/DMP-M01 · With Yaw Owusu/)).toBeVisible();
  await page.goto("/attention?q=DMP-M01");
  await expect(
    page.getByRole("row").filter({ hasText: "Failed physical action" }),
  ).toHaveCount(1);
  await page.goto("/washing?stage=Blocked+%2F+investigation");
  await expect(
    page.getByRole("row").filter({ hasText: "DMP-M01" }),
  ).toHaveCount(1);
  await page.goto("/returns?status=Needs+review");
  await expect(
    page.getByRole("row").filter({ hasText: "RET-FEB-02" }),
  ).toHaveCount(1);
  await page.goto("/returns/RET-FEB-02");
  await shot(page, "A33-failed-handover-custody-retained.png");
  await physicalAction(page, "Confirm original handover", "DMP-M01");
  await expect(
    page.getByText("Partial · work remains", { exact: true }),
  ).toBeVisible();
  expect((await state(page)).payments).toEqual(before.payments);
});
test("G: conflicting/unconfigured proposals retain existing appointment and eligible confirmation respects shared calendar", async ({
  page,
}) => {
  await page.goto("/returns/RET-FEB-02");
  const id = await proposal(page, "DRV-008");
  await page
    .getByRole("button", { name: `Review appointment ${id}`, exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("assignment conflict");
  await expect(
    page.getByRole("button", { name: "Accept bin operation" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Back to edit" }).click();
  const before = await state(page);
  expect(
    before.bins.find((b: { id: string }) => b.id === "RET-FEB-02").returnDate,
  ).toBe("2027-02-15");
  await page.goto("/returns/WASH-KOFI");
  const unknown = await proposal(page);
  await page
    .getByRole("button", { name: `Review appointment ${unknown}`, exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "compatibility is unresolved",
  );
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.goto("/returns/RET-FEB-02");
  const moved = await proposal(page, "DRV-007", "GA-2418-24", "2027-02-19");
  const valid = await proposal(page, "DRV-007", "GA-2418-24", "2027-02-16");
  await page
    .getByRole("button", { name: `Review appointment ${valid}`, exact: true })
    .click();
  await accept(page);
  await page.reload();
  const s = await state(page);
  expect(
    s.bins.find((b: { id: string }) => b.id === "RET-FEB-02").returnDate,
  ).toBe("2027-02-16");
  expect(s.assignments).toEqual(before.assignments);
  expect(s.bookings).toEqual(before.bookings);
  expect(s.payments).toEqual(before.payments);
  await shot(page, "A32-confirmed-return-appointment.png");
  await returnAma(page);
  await page
    .getByRole("button", { name: `Review appointment ${moved}`, exact: true })
    .click();
  await accept(page);
  await page.reload();
  await expect(
    page.locator("section").filter({
      has: page.getByRole("heading", {
        name: "Planned handover",
        exact: true,
      }),
    }),
  ).toContainText("2027-02-19");
  const after = await state(page);
  expect(
    after.returnPlans.filter(
      (p: { status: string }) => p.status === "Confirmed sample",
    ),
  ).toHaveLength(2);
  expect(
    after.bins.find((b: { id: string }) => b.id === "RET-FEB-02"),
  ).toMatchObject({
    originalReturned: true,
    temporaryRetrieved: false,
    returnDate: "2027-02-19",
  });
});
test("H: accepted movements survive refresh; confirmed reset restores coherent originals and independent temporary custody", async ({
  page,
}) => {
  await returnAma(page);
  await physicalAction(page, "Confirm temporary retrieval", "TMP-M01", true);
  await page.reload();
  await expect(
    page.getByText("Customer handovers complete", { exact: true }),
  ).toBeVisible();
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  await expect(
    page.getByText("Customer handovers complete", { exact: true }),
  ).toBeVisible();
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  await page.reload();
  await page.goto("/returns/RET-FEB-02");
  await expect(page.getByText("Outstanding", { exact: true })).toBeVisible();
  const s = await state(page);
  expect(
    s.binMovements.every(
      (m: { kind: string }) => m.kind === "Imported baseline",
    ),
  ).toBe(true);
  expect(s.binMovements).toHaveLength(s.physicalBins.length);
  expect(
    s.bins.find((b: { id: string }) => b.id === "RET-FEB-02"),
  ).toMatchObject({
    originalReturned: false,
    temporaryRetrieved: false,
    includedRubbishHandled: false,
  });
  await page.goto("/bins?q=TMP-M01");
  await expect(
    page.getByRole("row").filter({ hasText: "TMP-M01" }),
  ).toContainText("With Ama Mensah");
});
test("schema4 accepted history migrates once without hydration writes and later saves schema6", async ({
  page,
}) => {
  await returnAma(page);
  const current = await state(page),
    old = legacySnapshot(current, 4),
    raw = JSON.stringify({
      version: 4,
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
  await page.goto("/bins/DMP-M01");
  await expect(
    page.getByText("With Ama Mensah", { exact: true }),
  ).toBeVisible();
  await physicalAction(page, "Record condition", "DMP-M01");
  const s = await state(page);
  expect(
    await page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key)!).version,
      key,
    ),
  ).toBe(14);
  for (const field of [
    "bookings",
    "payments",
    "assignments",
    "custodyEvents",
    "bins",
    "pricingVersions",
    "employees",
    "vehicles",
    "entitlements",
    "maintenance",
  ])
    expect(s[field]).toEqual(old[field]);
  await page.reload();
  expect((await state(page)).binMovements).toEqual(s.binMovements);
});
test("read-only and failed saves reject bin movements; reviewed retry records one accepted release", async ({
  page,
}) => {
  await page.goto("/returns/RET-FEB-02");
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Prepare depot release" }).click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-M01");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Read-only simulated attempt");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page.getByRole("button", { name: "Review physical action" }).click();
  await page.getByRole("button", { name: "Accept bin operation" }).click();
  await expect(page.getByRole("alert")).toContainText("Restricted action");
  await page.getByRole("button", { name: "Back to edit" }).click();
  await page.getByRole("button", { name: "Cancel physical action" }).click();
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("full");
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog" }).click();
  await page.getByRole("button", { name: "Prepare depot release" }).click();
  await page.getByLabel("Observed physical bin ID").fill("DMP-M01");
  await page
    .getByLabel("Physical evidence or reason")
    .fill("Actual sample release accepted after retry");
  await page
    .getByLabel("I confirm the stated physical action or observation")
    .check();
  await page.getByRole("button", { name: "Review physical action" }).click();
  await page.getByRole("button", { name: "Accept bin operation" }).click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  await page.getByRole("button", { name: "Accept bin operation" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(
    (await state(page)).binMovements.filter(
      (m: { kind: string }) => m.kind === "Depot released",
    ),
  ).toHaveLength(1);
});
test("damaged and missing company bins connect Attention to their actual physical record", async ({
  page,
}) => {
  await page.goto("/attention");
  for (const id of ["DMP-DEMO-03", "DMP-DEMO-04"]) {
    await expect(
      page.getByRole("row").filter({ hasText: `BIN-CONDITION-${id}` }),
    ).toContainText("Physical condition unresolved");
    await page
      .getByRole("button", {
        name: `Inspect issue BIN-CONDITION-${id}`,
        exact: true,
      })
      .click();
    await expect(page.getByRole("dialog")).toContainText(id);
    await page
      .getByRole("link", { name: "Open physical bin", exact: true })
      .click();
    await expect(
      page.getByRole("heading", {
        name: "Bin identity and custody timeline",
        exact: true,
      }),
    ).toBeVisible();
    await expect(page.locator("main")).toContainText(id);
    await page.goto("/attention");
  }
});
test("six primaries at 1024px and compact browser layouts preserve readable actions without page overflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, id, title] of [
      ["/bins", "A28", "Company bin register"],
      ["/bins/DMP-M01", "A29", "Bin identity and custody timeline"],
      ["/washing", "A30", "Washing queue"],
      ["/washing/DMP-M02", "A31", "Per-bin wash details"],
      ["/returns", "A32", "Return and retrieval planner"],
      ["/returns/RET-FEB-02", "A33", "Return task details"],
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
      await shot(page, `${id}-${width}.png`);
      if (width === 390 && ["A28", "A30", "A32"].includes(id)) {
        const scroll = page.locator(".table-scroll");
        await scroll.evaluate((el) => {
          el.scrollLeft = el.scrollWidth;
        });
        expect(await scroll.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
        await expect(
          scroll.getByRole("columnheader", { name: "Action", exact: true }),
        ).toBeVisible();
        await shot(page, `${id}-${width}-scrolled.png`);
      }
    }
  }
  expect(errors).toEqual([]);
});



