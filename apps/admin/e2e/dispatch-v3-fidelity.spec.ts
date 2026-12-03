import { test, expect, type Page } from "@playwright/test";
import type { BusinessState } from "@dumpiit/domain";
const key = "dumpiit.admin.synthetic.v1";
async function raw(page: Page) {
  return page.evaluate((k) => localStorage.getItem(k), key);
}
test("A04 fidelity: initial history, source links and all guarded collection actions remain visible without writes", async ({
  page,
}) => {
  await page.goto("/dispatch");
  const initial = await raw(page);
  await expect(page.locator(".dispatch-history-row")).toHaveCount(2);
  await expect(page.locator(".dispatch-history-date").first()).toContainText(
    "15 Feb 2027",
  );
  await expect(page.locator(".dispatch-history-common")).toContainText(
    "actor/time not recorded",
  );
  for (const id of ["ASG-M5-COMPLETED", "ASG-B01-KWESI"]) {
    await expect(
      page.getByRole("link", { name: "Inspect assignment " + id, exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Open current route " + id, exact: true }),
    ).toBeVisible();
  }
  for (const id of ["COL-M5-01", "COL-M5-04", "COL-B01-04"]) {
    await expect(
      page.getByRole("button", { name: "Reassign " + id, exact: true }),
    ).toBeDisabled();
    await expect(
      page
        .locator(".dispatch-assigned-list")
        .getByRole("link", { name: id, exact: true }),
    ).toBeVisible();
  }
  await expect(page.locator(".dispatch-attempts")).toContainText(
    "0 recorded attempts",
  );
  await expect(page.locator(".dispatch-selection")).toContainText(
    "not a geographic route",
  );
  expect(await raw(page)).toBe(initial);
});
test("A04 fidelity: accepted history retains each original and its actual actor/time after refresh", async ({
  page,
}) => {
  await page.goto("/dispatch");
  await page
    .getByRole("checkbox", { name: "Adjoa Asare", exact: true })
    .check();
  await page
    .getByLabel("Company driver", { exact: true })
    .selectOption("DRV-007");
  await expect(page.locator(".dispatch-selection")).toContainText("Yaw Owusu");
  await page
    .getByLabel("Company vehicle", { exact: true })
    .selectOption("GA-2418-24");
  await expect(page.locator(".dispatch-selection")).toContainText(
    "16 Community Road",
  );
  await expect(page.locator(".dispatch-selection")).toContainText(
    "09:00–12:00",
  );
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Confirm internal assignment",
    exact: true,
  });
  await expect(dialog).toBeVisible();
  await dialog
    .getByRole("button", { name: "Confirm assignment", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText(
    "Internal assignment accepted",
  );
  const state = JSON.parse((await raw(page))!).business as BusinessState;
  const accepted = state.assignments.find((a) =>
    a.bookingIds.includes("COL-B01-03"),
  )!;
  const event = state.activity.find((e) => e.id === accepted.id);
  await expect(page.locator(".dispatch-history-row")).toHaveCount(3);
  const row = page
    .locator(".dispatch-history-row")
    .filter({ hasText: accepted.id });
  await expect(row).toContainText(
    event
      ? "Original accepted · " + event.time + " · " + event.actor
      : "Original accepted source; actor/time not recorded",
  );
  if (event) {
    await expect(page.locator(".dispatch-history-common")).toHaveCount(0);
    await expect(
      page
        .locator(".dispatch-history-source")
        .filter({ hasText: "actor/time not recorded" }),
    ).toHaveCount(2);
  }
  await page.reload();
  expect(
    (JSON.parse((await raw(page))!).business as BusinessState).assignments,
  ).toEqual(state.assignments);
  await expect(page.locator(".dispatch-history-row")).toHaveCount(3);
  await expect(page.locator(".dispatch-history")).toContainText(
    "ASG-M5-COMPLETED",
  );
  await expect(page.locator(".dispatch-history")).toContainText(
    "ASG-B01-KWESI",
  );
});
test("A04 fidelity: readable controls and complete action IDs fit desktop and narrow containers", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1672, 1440, 1366, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 941 });
    await page.goto("/dispatch");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    const results = await page.locator(".dispatch-v3").evaluate((root) => {
      const frame = root.getBoundingClientRect();
      return [...root.querySelectorAll("button,a,input,select,summary")]
        .map((el) => {
          const r = el.getBoundingClientRect(),
            style = getComputedStyle(el);
          return {
            text: el.textContent?.trim() || el.getAttribute("aria-label"),
            left: r.left,
            right: r.right,
            frameLeft: frame.left,
            frameRight: frame.right,
            width: r.width,
            height: r.height,
            font: parseFloat(style.fontSize),
            clipped: el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1,
          };
        })
        .filter((r) => r.width && r.height);
    });
    for (const control of results) {
      expect(control.left, control.text ?? "control").toBeGreaterThanOrEqual(
        control.frameLeft - 1,
      );
      expect(control.right, control.text ?? "control").toBeLessThanOrEqual(
        control.frameRight + 1,
      );
      expect(control.clipped, control.text ?? "control").toBe(false);
      expect(control.font, control.text ?? "control").toBeGreaterThanOrEqual(
        12,
      );
    }
    await expect(
      page.getByRole("link", { name: "Inspect booking", exact: true }),
    ).toHaveCount(3);
  }
});
