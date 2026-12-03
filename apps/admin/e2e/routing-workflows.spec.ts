import { env as evidenceEnvironment } from "node:process";
import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { routingStudy, routingAssigned } from "../src/test/routingFixtures";
import { legacySnapshot } from "../src/test/legacy";
import { encodeDemo, decodeDemo } from "../src/data/persistence";
import {
  assignmentForBooking,
  routeKey,
  routeStopOrder,
  currentAssignments,
  type BusinessState,
} from "@dumpiit/domain";
import { capture } from "./evidence";
const key = "dumpiit.admin.synthetic.v1",
  out = path.resolve(
    evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
      "../../docs/evidence/admin-frontend-acceptance-v02",
  );
const preserved = [
  "bookings",
  "payments",
  "financialPayments",
  "financialEvents",
  "entitlements",
  "entitlementEvents",
  "progress",
  "bins",
  "binMovements",
  "purchasingEvents",
  "treasuryEvents",
  "inventoryEvents",
  "fuelEvents",
  "reportingEvents",
  "supportEvents",
] as const;
const faults = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const list: string[] = [];
  faults.set(page, list);
  page.on("pageerror", (e) => list.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") list.push(m.text());
  });
  page.on("request", (r) => {
    if (!/^(http:\/\/127\.0\.0\.1:5173\/|data:|blob:)/.test(r.url()))
      list.push("External " + r.url());
  });
});
test.afterEach(({ page }) => expect(faults.get(page)).toEqual([]));
async function state(page: Page): Promise<BusinessState> {
  const raw = await page.evaluate((k) => localStorage.getItem(k), key);
  return raw ? JSON.parse(raw).business : seedBusiness();
}
async function install(
  page: Page,
  s: BusinessState = seedBusiness(),
  version = 14,
) {
  const raw =
    version === 14
      ? encodeDemo(s)
      : JSON.stringify({
          version,
          dataset: "dumpiit-synthetic-demo",
          business: legacySnapshot(s, 13),
        });
  expect(() => decodeDemo(raw)).not.toThrow();
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
  return raw;
}
async function assign(page: Page, group = false) {
  await page.goto("/dispatch?booking=COL-B01-03");
  if (group)
    await page
      .getByRole("button", { name: "Select eligible group", exact: true })
      .click();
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
}
async function finishKwesi(page: Page) {
  await page.goto("/routes?booking=COL-B01-04");
  for (const phase of ["Arrived", "Waste emptied", "Completed"])
    await page
      .getByRole("button", { name: "Record " + phase, exact: true })
      .click();
  await page.getByLabel("Agreed waste was emptied").check();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function proposeReassign(
  page: Page,
  id = "COL-B01-03",
  vehicle = "GA-2418-24",
  driver = "DRV-008",
) {
  const target = "/dispatch?booking=" + id;
  if (new URL(page.url()).pathname + new URL(page.url()).search !== target)
    await page.goto(target);
  await page
    .getByRole("button", { name: "Reassign " + id, exact: true })
    .click();
  await page
    .getByLabel("Replacement Driver", { exact: true })
    .selectOption(driver);
  await page
    .getByLabel("Replacement vehicle", { exact: true })
    .selectOption(vehicle);
  await page
    .getByLabel("Reassignment reason", { exact: true })
    .fill(
      "Reviewed synthetic replacement; retain customer, progress and physical obligations.",
    );
  await page
    .getByRole("button", { name: "Review reassignment", exact: true })
    .click();
}
async function acceptReassign(page: Page) {
  await page
    .getByRole("button", { name: "Confirm reassignment", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText(
    "Internal reassignment accepted",
  );
}
async function openRoute(page: Page, id = "COL-B01-03") {
  const route = routeKey(assignmentForBooking(await state(page), id)!);
  await page.goto("/routes?route=" + encodeURIComponent(route));
  await expect(
    page.getByLabel("Route to inspect", { exact: true }),
  ).toHaveValue(route);
  return route;
}
function editor(page: Page) {
  return page
    .getByRole("heading", { name: "Manual route stop order", exact: true })
    .locator("..");
}
async function beginOrder(page: Page) {
  await editor(page)
    .getByRole("button", { name: "Edit stop order", exact: true })
    .click();
}
async function saveOrder(page: Page) {
  await page
    .getByLabel("Route order reason", { exact: true })
    .fill("Reviewed manual order within the accepted booked window.");
  await page
    .getByRole("button", { name: "Review stop order", exact: true })
    .click();
  await page.getByRole("button", { name: "Save order", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(editor(page)).toContainText("Route stop order saved.");
}
async function failNext(page: Page) {
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog" }).click();
}
async function preview(page: Page, name: string) {
  await page.locator("main").focus();
  await page.evaluate(() => window.scrollTo(0, 0));
  await capture(page, { path: path.join(out, name), fullPage: false }, true);
}

test("A — original MAJ-A01 reproduction now confirms retained-history reassignment across owning screens", async ({
  page,
}) => {
  await install(page);
  await finishKwesi(page);
  await assign(page);
  const before = await state(page),
    old = assignmentForBooking(before, "COL-B01-03")!;
  await proposeReassign(page);
  await capture(
    page,
    { path: path.join(out, "reassignment-review.png"), fullPage: false },
    true,
  );
  await acceptReassign(page);
  const s = await state(page),
    a = assignmentForBooking(s, "COL-B01-03")!;
  await expect(
    page
      .getByRole("heading", { name: "Assigned work", exact: true })
      .locator("..")
      .locator(".record-row")
      .filter({ hasText: "COL-B01-03" }),
  ).toContainText("Kwame Adu");
  expect(a.driverId).toBe("DRV-008");
  expect(a.previousAssignmentId).toBe(old.id);
  expect(s.assignments.slice(0, before.assignments.length)).toEqual(
    before.assignments,
  );
  for (const k of preserved) expect(s[k], k).toEqual(before[k]);
  await page.goto("/bookings");
  await expect(
    page.locator(".booking-row").filter({ hasText: "COL-B01-03" }),
  ).toContainText("Kwame Adu");
  await page.goto("/bookings/COL-B01-03");
  await expect(page.locator(".detail-list").first()).toContainText("Kwame Adu");
  await page.getByRole("tab", { name: "History", exact: true }).click();
  await expect(page.locator("main")).toContainText(old.id);
  await expect(page.locator("main")).toContainText(a.id);
  const originalRow = page
    .getByRole("heading", { name: "Assignment history", exact: true })
    .locator("..")
    .locator(".record-row")
    .filter({ has: page.locator("strong").filter({ hasText: old.id }) });
  await expect(originalRow).toContainText(
    before.activity.find((e) => e.id === old.id)!.actor,
  );
  await expect(originalRow).toContainText(
    before.activity.find((e) => e.id === old.id)!.time,
  );
  await page.goto("/routes?booking=COL-B01-03");
  await expect(
    page.getByRole("row").filter({ hasText: "COL-B01-03" }),
  ).toContainText("Kwame Adu");
  await page.goto("/handover");
  await expect(
    page.locator(".record-row").filter({ hasText: "COL-B01-03" }).first(),
  ).toContainText("Kwame Adu");
  for (const driver of ["DRV-007", "DRV-008"]) {
    await page.goto("/drivers/" + driver);
    const work = page
      .getByRole("heading", {
        name: "Assigned collections and completed history",
        exact: true,
      })
      .locator("..");
    if (driver === "DRV-007")
      await expect(work).not.toContainText("COL-B01-03");
    else await expect(work).toContainText("COL-B01-03");
    await expect(
      page
        .getByRole("heading", { name: "Assignment history", exact: true })
        .locator(".."),
    ).toContainText(driver === "DRV-007" ? old.id : a.id);
  }
  await page.goto("/drivers");
  await expect(
    page.getByRole("row").filter({ hasText: "Kwame Adu" }),
  ).toContainText("1 active collection assignments");
  await expect(
    page.getByRole("row").filter({ hasText: "Yaw Owusu" }),
  ).toContainText("0 active collection assignments");
  await page.goto("/vehicles");
  await expect(
    page.getByRole("row").filter({ hasText: "GA-2418-24" }),
  ).toContainText("1 active collection assignments");
  await page.goto("/vehicles/GA-2418-24");
  await page.getByRole("button", { name: "Assignments", exact: true }).click();
  await expect(
    page
      .getByRole("heading", {
        name: "Recorded assignments and retained work",
        exact: true,
      })
      .locator(".."),
  ).toContainText("Kwame Adu");
  await page.goto("/audit?event=" + a.id);
  await expect(page.locator("main")).toContainText(a.id);
  await expect(page.locator("main")).toContainText(old.id);
  await page.reload();
  expect((await state(page)).assignments).toEqual(s.assignments);
  fs.writeFileSync(
    path.join(out, "reassignment-journey.json"),
    JSON.stringify(
      {
        old,
        current: a,
        audit: s.auditSnapshots.find((e) => e.id === a.id),
        preservedSources: preserved,
        refresh: true,
      },
      null,
      2,
    ),
  );
});
test("D/E — original MAJ-A02 reproduction now saves keyboard-operated order through navigation and refresh", async ({
  page,
}) => {
  await install(page);
  await assign(page, true);
  const route = await openRoute(page),
    before = await state(page),
    old = routeStopOrder(before, route);
  await beginOrder(page);
  const up = page.getByRole("button", {
    name: "Move booking COL-B01-05 up",
    exact: true,
  });
  await up.focus();
  await page.keyboard.press("Enter");
  await expect(editor(page).locator("[data-booking]").nth(2)).toHaveAttribute(
    "data-booking",
    "COL-B01-05",
  );
  expect(
    await page.evaluate(() =>
      document.activeElement?.getAttribute("aria-label"),
    ),
  ).toContain("COL-B01-05");
  expect(
    await page.evaluate(
      () => getComputedStyle(document.activeElement!).outlineStyle,
    ),
  ).not.toBe("none");
  await expect(
    page.getByRole("button", {
      name: "Move booking COL-M5-01 up",
      exact: true,
    }),
  ).toBeDisabled();
  await page.setViewportSize({ width: 1024, height: 900 });
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 down", exact: true })
    .scrollIntoViewIfNeeded();
  await capture(
    page,
    { path: path.join(out, "route-keyboard-order-1024.png"), fullPage: false },
    true,
  );
  await saveOrder(page);
  const saved = await state(page),
    expected = [...old];
  [expected[2], expected[3]] = [expected[3], expected[2]];
  expect(routeStopOrder(saved, route)).toEqual(expected);
  for (const k of preserved) expect(saved[k], k).toEqual(before[k]);
  expect(saved.assignments).toEqual(before.assignments);
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page.goBack();
  await page.reload();
  expect(routeStopOrder(await state(page), route)).toEqual(expected);
  await expect(editor(page).locator("[data-booking]").nth(2)).toHaveAttribute(
    "data-booking",
    "COL-B01-05",
  );
  fs.writeFileSync(
    path.join(out, "route-order-journey.json"),
    JSON.stringify(
      {
        route,
        before: old,
        after: expected,
        event: saved.routeOrders?.at(-1),
        keyboardFocusRetained: true,
        refresh: true,
      },
      null,
      2,
    ),
  );
});
for (const kind of [
  "unavailable Driver",
  "unauthorised Driver",
  "conflicting vehicle",
] as const)
  test(
    "B — " + kind + " is rejected without replacing the current owner",
    async ({ page }) => {
      let s = routingStudy();
      if (kind !== "conflicting vehicle")
        s = {
          ...s,
          drivers: s.drivers.map((d) =>
            d.id === "DRV-008"
              ? {
                  ...d,
                  available:
                    kind === "unavailable Driver" ? false : d.available,
                  authorised:
                    kind === "unauthorised Driver" ? false : d.authorised,
                }
              : d,
          ),
        };
      await install(page, s);
      await assign(page);
      const before = await state(page);
      await proposeReassign(
        page,
        "COL-B01-03",
        kind === "conflicting vehicle" ? "GA-3260-24" : "GA-2418-24",
      );
      await expect(page.getByRole("alert")).toContainText(
        kind === "conflicting vehicle"
          ? "conflict"
          : "authorised company driver",
      );
      await expect(
        page.getByRole("button", { name: "Confirm reassignment", exact: true }),
      ).toHaveCount(0);
      expect((await state(page)).assignments).toEqual(before.assignments);
    },
  );
test("B/O8 — completed and uncertain work cannot be forced through reassignment", async ({
  page,
}) => {
  const s = routingAssigned();
  await install(page, {
    ...s,
    progress: s.progress.map((p) =>
      p.bookingId === "COL-B01-03"
        ? { ...p, phase: "Needs attention", state: "Needs attention" }
        : p,
    ),
  });
  await page.goto("/dispatch");
  for (const id of ["COL-M5-01", "COL-B01-03"])
    await expect(
      page.getByRole("button", { name: "Reassign " + id, exact: true }),
    ).toBeDisabled();
  const before = await state(page);
  await page.goto("/routes?booking=COL-B01-03");
  await expect(
    page.getByRole("button", { name: "Reassign COL-B01-03", exact: true }),
  ).toBeDisabled();
  await expect(page.locator("main")).toContainText(
    "investigation required (O8)",
  );
  expect(await state(page)).toEqual(before);
});
test("C — repeated confirmation and same replacement cannot add another accepted event", async ({
  page,
}) => {
  await install(page);
  await finishKwesi(page);
  await assign(page);
  await proposeReassign(page);
  await page
    .getByRole("button", { name: "Confirm reassignment", exact: true })
    .click({ clickCount: 2 });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const accepted = await state(page);
  expect(
    accepted.assignments.filter((a) => a.previousAssignmentId),
  ).toHaveLength(1);
  await proposeReassign(page);
  await expect(page.getByRole("alert")).toContainText("Choose a replacement");
  expect((await state(page)).assignments).toEqual(accepted.assignments);
  expect((await state(page)).acceptedIds).toEqual(accepted.acceptedIds);
});
test("F — restore/cancel retain accepted order and a competing tab cannot overwrite the saved route", async ({
  page,
  context,
}) => {
  await install(page);
  await assign(page, true);
  const route = await openRoute(page),
    before = await state(page);
  await beginOrder(page);
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Restore original unsaved sequence" })
    .click();
  await expect(editor(page).locator("[data-booking]").nth(2)).toHaveAttribute(
    "data-booking",
    "COL-B01-03",
  );
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Cancel changes", exact: true })
    .click();
  expect(await state(page)).toEqual(before);
  await beginOrder(page);
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  const other = await context.newPage();
  await other.goto("/routes?route=" + encodeURIComponent(route));
  await beginOrder(other);
  await other
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  await saveOrder(other);
  const newer = await state(other);
  await page
    .getByLabel("Route order reason", { exact: true })
    .fill("Stale competing route review");
  await page
    .getByRole("button", { name: "Review stop order", exact: true })
    .click();
  await page.getByRole("button", { name: "Save order", exact: true }).click();
  await expect(
    page
      .getByRole("alert")
      .filter({ hasText: "Demo data changed in another tab" }),
  ).toBeVisible();
  await page.reload();
  expect((await state(page)).routeOrders).toEqual(newer.routeOrders);
  await other.close();
});
test("G/H — transfer between canonical routes preserves unrelated order and supports later destination ordering", async ({
  page,
}) => {
  await install(page, routingStudy());
  await finishKwesi(page);
  await assign(page, true);
  const source = await openRoute(page);
  await beginOrder(page);
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  await saveOrder(page);
  const before = await state(page),
    previous = routeStopOrder(before, source);
  await proposeReassign(page, "COL-B01-03", "GA-3260-24");
  await acceptReassign(page);
  let s = await state(page);
  const dest = routeKey(assignmentForBooking(s, "COL-B01-03")!);
  expect(dest).not.toBe(source);
  expect(routeStopOrder(s, source)).toEqual(
    previous.filter((id) => id !== "COL-B01-03"),
  );
  expect(routeStopOrder(s, dest)).toEqual(["COL-B01-04", "COL-B01-03"]);
  await proposeReassign(page, "COL-B01-05", "GA-3260-24");
  await acceptReassign(page);
  await page.goto("/routes?route=" + encodeURIComponent(dest));
  await beginOrder(page);
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  await saveOrder(page);
  await page.reload();
  s = await state(page);
  expect(routeStopOrder(s, dest)).toEqual([
    "COL-B01-04",
    "COL-B01-05",
    "COL-B01-03",
  ]);
  expect(
    await page
      .locator(".operations-table tbody tr td:first-child small")
      .allTextContents(),
  ).toEqual(["COL-B01-04", "COL-B01-05", "COL-B01-03"]);
  await page.getByRole("button", { name: "Map", exact: true }).click();
  await expect(
    page
      .getByRole("heading", { name: "Saved-location schematic", exact: true })
      .locator("..")
      .locator("li"),
  ).toHaveCount(3);
  const mapped = await page
    .getByRole("heading", { name: "Saved-location schematic", exact: true })
    .locator("..")
    .locator("li")
    .allTextContents();
  expect(mapped.map((t) => t.split(" · ")[0])).toEqual([
    "Kwesi Appiah",
    "Abena Addo",
    "Adjoa Asare",
  ]);
  await page.getByRole("button", { name: "Stops", exact: true }).click();
  expect(routeStopOrder(s, source)).toEqual(["COL-M5-01", "COL-M5-04"]);
  expect(s.routeOrders?.[0]).toEqual(before.routeOrders?.[0]);
  for (const k of preserved) expect(s[k], k).toEqual(before[k]);
  expect(new Set(currentAssignments(s).flatMap((a) => a.bookingIds)).size).toBe(
    currentAssignments(s).flatMap((a) => a.bookingIds).length,
  );
  await preview(page, "route-transfer-saved.png");
  fs.writeFileSync(
    path.join(out, "combined-route-journey.json"),
    JSON.stringify(
      {
        source,
        destination: dest,
        sourceOrder: routeStopOrder(s, source),
        destinationOrder: routeStopOrder(s, dest),
        assignments: s.assignments,
        orders: s.routeOrders,
        syntheticCompatibilityOnly: true,
        actualGAFuelEligibilityUnchanged: true,
      },
      null,
      2,
    ),
  );
});
test("failed reassignment save keeps its review; retry accepts the same action once", async ({
  page,
}) => {
  await install(page);
  await finishKwesi(page);
  await assign(page);
  const before = await state(page);
  await failNext(page);
  await proposeReassign(page);
  await page
    .getByRole("button", { name: "Confirm reassignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  expect((await state(page)).assignments).toEqual(before.assignments);
  await acceptReassign(page);
  expect(
    (await state(page)).assignments.filter((a) => a.previousAssignmentId),
  ).toHaveLength(1);
});
test("failed order save retains draft; retry posts one order without changing assignments", async ({
  page,
}) => {
  await install(page);
  await assign(page, true);
  await openRoute(page);
  const before = await state(page);
  await beginOrder(page);
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  await failNext(page);
  await page
    .getByLabel("Route order reason", { exact: true })
    .fill("Reviewed retry-safe sequence");
  await page
    .getByRole("button", { name: "Review stop order", exact: true })
    .click();
  await page.getByRole("button", { name: "Save order", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
    "Simulated save failed",
  );
  expect(await state(page)).toEqual(before);
  await page.getByRole("button", { name: "Save order", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect((await state(page)).routeOrders).toHaveLength(1);
  expect((await state(page)).assignments).toEqual(before.assignments);
});
test("dispatch scope loss disables reassignment and route-order writes after direct load and refresh", async ({
  page,
}) => {
  await install(page);
  await assign(page, true);
  const route = await openRoute(page),
    before = await state(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption("read-only");
  await page.getByRole("button", { name: "Close dialog" }).click();
  await expect(
    page.getByRole("button", { name: "Edit stop order", exact: true }),
  ).toBeDisabled();
  await page.goto("/dispatch?booking=COL-B01-03");
  await expect(
    page.getByRole("button", { name: "Reassign COL-B01-03", exact: true }),
  ).toBeDisabled();
  await page.goto("/routes?route=" + encodeURIComponent(route));
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Edit stop order", exact: true }),
  ).toBeDisabled();
  expect(await state(page)).toEqual(before);
});
test("schema13 accepted history migrates without hydration writes; reassignment saves14 and reset restores canonical fixtures", async ({
  page,
}) => {
  const old = routingAssigned(),
    raw = await install(page, old, 13);
  await page.goto("/dispatch?booking=COL-B01-03");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await proposeReassign(page, "COL-B01-03", "GA-3260-24");
  await acceptReassign(page);
  const s = await state(page);
  expect(s.assignments.slice(0, old.assignments.length)).toEqual(
    old.assignments,
  );
  expect(s.supportEvents).toEqual(old.supportEvents);
  expect(
    JSON.parse((await page.evaluate((k) => localStorage.getItem(k), key))!)
      .version,
  ).toBe(14);
  await page.reload();
  expect((await state(page)).assignments).toEqual(s.assignments);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect(await state(page)).toEqual(seedBusiness());
});
test("corrupt route history is retained for explicit recovery instead of replacing accepted records", async ({
  page,
}) => {
  await install(page);
  await assign(page, true);
  await openRoute(page);
  await beginOrder(page);
  await page
    .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
    .click();
  await saveOrder(page);
  const raw = await page.evaluate((k) => localStorage.getItem(k)!, key),
    bad = JSON.parse(raw);
  bad.business.routeOrders = [];
  const corrupted = JSON.stringify(bad);
  await page.evaluate(
    ({ key, corrupted }) => localStorage.setItem(key, corrupted),
    { key, corrupted },
  );
  await page.reload();
  await expect(page.getByRole("alert").first()).toContainText("corrupted");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(
    corrupted,
  );
});
test("Attention and Handover use the reassigned owner for a later independently recorded collection issue", async ({
  page,
}) => {
  await install(page);
  await finishKwesi(page);
  await assign(page);
  await proposeReassign(page);
  await acceptReassign(page);
  await page.goto("/routes?booking=COL-B01-03");
  await page
    .getByLabel("Progress / issue note")
    .fill(
      "Synthetic later access issue; keep service and physical obligations open.",
    );
  await page.getByRole("button", { name: "Flag collection issue" }).click();
  await page.goto("/attention");
  await expect(
    page.getByRole("row").filter({ hasText: "COLLECTION-COL-B01-03" }),
  ).toContainText("Kwame Adu");
  await page.goto("/handover");
  await expect(
    page.locator(".record-row").filter({ hasText: "COL-B01-03" }).first(),
  ).toContainText("Kwame Adu");
});

test("stale reassignment confirmation cannot overwrite a newer accepted owner from another tab", async ({
  page,
  context,
}) => {
  await install(page);
  await finishKwesi(page);
  await assign(page);
  await proposeReassign(page);
  const other = await context.newPage();
  await other.goto("/dispatch?booking=COL-B01-03");
  await proposeReassign(other);
  await acceptReassign(other);
  const newer = await state(other);
  await page
    .getByRole("button", { name: "Confirm reassignment", exact: true })
    .click();
  await expect(
    page
      .getByRole("alert")
      .filter({ hasText: "Demo data changed in another tab" }),
  ).toBeVisible();
  await page.reload();
  expect((await state(page)).assignments).toEqual(newer.assignments);
  expect(
    (await state(page)).assignments.filter((a) => a.previousAssignmentId),
  ).toHaveLength(1);
  await other.close();
});
