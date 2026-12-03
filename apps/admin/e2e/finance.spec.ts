import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import { seedBusiness } from "../src/data/seed";
import { legacySnapshot } from "../src/test/legacy";
import { returnAma } from "./bin-helpers";
const output = path.resolve(
    evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ?? "../../docs/evidence/admin-frontend-acceptance-v02",
  ),
  key = "dumpiit.admin.synthetic.v1";
test.use({ storageState: { cookies: [], origins: [] } });
const requests = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const external: string[] = [];
  requests.set(page, external);
  page.on("request", (r) => {
    if (
      !r.url().startsWith("http://127.0.0.1:5173/") &&
      !r.url().startsWith("data:") &&
      !r.url().startsWith("blob:")
    )
      external.push(r.url());
  });
});
test.afterEach(({ page }) => expect(requests.get(page)).toEqual([]));
async function state(page: Page) {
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
      "I reviewed this synthetic financial action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", {
      name: "Accept synthetic financial action",
      exact: true,
    })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
async function refundSetup(page: Page, id = "RF-DEMO-01") {
  await page.goto("/refunds/" + id);
  await page
    .getByLabel("Test case authorisation", { exact: true })
    .selectOption(id === "RF-DEMO-01" ? "APR-DEMO-07" : "APR-DEMO-FULL-07");
  await page
    .getByLabel("Refund review note", { exact: true })
    .fill("Reviewed labelled synthetic case; O3/O6 real policy unresolved");
}
async function approve(page: Page) {
  await page
    .getByRole("button", { name: "Review test-only approval", exact: true })
    .click();
  await accept(page);
}
async function process(page: Page) {
  await page
    .getByRole("button", { name: "Simulate refund processing", exact: true })
    .click();
  await accept(page);
}
async function confirm(page: Page) {
  await page
    .getByRole("button", { name: "Confirm simulated refund", exact: true })
    .click();
  await accept(page);
}
async function profile(page: Page, value: string) {
  await page.locator(".account-button").click();
  await page.getByLabel("Mock permission profile").selectOption(value);
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
}
async function finishAdjoa(page: Page) {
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
      .getByRole("button", { name: "Record " + phase, exact: true })
      .click();
  await page
    .getByRole("button", { name: "Record Completed", exact: true })
    .click();
  await page.getByLabel("Agreed waste was emptied").check();
  await page.getByLabel("DMP-M04 was taken for washing").check();
  await page
    .getByRole("button", { name: "Accept completed collection", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
}
test("A: verified42 receipt, booking and customer use one accepted amount/reference; duplicate provider evidence creates no new receipt", async ({
  page,
}) => {
  await page.goto("/payments?q=PAY-B01-03");
  await expect(
    page.getByRole("row").filter({ hasText: "PAY-B01-03" }),
  ).toContainText("GH₵42.00");
  await page
    .getByRole("link", { name: "Open payment PAY-B01-03", exact: true })
    .click();
  await expect(page.locator("main")).toContainText("PS-DEMO-03");
  await page
    .getByRole("button", { name: "Mock receipt preview", exact: true })
    .click();
  const receipt = page.getByRole("dialog");
  await expect(receipt).toContainText("Original paid GH₵42.00");
  await expect(receipt).toContainText("GH₵20.00");
  await expect(receipt).toContainText("GH₵15.00");
  await expect(receipt).toContainText("GH₵7.00");
  await shot(page, "A35-mock-verified42-receipt.png");
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page
    .getByLabel("Payment review note")
    .fill("Duplicate provider notification investigation");
  await page
    .getByLabel("Payment evidence", { exact: true })
    .selectOption("EV-DUPLICATE-03B");
  await page
    .getByRole("button", { name: "Review synthetic verification", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("already verified");
  await expect(
    page.getByRole("button", { name: "Accept synthetic financial action" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await page
    .getByRole("link", { name: "Open booking COL-B01-03", exact: true })
    .click();
  await page.getByRole("tab", { name: "Payment", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText("PAY-B01-03");
  await page
    .getByRole("link", { name: "Open financial payment record", exact: true })
    .click();
  await page.getByRole("link", { name: "Open customer", exact: true }).click();
  await expect(page.locator("main")).toContainText("PAY-B01-03");
  await expect(page.locator("main")).toContainText("GH₵42.00");
});
test("B: redirect, missing reference and amount mismatch stay unverified with no paid receipt or confirmed booking", async ({
  page,
}) => {
  await page.goto("/payments/PAY-PEND-07");
  const before = await state(page);
  await expect(
    page.getByRole("button", { name: "Mock receipt preview" }),
  ).toBeDisabled();
  await page.getByLabel("Payment review note").fill("Observed redirect only");
  await page
    .getByRole("button", { name: "Record evidence observation" })
    .click();
  await accept(page);
  await expect(page.locator("main")).toContainText("Verification unresolved");
  await page
    .getByRole("button", { name: "Review synthetic verification" })
    .click();
  await expect(page.getByRole("alert")).toContainText(
    "Redirect/unknown evidence cannot verify",
  );
  await shot(page, "A35-redirect-not-verified.png");
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await page.goto("/payments/PAY-UNRESOLVED-07");
  await page.getByLabel("Payment review note").fill("Wrong amount evidence");
  await page
    .getByRole("button", { name: "Review synthetic verification" })
    .click();
  await expect(page.getByRole("alert")).toContainText("exact accepted amount");
  expect((await state(page)).bookings).toEqual(before.bookings);
});
test("C/H:7 refund processes with zero effect, confirms once to35 retained and keeps completed collection/bin-return obligations after refresh", async ({
  page,
}) => {
  await finishAdjoa(page);
  const before = await state(page);
  await refundSetup(page);
  await approve(page);
  await process(page);
  await expect(
    page.getByRole("heading", { name: "RF-DEMO-01 · processing", exact: true }),
  ).toBeVisible();
  expect(
    (await state(page)).financialEvents.filter(
      (e: { kind: string }) => e.kind === "Refund confirmed",
    ),
  ).toHaveLength(0);
  await shot(page, "A37-processing-zero-confirmed.png");
  await confirm(page);
  await page.reload();
  const s = await state(page);
  expect(
    s.financialEvents.filter(
      (e: { kind: string }) => e.kind === "Refund confirmed",
    ),
  ).toHaveLength(1);
  for (const k of [
    "payments",
    "bookings",
    "bins",
    "binMovements",
    "progress",
    "entitlements",
    "entitlementEvents",
    "assignments",
  ])
    expect(s[k]).toEqual(before[k]);
  expect(
    s.financialEvents.find(
      (e: { kind: string }) => e.kind === "Refund confirmed",
    ).time,
  ).toMatch(/^2027-02-16T/);
  await expect(page.locator("main")).toContainText("GH₵35.00");
  await shot(page, "A37-refund7-confirmed-retained35.png");
  await page
    .getByLabel("Refund review note")
    .fill("Repeated confirmation attempt");
  await page.getByRole("button", { name: "Confirm simulated refund" }).click();
  await expect(page.getByRole("alert")).toContainText("once");
  await expect(
    page.getByRole("button", { name: "Accept synthetic financial action" }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await page
    .getByRole("link", { name: "Original payment PAY-B01-03", exact: true })
    .click();
  await expect(page.locator("main")).toContainText("Partially refunded");
  await page.getByRole("button", { name: "Mock receipt preview" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "Original paid GH₵42.00",
  );
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page.getByRole("link", { name: "Open customer", exact: true }).click();
  await expect(page.locator("main")).toContainText("Confirmed refunds GH₵7.00");
  await page.goto("/washing/DMP-M04");
  await expect(page.locator("main")).toContainText("Same original still owed");
  await page.goto("/");
  await expect(page.locator("main")).toContainText("GH₵75.00");
});
test("C: failed and uncertain processing preserve money, prohibit unsafe resend and allow one supported confirmation", async ({
  page,
}) => {
  await refundSetup(page);
  await approve(page);
  await process(page);
  await page.getByRole("button", { name: "Record processing failure" }).click();
  await accept(page);
  await expect(
    page.getByRole("heading", { name: "RF-DEMO-01 · failed", exact: true }),
  ).toBeVisible();
  await process(page);
  await page.getByRole("button", { name: "Record uncertain result" }).click();
  await accept(page);
  await page
    .getByRole("button", { name: "Simulate refund processing" })
    .click();
  await expect(page.getByRole("alert")).toContainText("uncertain result");
  await shot(page, "A37-uncertain-no-resend.png");
  await page.getByRole("button", { name: "Back to financial record" }).click();
  expect(
    (await state(page)).financialEvents.filter(
      (e: { kind: string }) => e.kind === "Refund confirmed",
    ),
  ).toHaveLength(0);
  await confirm(page);
  await expect(
    page.getByRole("heading", { name: "RF-DEMO-01 · confirmed", exact: true }),
  ).toBeVisible();
});
test("refund request validates amount, reason and duplicate intent; a new request grants no policy or money effect", async ({
  page,
}) => {
  await page.goto("/refunds/new?payment=PAY-B01-03");
  await page.getByLabel("Commercial refund intent").fill(" washing-demo-07 ");
  await page
    .getByLabel("Refund reason", { exact: true })
    .fill("Duplicate case attempt");
  await page.getByRole("button", { name: "Review refund request" }).click();
  await expect(page.getByRole("alert")).toContainText("Duplicate refund");
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await page
    .getByLabel("Commercial refund intent")
    .fill("NEW-SYNTHETIC-REQUEST");
  await page.getByLabel("Requested amount GH₵").fill("0");
  await page.getByRole("button", { name: "Review refund request" }).click();
  await expect(page.getByRole("alert")).toContainText("Positive refund");
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await page.getByLabel("Requested amount GH₵").fill("7.00");
  await page.getByRole("button", { name: "Review refund request" }).click();
  await accept(page);
  await expect(page.locator("main")).toContainText("No accepted approval");
  await page
    .getByLabel("Refund review note")
    .fill("No matching case authority");
  await page.getByRole("button", { name: "Review test-only approval" }).click();
  await expect(page.getByRole("alert")).toContainText("No matching test-only");
  expect(
    (await state(page)).financialEvents.filter(
      (e: { kind: string }) => e.kind === "Refund confirmed",
    ),
  ).toHaveLength(0);
});
test("full100 test refund retains receipt and leaves the82 operating receipts and real bookings intact", async ({
  page,
}) => {
  await refundSetup(page, "RF-DEMO-02");
  const before = await state(page);
  await approve(page);
  await process(page);
  await confirm(page);
  expect((await state(page)).bookings).toEqual(before.bookings);
  await page
    .getByRole("link", {
      name: "Original payment PAY-DEMO-FULL-07",
      exact: true,
    })
    .click();
  await expect(page.locator("main")).toContainText("Fully refunded");
  await expect(page.locator("main")).toContainText("Card · synthetic");
  await page.getByRole("button", { name: "Mock receipt preview" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "Original paid GH₵100.00",
  );
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page.goto("/");
  await expect(page.locator("main")).toContainText("GH₵82.00");
});
test("D:142 gross minus3 fees equals139 historical transfer; repeated match adds no sale or credit", async ({
  page,
}) => {
  await page.goto("/settlements/SET-DEMO-01");
  const before = await state(page);
  const payout = page.locator("section").filter({
    has: page.getByRole("heading", {
      name: "Payout components",
      exact: true,
    }),
  });
  for (const text of ["GH₵142.00", "GH₵3.00", "GH₵139.00"])
    await expect(payout).toContainText(text);
  await page.getByLabel("Use BANK-DEMO-01", { exact: true }).check();
  await page
    .getByLabel("Settlement match reason")
    .fill("Repeated already matched batch review");
  await page
    .getByRole("button", { name: "Review statement match", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("already matched");
  expect((await state(page)).financialEvents).toEqual(before.financialEvents);
});
test("E/H:19.50 versus18.50 stays unresolved; valid alternative matches once while original differing evidence remains", async ({
  page,
}) => {
  await page.goto("/settlements/SET-DEMO-02");
  const before = await state(page);
  await page.getByLabel("Use MOMO-DEMO-02A", { exact: true }).check();
  await page
    .getByLabel("Settlement match reason")
    .fill("Original difference remains unresolved");
  await page
    .getByRole("button", { name: "Review statement match", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("amount difference");
  await shot(page, "A39-mismatch1950-1850-rejected.png");
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await page
    .getByLabel("Financial investigation note")
    .fill("Alternative evidence required; no forced fee/amount correction");
  await page
    .getByRole("button", { name: "Review financial investigation" })
    .click();
  await accept(page);
  await page.getByLabel("Use MOMO-DEMO-02A", { exact: true }).uncheck();
  await page.getByLabel("Use MOMO-DEMO-02B", { exact: true }).check();
  await page
    .getByRole("button", { name: "Review statement match", exact: true })
    .click();
  await accept(page);
  await page.reload();
  const s = await state(page);
  expect(s.payments).toEqual(before.payments);
  expect(s.statementEvidence).toEqual(before.statementEvidence);
  await expect(page.locator("main")).toContainText("Allocation MOMO-DEMO-02B");
  await shot(page, "A39-alternative-matched-original-retained.png");
  await page.goto("/reconciliation");
  await expect(
    page.getByRole("row").filter({ hasText: "MOMO-DEMO-02A" }),
  ).toContainText("GH₵18.50");
});
test("explicit1000+950 split matches1950; unrelated bank evidence is rejected", async ({
  page,
}) => {
  await page.goto("/settlements/SET-DEMO-02");
  await page.getByLabel("Use BANK-DEMO-01", { exact: true }).check();
  await page
    .getByLabel("Allocation BANK-DEMO-01", { exact: true })
    .fill("19.50");
  await page
    .getByLabel("Settlement match reason")
    .fill("Unrelated account attempt");
  await page
    .getByRole("button", { name: "Review statement match", exact: true })
    .click();
  await expect(page.getByRole("alert")).toContainText("Unrelated");
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await page.getByLabel("Use BANK-DEMO-01", { exact: true }).uncheck();
  await page.getByLabel("Use MOMO-SPLIT-02A", { exact: true }).check();
  await page.getByLabel("Use MOMO-SPLIT-02B", { exact: true }).check();
  await page
    .getByRole("button", { name: "Review statement match", exact: true })
    .click();
  await accept(page);
  await page.reload();
  await expect(page.locator("main")).toContainText("Allocation MOMO-SPLIT-02A");
  await expect(page.locator("main")).toContainText("Allocation MOMO-SPLIT-02B");
  expect(
    (await state(page)).financialEvents.find(
      (e: { kind: string; sourceId: string }) =>
        e.kind === "Settlement matched" && e.sourceId === "SET-DEMO-02",
    ).allocations,
  ).toHaveLength(2);
  await shot(page, "A39-split-matched1950.png");
});
test("F: a new draft rate leaves accepted42 payment and original booking snapshots intact", async ({
  page,
}) => {
  await page.goto("/pricing/SAMPLE-PRICE-02");
  const before = await state(page);
  await page
    .getByLabel("collection Medium rate (GHS)", { exact: true })
    .fill("24.00");
  await page.getByRole("button", { name: "Save pricing draft" }).click();
  await page.getByRole("button", { name: "Confirm save draft" }).click();
  await page.goto("/payments/PAY-B01-03");
  await expect(page.locator("main")).toContainText("GH₵42.00");
  const s = await state(page);
  expect(s.financialPayments).toEqual(before.financialPayments);
  expect(s.payments).toEqual(before.payments);
  expect(s.bookings).toEqual(before.bookings);
});
test("G: subscription-covered collection links its paid-period source without anotherPAYG receipt or credit debit", async ({
  page,
}) => {
  await page.goto("/bookings/COL-B01-05");
  const before = await state(page);
  await page.getByRole("tab", { name: "Payment", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Covered by monthly package",
  );
  const b = before.bookings.find((b: { id: string }) => b.id === "COL-B01-05");
  await page.goto("/subscriptions/" + b.subscriptionId);
  await page.getByRole("button", { name: "Paid period", exact: true }).click();
  const s = await state(page);
  expect(s.financialPayments).toEqual(before.financialPayments);
  expect(s.entitlements).toEqual(before.entitlements);
  expect(
    s.financialPayments.some(
      (p: { bookingId: string }) => p.bookingId === b.id,
    ),
  ).toBe(false);
});
test("H: schema5 accepted custody migrates without hydration writes; finance acceptance writes6 and confirmed reset restores coherent fixtures", async ({
  page,
}) => {
  await returnAma(page);
  const source = await state(page),
    old = legacySnapshot(source, 5),
    raw = JSON.stringify({
      version: 5,
      dataset: "dumpiit-synthetic-demo",
      business: old,
    });
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), {
    key,
    raw,
  });
  await page.reload();
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  await page.goto("/payments/PAY-B01-03");
  await page
    .getByLabel("Financial investigation note")
    .fill("Schema5 source preserved during financial review");
  await page
    .getByRole("button", { name: "Review financial investigation" })
    .click();
  await accept(page);
  expect(
    await page.evaluate(
      (k) => JSON.parse(localStorage.getItem(k)!).version,
      key,
    ),
  ).toBe(14);
  const s = await state(page);
  for (const k of [
    "payments",
    "bookings",
    "bins",
    "binMovements",
    "entitlements",
    "assignments",
    "returnPlans",
  ])
    expect(s[k]).toEqual(old[k]);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Keep local work", exact: true })
    .click();
  expect((await state(page)).binMovements).toEqual(s.binMovements);
  await page.locator(".account-button").click();
  await page
    .getByRole("button", { name: "Reset Demo Data", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
    .click();
  expect((await state(page)).financialEvents).toEqual(
    seedBusiness().financialEvents,
  );
  expect(
    (await state(page)).bins.find((b: { id: string }) => b.id === "RET-FEB-02")
      .originalReturned,
  ).toBe(false);
});
test("mock capability loss and failed save preserve refund state; reviewed retry confirms once", async ({
  page,
}) => {
  await refundSetup(page);
  await profile(page, "read-only");
  await page.getByRole("button", { name: "Review test-only approval" }).click();
  await page
    .getByLabel(
      "I reviewed this synthetic financial action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept synthetic financial action" })
    .click();
  await expect(page.getByRole("alert")).toContainText("Restricted action");
  await page.getByRole("button", { name: "Back to financial record" }).click();
  await profile(page, "full");
  await approve(page);
  await process(page);
  await page.locator(".account-button").click();
  await page.getByLabel("Fail next mock save").check();
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await page.getByRole("button", { name: "Confirm simulated refund" }).click();
  await page
    .getByLabel(
      "I reviewed this synthetic financial action and its separate effects",
    )
    .check();
  await page
    .getByRole("button", { name: "Accept synthetic financial action" })
    .click();
  await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  expect(
    (await state(page)).financialEvents.filter(
      (e: { kind: string }) => e.kind === "Refund confirmed",
    ),
  ).toHaveLength(0);
  await page
    .getByRole("button", { name: "Accept synthetic financial action" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(
    (await state(page)).financialEvents.filter(
      (e: { kind: string }) => e.kind === "Refund confirmed",
    ),
  ).toHaveLength(1);
});
test("matching verification fixture changes only its commercial study; six primaries remain usable at1024 and390 with contained tables", async ({
  page,
}) => {
  await page.goto("/payments/PAY-VERIFY-07");
  const before = await state(page);
  await page
    .getByLabel("Payment review note")
    .fill("Matched explicit synthetic verification fixture");
  await page
    .getByRole("button", { name: "Review synthetic verification" })
    .click();
  await accept(page);
  await expect(
    page.getByRole("button", { name: "Mock receipt preview" }),
  ).toBeEnabled();
  expect((await state(page)).bookings).toEqual(before.bookings);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, id, title] of [
      ["/payments", "A34", "Customer payments"],
      ["/payments/PAY-B01-03", "A35", "Payment details and receipt"],
      ["/refunds", "A36", "Refunds"],
      ["/refunds/RF-DEMO-01", "A37", "Refund details"],
      ["/reconciliation", "A38", "Payment reconciliation"],
      ["/settlements/SET-DEMO-01", "A39", "Settlement details"],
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
      await shot(page, id + "-" + width + ".png");
      if (width === 390) {
        for (const scroll of await page.locator(".table-scroll").all())
          await scroll.evaluate((el) => {
            el.scrollLeft = el.scrollWidth;
          });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        if (id === "A39") {
          await expect(
            page.locator(".financial-allocation-table th").last(),
          ).toHaveCSS("position", "static");
          await page.getByLabel("Use BANK-DEMO-01", { exact: true }).check();
          const field = page.getByLabel("Allocation BANK-DEMO-01", {
            exact: true,
          });
          await field.scrollIntoViewIfNeeded();
          await field.fill("139.00");
          await expect(field).toHaveValue("139.00");
          await capture(page, {
            path: path.join(output, "A39-390-allocation-controls.png"),
            fullPage: false,
          });
        }
      }
    }
  }
  expect(errors).toEqual([]);
});



