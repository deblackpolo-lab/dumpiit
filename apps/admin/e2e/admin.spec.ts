import { env as evidenceEnvironment } from "node:process";
import { capture } from "./evidence";
import { test, expect } from "@playwright/test";
import path from "node:path";
const output = path.resolve(
  evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
    "../../docs/evidence/admin-frontend-acceptance-v02",
);
for (const width of [1024, 390])
  test(`booking worklist states and detail actions remain readable at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/bookings");
    await expect(
      page.getByRole("list", { name: "Bookings worklist" }),
    ).toBeVisible();
    const rows = page.locator(".booking-row");
    await expect(rows).toHaveCount(6);
    for (const row of await rows.all()) {
      await expect(row.locator(".booking-row-states")).toBeVisible();
      const box = await row.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      await expect(row.locator("a.open-link")).toBeVisible();
    }
    await page
      .getByRole("button", { name: "Select Kofi Owusu booking", exact: true })
      .focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("complementary", { name: "Selected booking" }),
    ).toContainText("COL-M5-01");
    await capture(page, {
      path: path.join(output, `A02-statuses-${width}.png`),
      fullPage: true,
    });
  });
test("compact navigation opens the real Bookings view", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Dashboard", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("dialog", { name: "Admin navigation" }),
  ).toBeVisible();
  await expect(page.locator(".mobile-menu")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await capture(page, {
    path: path.join(output, "navigation-drawer-390.png"),
    fullPage: true,
  });
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Bookings", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Admin navigation" }),
  ).not.toBeVisible();
});
test("connected booking journey retains filters, selection and vertical worklist position", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Dashboard", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Search name or reference" })
    .fill("Adjoa");
  await page.getByRole("button", { name: "Sort A–Z" }).click();
  await page.getByRole("link", { name: "Open Adjoa Asare booking" }).click();
  await expect(
    page.getByRole("heading", { name: "COL-B01-03 · Adjoa Asare" }),
  ).toBeVisible();
  await expect(page.getByText("GH₵42.00")).toBeVisible();
  await page.getByRole("button", { name: "Back to bookings" }).click();
  await expect(
    page.getByRole("textbox", { name: "Search name or reference" }),
  ).toHaveValue("Adjoa");
  await expect(page.getByRole("button", { name: "Sort Z–A" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open Adjoa Asare booking" }),
  ).toBeFocused();
  await page.getByRole("link", { name: "Open Adjoa Asare booking" }).click();
  await page.goBack();
  await expect(
    page.getByRole("textbox", { name: "Search name or reference" }),
  ).toHaveValue("Adjoa");
  await expect(
    page.getByRole("link", { name: "Open Adjoa Asare booking" }),
  ).toBeFocused();
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.getByRole("link", { name: "Open Adjoa Asare booking" }).click();
  await page.getByRole("button", { name: "Back to bookings" }).click();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
});
test("filters, empty state, live dialog keyboard and global search work", async ({
  page,
}) => {
  await page.goto("/bookings");
  await expect(
    page.getByRole("list", { name: "Bookings worklist" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page
    .getByLabel("Collection", { exact: true })
    .selectOption("Completed");
  await page.getByRole("button", { name: "Show results" }).click();
  await expect(page.locator(".booking-row")).toHaveCount(2);
  await page
    .getByRole("textbox", { name: "Search name or reference" })
    .fill("unknown");
  await expect(
    page.getByRole("heading", { name: "No bookings found" }),
  ).toBeVisible();
  await capture(page, {
    path: path.join(output, "A02-empty.png"),
    fullPage: true,
  });
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".booking-row")).toHaveCount(6);
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Filters", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Control+k");
  await expect(
    page.getByRole("textbox", { name: "Search bookings" }),
  ).toBeFocused();
  await page.keyboard.type("Kwesi");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("link", { name: "Open Kwesi Appiah booking" }),
  ).toBeVisible();
});
test("session and permission simulations retain current detail and back destination", async ({
  page,
}) => {
  await page.goto("/bookings?q=Adjoa");
  await page.getByRole("link", { name: "Open Adjoa Asare booking" }).click();
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Expire sample session" }).click();
  await expect(
    page.getByRole("heading", { name: "Session expired" }),
  ).toBeVisible();
  await capture(page, {
    path: path.join(output, "session-expired.png"),
    fullPage: true,
  });
  await page.getByRole("button", { name: "Resume sample session" }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByLabel("Email code").fill("246810");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(
    page.getByRole("heading", { name: "Booking details", exact: true }),
  ).toBeVisible();
  await page.locator(".account-button").click();
  await page.getByRole("button", { name: "Remove sample permission" }).click();
  await expect(
    page.getByRole("heading", { name: "Access unavailable" }),
  ).toBeVisible();
  await expect(page.getByText("16 Community Road")).toHaveCount(0);
  await capture(page, {
    path: path.join(output, "permission-denied.png"),
    fullPage: true,
  });
  await page.getByRole("button", { name: "Restore sample permission" }).click();
  await page.getByRole("button", { name: "Back to bookings" }).click();
  await expect(
    page.getByRole("textbox", { name: "Search name or reference" }),
  ).toHaveValue("Adjoa");
});
test("loading and refresh error keep records; retry and render error recovery work", async ({
  page,
}) => {
  await page.goto("/bookings");
  await expect(
    page.getByRole("list", { name: "Bookings worklist" }),
  ).toBeVisible();
  await page.locator(".account-button").click();
  await page.getByLabel("Preview state").selectOption("loading");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("status", { name: "Loading sample records" }),
  ).toBeVisible();
  await capture(page, {
    path: path.join(output, "A02-loading.png"),
    fullPage: true,
  });
  await page.locator(".account-button").click();
  await page.getByLabel("Preview state").selectOption("error");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("alert")).toContainText(
    "last loaded sample records",
  );
  await expect(page.locator(".booking-row")).toHaveCount(6);
  await capture(page, {
    path: path.join(output, "A02-refresh-error.png"),
    fullPage: true,
  });
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(
    page.getByRole("list", { name: "Bookings worklist" }),
  ).toBeVisible();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.locator(".account-button").click();
  await page.getByLabel("Preview state").selectOption("crash");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("heading", { name: "This view could not be displayed" }),
  ).toBeVisible();
  await capture(page, {
    path: path.join(output, "render-error.png"),
    fullPage: true,
  });
  await page.getByRole("button", { name: "Reload view" }).click();
  await expect(page.locator(".booking-row")).toHaveCount(6);
});
test("detail tabs, saved location dialog and unimplemented modules have honest behaviour", async ({
  page,
}) => {
  await page.goto("/bookings/COL-B01-03");
  await page.getByRole("tab", { name: "Service", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Payment", exact: true }),
  ).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("PAY-B01-03");
  await capture(page, {
    path: path.join(output, "A03-payment.png"),
    fullPage: true,
  });
  await page.getByRole("tab", { name: "Service", exact: true }).click();
  await page.getByRole("button", { name: "View saved location" }).click();
  await expect(page.getByRole("dialog")).toContainText("Baatsona");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Close dialog" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "View saved location" }),
  ).toBeFocused();
  await expect(
    page.getByRole("link", { name: "Assign work", exact: true }),
  ).toHaveAttribute("href", "/dispatch?booking=COL-B01-03");
  await expect(
    page.getByRole("link", { name: "Areas & calendar", exact: true }),
  ).toHaveAttribute("href", "/areas");
  await expect(
    page.getByRole("link", { name: "Catalogue & pricing", exact: true }),
  ).toHaveAttribute("href", "/catalogue");
  await expect(
    page.getByRole("link", { name: "Subscriptions", exact: true }),
  ).toHaveAttribute("href", "/subscriptions");
  await expect(
    page.getByRole("link", { name: "Bins & washing", exact: true }),
  ).toHaveAttribute("href", "/bins");
});
for (const width of [1440, 1366, 1024, 390])
  test(`renders A01–A03 without page overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const [id, url, heading] of [
      ["A01", "/", "Dashboard"],
      ["A02", "/bookings", "Bookings"],
      ["A03", "/bookings/COL-B01-03", "Booking details"],
    ]) {
      await page.goto(url);
      await expect(
        page.getByRole("heading", { name: heading, exact: true, level: 1 }),
      ).toBeVisible();
      await capture(page, {
        path: path.join(output, `${id}-${width}.png`),
        fullPage: true,
      });
      const sizes = await page.evaluate(() => ({
        viewport: innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
      if (id === "A02")
        expect(await page.locator(".booking-row").count()).toBe(6);
    }
    expect(errors).toEqual([]);
  });
