import { test, expect, type Page } from "@playwright/test";
import { env } from "node:process";
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(
  env.DUMPIIT_EVIDENCE_DIR ??
    "../../docs/evidence/admin-dispatch-v3-v01/focused",
);
async function business(page: Page) {
  return page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("dumpiit.admin.synthetic.v1") ?? "null")
        ?.business ?? null,
  );
}
test("A04 selection, address summary, resources, clear and keyboard are connected without accepting work", async ({
  page,
}) => {
  await page.goto("/dispatch");
  await expect(page.locator(".dispatch-selection")).toContainText(
    "not a geographic route",
  );
  const first = page.getByRole("checkbox", {
    name: "Adjoa Asare",
    exact: true,
  });
  await first.focus();
  await page.keyboard.press("Space");
  await expect(first).toBeChecked();
  await expect(page.locator(".dispatch-selection")).toContainText(
    "16 Community Road",
  );
  await expect(page.locator(".dispatch-selection")).toContainText("1 medium");
  await expect(page.locator(".dispatch-choice-list")).toContainText("Selected");
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-007");
  await page
    .getByLabel("Company vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await expect(page.locator(".dispatch-selection")).toContainText("Yaw Owusu");
  await expect(page.locator(".dispatch-selection")).toContainText("GA-2418-24");
  await expect(page.locator(".dispatch-resource-feedback")).toContainText(
    "pass current availability",
  );
  await page
    .getByRole("button", { name: "Clear selection", exact: true })
    .click();
  await expect(first).not.toBeChecked();
  await expect(page.locator(".dispatch-selection")).toContainText(
    "Select collections",
  );
  expect(await business(page)).toBeNull();
});

test("A04 rejected selection stays blocked; grouped attempts retain all source evidence", async ({
  page,
}) => {
  await page.goto("/dispatch");
  await page.getByRole("checkbox", { name: "Kojo Addy", exact: true }).check();
  await expect(page.locator(".dispatch-selection")).toContainText(
    "Eligibility unresolved",
  );
  for (let n = 0; n < 2; n++)
    await page
      .getByRole("button", { name: "Review assignment", exact: true })
      .click();
  await expect(page.getByRole("alert")).toContainText(
    "does not permit dispatch",
  );
  await expect(
    page.getByRole("dialog", { name: "Confirm internal assignment" }),
  ).toHaveCount(0);
  const state = await business(page);
  expect(state.assignments).toHaveLength(2);
  expect(state.attempts).toHaveLength(2);
  await expect(page.locator(".dispatch-attempt-list > li")).toHaveCount(1);
  await page.getByText("Attempt evidence", { exact: true }).click();
  for (const attempt of state.attempts)
    await expect(page.locator(".dispatch-attempts")).toContainText(attempt.id);
  fs.mkdirSync(out, { recursive: true });
  await page.screenshot({
    path: path.join(out, "A04-grouped-rejections.png"),
    fullPage: true,
  });
});

test("A04 accepted review persists once and existing source/navigation links remain connected", async ({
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
  const dialog = page.getByRole("dialog", {
    name: "Confirm internal assignment",
  });
  await expect(dialog).toContainText("COL-B01-03");
  await expect(dialog).toContainText("15 Feb");
  await dialog
    .getByRole("button", { name: "Confirm assignment", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "Internal assignment accepted",
  );
  const accepted = await business(page);
  expect(
    accepted.assignments.filter((a: { bookingIds: string[] }) =>
      a.bookingIds.includes("COL-B01-03"),
    ),
  ).toHaveLength(1);
  await page.reload();
  expect((await business(page)).assignments).toEqual(accepted.assignments);
  await expect(page.locator(".dispatch-assigned-list")).toContainText(
    "Adjoa Asare",
  );
  await page
    .getByRole("link", { name: "View assigned route", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Routes & monitoring", exact: true }),
  ).toBeVisible();
  await page.goto("/bookings/COL-B01-03");
  await expect(page.locator("main")).toContainText("Yaw Owusu");
});

test("A04 refresh, completed and uncertain reassignment controls preserve guarded source ownership", async ({
  page,
}) => {
  await page.goto("/dispatch");
  for (const id of ["COL-M5-01", "COL-M5-04", "COL-B01-04"])
    await expect(
      page.getByRole("button", { name: `Reassign ${id}`, exact: true }),
    ).toBeDisabled();
  await expect(page.locator(".dispatch-assigned")).toContainText(
    "Completed — locked",
  );
  await expect(page.locator(".dispatch-assigned")).toContainText(
    "investigation required (O8)",
  );
  await page
    .getByRole("button", { name: "Select eligible group", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Refresh availability", exact: true })
    .click();
  await expect(
    page.getByRole("checkbox", { name: "Adjoa Asare", exact: true }),
  ).toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: "Abena Addo", exact: true }),
  ).toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: "Kojo Addy", exact: true }),
  ).not.toBeChecked();
  expect(await business(page)).toBeNull();
});

for (const [width, height, mode] of [
  [1440, 900, "expanded"],
  [1440, 900, "collapsed"],
  [1366, 900, "expanded"],
  [1024, 900, "expanded"],
  [768, 1024, "collapsed"],
  [390, 844, "expanded"],
] as const) {
  test(`A04 ${width}px ${mode}: readable reflow, preserved shell and visible keyboard focus`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(
      (value) =>
        localStorage.setItem(
          "dumpiit.admin.sidebar.v1",
          JSON.stringify({ version: 1, mode: value }),
        ),
      mode,
    );
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/dispatch");
    await page.evaluate(() => document.fonts.ready);
    const rects = await page
      .locator(".dispatch-grid > .card")
      .evaluateAll((elements) =>
        elements.map((element) => {
          const r = element.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        }),
      );
    expect(rects).toHaveLength(3);
    if (width >= 1366)
      expect(
        Math.max(...rects.map((r) => r.y)) - Math.min(...rects.map((r) => r.y)),
      ).toBeLessThan(1);
    if (width === 390) {
      expect(rects[0].y).toBeLessThan(rects[1].y);
      expect(rects[1].y).toBeLessThan(rects[2].y);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    const headerHeight = await page
      .locator(".topbar")
      .evaluate((e) => e.getBoundingClientRect().height);
    expect(headerHeight).toBe(64);
    const checkbox = page.getByRole("checkbox", {
      name: "Adjoa Asare",
      exact: true,
    });
    await checkbox.focus();
    expect(
      await checkbox.evaluate((e) => getComputedStyle(e).outlineStyle),
    ).not.toBe("none");
    await page.keyboard.press("Space");
    await expect(checkbox).toBeChecked();
    if (width === 390) {
      await page
        .getByRole("button", { name: "Open navigation", exact: true })
        .click();
      await expect(
        page.getByRole("dialog", { name: "Admin navigation", exact: true }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(
        page.getByRole("button", { name: "Open navigation", exact: true }),
      ).toBeFocused();
    }
    expect(errors).toEqual([]);
  });
}
