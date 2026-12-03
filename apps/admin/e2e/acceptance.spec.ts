import { env as evidenceEnvironment } from "node:process";
import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { acceptanceRoutes } from "./acceptance-register";
import { capture } from "./evidence";
import { seedBusiness } from "../src/data/seed";
import { encodeDemo, decodeDemo } from "../src/data/persistence";
import { legacySnapshot } from "../src/test/legacy";
import { physicalAction } from "./bin-helpers";
import {
  binPosition,
  syncBinObligations,
  type BusinessState,
} from "@dumpiit/domain";

const out = path.resolve(evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ?? "../../docs/evidence/admin-frontend-acceptance-v02");
const key = "dumpiit.admin.synthetic.v1";
fs.mkdirSync(path.join(out, "screens"), { recursive: true });
test.use({ storageState: { cookies: [], origins: [] } });
const errors = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const list: string[] = [];
  errors.set(page, list);
  page.on("pageerror", (e) => list.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") list.push(m.text());
  });
  page.on("request", (r) => {
    if (!/^(http:\/\/127\.0\.0\.1:5173\/|data:|blob:)/.test(r.url()))
      list.push("External request: " + r.url());
  });
});
test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]));
async function state(page: Page): Promise<BusinessState> {
  const raw = await page.evaluate((k) => localStorage.getItem(k), key);
  return raw ? JSON.parse(raw).business : seedBusiness();
}
async function seed(page: Page, s = seedBusiness(), version = 14) {
  const raw =
    version === 14
      ? encodeDemo(s)
      : JSON.stringify({
          version,
          dataset: "dumpiit-synthetic-demo",
          business: legacySnapshot(s, version as 12),
        });
  await page.addInitScript(
    ({ key, raw }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    { key, raw },
  );
  return raw;
}
async function assign(page: Page, id: string) {
  await page.goto("/dispatch?booking=" + id);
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
async function complete(page: Page, id: string, bin?: string) {
  await page.goto("/routes?booking=" + id);
  for (const phase of ["En route", "Arrived", "Waste emptied", "Completed"])
    await page
      .getByRole("button", { name: "Record " + phase, exact: true })
      .click();
  await page.getByLabel("Agreed waste was emptied").check();
  if (bin) await page.getByLabel(bin + " was taken for washing").check();
  await page
    .getByRole("button", { name: "Accept completed collection" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}

for (const row of acceptanceRoutes)
  test(`${row.id}: real primary direct load, refresh and source links`, async ({
    page,
  }) => {
    await seed(page);
    await page.goto(row.route);
    await expect(page.locator("main h1").first()).toBeVisible();
    const h1 = await page.locator("main h1").first().innerText();
    expect(h1).not.toMatch(/not found|unavailable|restricted access/i);
    const before = await page.evaluate((k) => localStorage.getItem(k), key);
    const observed = await page.locator("main").evaluate((el) => ({
      heading: el.querySelector("h1")?.textContent,
      text: el.textContent?.slice(0, 13000),
      buttons: Array.from(el.querySelectorAll("button")).map((b) => ({
        text: b.textContent,
        label: b.getAttribute("aria-label"),
        disabled: b.disabled,
      })),
      links: Array.from(el.querySelectorAll("a[href]")).map((a) => ({
        text: a.textContent,
        href: a.getAttribute("href"),
      })),
      inputs: el.querySelectorAll("input,select,textarea").length,
      rows: el.querySelectorAll("tbody tr").length,
    }));
    expect(
      observed.buttons.length + observed.links.length + observed.inputs,
    ).toBeGreaterThan(0);
    await page.reload();
    await expect(page.locator("main h1").first()).toHaveText(h1);
    expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(
      before,
    );
    fs.writeFileSync(
      path.join(out, "screens", row.id + ".json"),
      JSON.stringify(
        {
          ...row,
          ...observed,
          directLoad: "PASS",
          refresh: "PASS",
          readDoesNotWrite: "PASS",
        },
        null,
        2,
      ),
    );
  });

test("AUDIT: all emitted record/source navigation targets resolve, including finance and support handoffs", async ({
  page,
}) => {
  const links = new Map<string, string[]>();
  for (const row of acceptanceRoutes) {
    const x = JSON.parse(
      fs.readFileSync(path.join(out, "screens", row.id + ".json"), "utf8"),
    );
    for (const l of x.links) {
      if (!l.href?.startsWith("/") || l.href === "/access") continue;
      const p = l.href.split("?")[0];
      if (!links.has(p)) links.set(p, []);
      links.get(p)!.push(row.id);
    }
  }
  // Budget the full discovered set; the 156-source audit exceeded the former
  // fixed four-minute limit under concurrent Chrome load. No target is skipped.
  test.setTimeout(30_000 + links.size * 5_000);
  const results = [];
  for (const [href, from] of links) {
    await page.goto(href, { timeout: 15_000 });
    await expect(page.locator("main h1").first()).toBeVisible();
    const title = await page.locator("main h1").first().innerText();
    results.push({ href, from, title });
  }
  fs.writeFileSync(
    path.join(out, "navigation-targets.json"),
    JSON.stringify(results, null, 2),
  );
  expect(
    results.filter((x) =>
      /not found|unavailable|restricted access|not implemented/i.test(x.title),
    ),
  ).toEqual([]);
});

test("AUDIT: Dashboard through completion and handover preserves one booking source across refresh", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/");
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page.getByRole("link", { name: "Open Adjoa Asare booking" }).click();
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
  const assigned = await state(page);
  expect(
    assigned.assignments.filter((a) => a.bookingIds.includes("COL-B01-03")),
  ).toHaveLength(1);
  await complete(page, "COL-B01-03", "DMP-M04");
  await page.goto("/");
  await expect(
    page.locator(".metric").filter({ hasText: "Completed" }),
  ).toContainText("3");
  await page.getByRole("link", { name: "Daily handover", exact: true }).click();
  await page
    .getByLabel("Handover note (required)")
    .fill(
      "Consolidated audit: collection complete; all original and temporary obligations retained.",
    );
  await page
    .getByRole("button", { name: "Review and record handover" })
    .click();
  await page.getByLabel(/I reviewed the listed unfinished work/).check();
  await page
    .getByRole("button", { name: "Record handover", exact: true })
    .click();
  await page.reload();
  const s = await state(page);
  expect(s.progress.find((p) => p.bookingId === "COL-B01-03")?.phase).toBe(
    "Completed",
  );
  expect(s.bins.find((b) => b.binId === "DMP-M04")?.originalReturned).toBe(
    false,
  );
  expect(s.financialEvents).toEqual(assigned.financialEvents);
  expect(s.financialPayments).toEqual(assigned.financialPayments);
  // Completion intentionally queues media cleanup; accepted commercial fields stay fixed.
  expect(s.bookings.map(({ media, ...b }) => (void media, b))).toEqual(
    assigned.bookings.map(({ media, ...b }) => (void media, b)),
  );
  expect(s.bookings.find((b) => b.id === "COL-B01-03")?.media).toContain(
    "Deletion scheduled",
  );
  expect(s.assignments).toEqual(assigned.assignments);
  fs.writeFileSync(
    path.join(out, "operational-journey.json"),
    JSON.stringify(
      {
        booking: "COL-B01-03",
        assignment: s.assignments.filter((a) =>
          a.bookingIds.includes("COL-B01-03"),
        ),
        progress: s.progress.filter((p) => p.bookingId === "COL-B01-03"),
        bin: binPosition(s, "DMP-M04"),
        handover: s.handovers,
      },
      null,
      2,
    ),
  );
});

test("AUDIT: isolated Ama pre-collection study exercises every original stage and independent temporary outcomes", async ({
  page,
}) => {
  // Explicit precondition study, separate from unchanged production seed and its imported Ready history.
  let s = seedBusiness();
  s = {
    ...s,
    bins: s.bins.map((b) =>
      b.id === "RET-FEB-02"
        ? {
            ...b,
            bookingId: "COL-SUB-AMA03",
            sourceId: "COL-SUB-AMA03",
            originalTaken: false,
            washing: "Requested",
            returnDate: "2027-02-22",
            due: "22 Feb · 09:00–12:00",
          }
        : b,
    ),
    returnPlans: s.returnPlans.map((p) =>
      p.obligationId === "RET-FEB-02"
        ? {
            ...p,
            date: "2027-02-22",
            reason:
              "ISOLATED AUDIT PRECONDITION: later return appointment, not a rewrite of accepted Ama history",
          }
        : p,
    ),
    binMovements: s.binMovements.map((e) =>
      e.binId === "DMP-M01"
        ? {
            ...e,
            note: "ISOLATED AUDIT PRECONDITION: original still with Ama before COL-SUB-AMA03; not evidence of historical stage dates",
            after: {
              ...e.after,
              place: "Customer",
              holderId: "CUS-AMA",
              stage: "With customer",
            },
          }
        : e,
    ),
  };
  s = syncBinObligations({
    ...s,
    compatibility: [
      ...s.compatibility,
      {
        bookingId: "COL-SUB-AMA03",
        vehicleId: "GA-2418-24",
        configuration: s.bookings.find((b) => b.id === "COL-SUB-AMA03")!
          .configuration,
      },
    ],
  });
  expect(decodeDemo(encodeDemo(s))).toEqual(s);
  await seed(page, s);
  const financial = s.financialEvents;
  await page.goto("/customers/CUS-AMA");
  await expect(page.locator("main")).toContainText("Spintex");
  await expect(page.locator("main")).toContainText("22 Baatsona Road");
  await page.getByRole("link", { name: "SUB-FEB-AMA", exact: true }).click();
  await page
    .getByRole("link", { name: "Original plan version", exact: true })
    .click();
  await expect(page.getByLabel("Included collections")).toHaveValue("4");
  await page.goBack();
  await expect(page.getByRole("row")).toHaveCount(5);
  await page
    .getByRole("link", { name: "Open covered booking COL-SUB-AMA03" })
    .click();
  await expect(page.locator("main")).toContainText(
    "No new pay-as-you-go charge",
  );
  await assign(page, "COL-SUB-AMA03");
  await complete(page, "COL-SUB-AMA03", "DMP-M01");
  expect(binPosition(await state(page), "DMP-M01")?.stage).toBe("Taken");
  await page.goto("/washing/DMP-M01");
  for (const button of [
    "Record depot intake",
    "Record washing started",
    "Record washing completed",
    "Record inspection accepted",
  ])
    await physicalAction(page, button, "DMP-M01");
  await page.goto("/returns/RET-FEB-02");
  await physicalAction(page, "Prepare depot release", "DMP-M01");
  await physicalAction(page, "Confirm original handover", "DMP-M01");
  s = await state(page);
  expect(binPosition(s, "DMP-M01")?.holderId).toBe("CUS-AMA");
  expect(binPosition(s, "TMP-M01")?.place).toBe("Customer");
  expect(s.bins.find((b) => b.id === "RET-FEB-02")?.temporaryRetrieved).toBe(
    false,
  );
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
    await page.reload();
  }
  await page.goto("/returns/RET-FEB-02");
  await physicalAction(page, "Confirm temporary retrieval", "TMP-M01", true);
  s = await state(page);
  expect(binPosition(s, "TMP-M01")?.place).toBe("Driver");
  expect(binPosition(s, "TMP-M01")?.rubbishHandled).toBe(true);
  expect(s.financialEvents).toEqual(financial);
  expect(s.financialPayments).toEqual(seedBusiness().financialPayments);
  await page.reload();
  expect((await state(page)).binMovements).toEqual(s.binMovements);
  fs.writeFileSync(
    path.join(out, "ama-isolated-lifecycle.json"),
    JSON.stringify(
      {
        precondition:
          "Isolated earlier lifecycle study; original seed/history preserved; return 22 February follows collection19 February",
        movements: s.binMovements.filter((e) =>
          ["DMP-M01", "TMP-M01"].includes(e.binId),
        ),
        obligation: s.bins.find((b) => b.id === "RET-FEB-02"),
        entitlements: s.entitlements.filter((e) => e.periodId === "PP-FEB-AMA"),
        events: s.entitlementEvents.filter(
          (e) => e.bookingId === "COL-SUB-AMA03",
        ),
        noNewMoneyEffect: true,
      },
      null,
      2,
    ),
  );
});

test("AUDIT: historical Back/Forward and session recovery do not reopen a stale destination", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/support");
  await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page.goBack();
  await expect(page.locator("main h1")).toHaveText("Dashboard");
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Expire sample session" }).click();
  await page.getByRole("button", { name: "Resume sample session" }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("246810");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page).toHaveURL("http://127.0.0.1:5173/");
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page.goBack();
  await page.goForward();
  await expect(page.locator("main h1")).toHaveText("Bookings");
});

for (const width of [1440, 1366, 1024])
  test(`AUDIT: representative functional tables and keyboard at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await seed(page);
    for (const [id, route] of [
      ["A02", "/bookings"],
      ["A33", "/returns/RET-FEB-02"],
      ["A49", "/money-accounts"],
    ]) {
      await page.goto(route);
      await expect(page.locator("main h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      const scroller = page.locator(".table-scroll").first();
      if (await scroller.count()) {
        await scroller.evaluate((el) => (el.scrollLeft = 0));
        await scroller.focus();
        await expect(scroller).toBeFocused();
        const overflow = await scroller.evaluate(
          (el) => el.scrollWidth > el.clientWidth,
        );
        await page.keyboard.press("ArrowRight");
        if (overflow)
          await expect
            .poll(() => scroller.evaluate((el) => el.scrollLeft))
            .toBeGreaterThan(0);
        await scroller.evaluate((el) => (el.scrollLeft = el.scrollWidth));
        expect(await scroller.evaluate((el) => el.scrollLeft >= 0)).toBe(true);
      }
      await page.locator("main").focus();
      await page.evaluate(async () => {
        window.scrollTo(0, 0);
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await capture(
        page,
        { path: path.join(out, `${id}-${width}.png`), fullPage: false },
        false,
      );
    }
  });

for (const version of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13])
  test(`AUDIT: supported schema${version} preserves raw hydration, saves14 and reloads canonical sources`, async ({
    page,
  }) => {
    const raw = await seed(page, seedBusiness(), version);
    const migrated = decodeDemo(raw);
    await page.goto("/areas/SUB-BA01");
    await expect(page.locator("main h1")).toBeVisible();
    expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
    await page
      .getByRole("button", { name: "Edit coverage", exact: true })
      .click();
    await page
      .getByLabel("Service restrictions")
      .fill(
        `Synthetic schema${version} audit restriction; other materials need review.`,
      );
    await page
      .getByLabel("Change reason")
      .fill(`Supported schema${version} save14 integrity check`);
    await page
      .getByRole("button", { name: "Review change", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Accept configuration", exact: true })
      .click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.reload();
    const s = await state(page);
    for (const field of [
      "bookings",
      "payments",
      "financialEvents",
      "purchasingEvents",
      "treasuryEvents",
      "inventoryEvents",
      "fuelEvents",
      "reportingEvents",
      "supportEvents",
      "binMovements",
      "entitlements",
    ] as const)
      expect(s[field], field).toEqual(migrated[field]);
    expect(
      JSON.parse((await page.evaluate((k) => localStorage.getItem(k), key))!)
        .version,
    ).toBe(14);
    fs.writeFileSync(
      path.join(out, `migration-${version}.json`),
      JSON.stringify(
        {
          from: version,
          to: 14,
          rawUnchangedOnHydration: true,
          acceptedSourcesPreserved: true,
          refresh: true,
        },
        null,
        2,
      ),
    );
  });

