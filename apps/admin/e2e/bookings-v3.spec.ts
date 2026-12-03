import { test, expect } from "@playwright/test";

test("A: selected inspector follows canonical records without business writes", async ({
  page,
}) => {
  await page.goto("/bookings");
  const raw = await page.evaluate(() =>
    localStorage.getItem("dumpiit.admin.synthetic.v1"),
  );
  const preview = page.getByRole("complementary", { name: "Selected booking" });
  await expect(page.locator(".booking-row")).toHaveCount(6);
  await expect(preview).toContainText("COL-M5-01");
  await expect(preview).toContainText("Amount not recorded");
  for (const [customer, id, details] of [
    ["Adjoa Asare", "COL-B01-03", "GH₵42.00"],
    ["Kwesi Appiah", "COL-B01-04", "Kwame Adu"],
  ]) {
    await page
      .getByRole("button", { name: `Select ${customer} booking`, exact: true })
      .click();
    await expect(preview).toContainText(id);
    await expect(preview).toContainText(details);
    if (customer === "Adjoa Asare")
      await expect(preview).not.toContainText("Original still owed");
    await expect(
      page.getByRole("button", {
        name: `Select ${customer} booking`,
        exact: true,
      }),
    ).toHaveAttribute("aria-pressed", "true");
  }
  expect(
    await page.evaluate(() =>
      localStorage.getItem("dumpiit.admin.synthetic.v1"),
    ),
  ).toBe(raw);
});
test("B: search, quick and advanced filters retain a valid selected record and clear predictably", async ({
  page,
}) => {
  await page.goto("/bookings?selected=COL-M5-01");
  const preview = page.getByRole("complementary", { name: "Selected booking" });
  await page
    .getByRole("textbox", { name: "Search name or reference" })
    .fill("Adjoa");
  await expect(page.locator(".booking-row")).toHaveCount(1);
  await expect(preview).toContainText("Adjoa Asare");
  await page.getByRole("button", { name: "Clear", exact: true }).click();
  await expect(page).toHaveURL(/\/bookings$/);
  await expect(
    page.getByRole("textbox", { name: "Search name or reference" }),
  ).toHaveValue("");
  await expect(page.locator(".booking-row")).toHaveCount(6);
  await page.getByLabel("Service", { exact: true }).selectOption("washing");
  await expect(page.locator(".booking-row")).toHaveCount(2);
  await page.getByLabel("Service", { exact: true }).selectOption("");
  await expect(page).toHaveURL(/\/bookings$/);
  await expect(page.locator(".booking-row")).toHaveCount(6);
  await page
    .getByLabel("Status", { exact: true })
    .selectOption("Needs resolution");
  await expect(page.locator(".booking-row")).toHaveCount(1);
  await expect(preview).toContainText("PAY-B01-06");
  await page
    .getByRole("textbox", { name: "Search name or reference" })
    .fill("no-such-booking");
  await expect(
    page.getByRole("heading", { name: "No bookings found" }),
  ).toBeVisible();
  await expect(preview).toContainText("No booking selected");
  await page
    .getByRole("button", { name: "Clear filters", exact: true })
    .click();
  await expect(page.locator(".booking-row")).toHaveCount(6);
  await expect(preview).toContainText("COL-M5-01");
});
test("C: inspector details and browser history retain filtering, sorting and selected booking", async ({
  page,
}) => {
  await page.goto("/bookings?q=Adjoa&sort=asc");
  await page
    .getByRole("link", { name: "View Booking Details", exact: true })
    .click();
  await expect(page).toHaveURL(/bookings\/COL-B01-03/);
  await expect(
    page.getByRole("heading", { name: "COL-B01-03 · Adjoa Asare" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Back to bookings", exact: true })
    .click();
  await expect(
    page.getByRole("textbox", { name: "Search name or reference" }),
  ).toHaveValue("Adjoa");
  await expect(page.getByRole("button", { name: "Sort Z–A" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open Adjoa Asare booking", exact: true }),
  ).toBeFocused();
  await page.goForward();
  await expect(page).toHaveURL(/bookings\/COL-B01-03/);
});
test("D: unknown historical price stays unknown; accepted42 snapshot remains itemised", async ({
  page,
}) => {
  await page.goto("/bookings/COL-M5-01");
  const price = page
    .getByRole("heading", { name: "Accepted price", exact: true })
    .locator("..");
  await expect(price).toContainText("Amount not recorded");
  await expect(price).not.toContainText("GH₵42.00");
  await expect(
    page.getByText("Pricing reference: Not recorded in the accepted source", {
      exact: true,
    }),
  ).toBeVisible();
  await page.goto("/bookings/COL-B01-03");
  const known = page
    .getByRole("heading", { name: "Accepted price", exact: true })
    .locator("..");
  for (const amount of ["GH₵20.00", "GH₵15.00", "GH₵7.00", "GH₵42.00"])
    await expect(known).toContainText(amount);
});
test("E: accepted completion, unknown milestones and physical obligations remain independent", async ({
  page,
}) => {
  await page.goto("/bookings/COL-M5-01");
  const timeline = page.locator(".service-progress");
  await expect(timeline.locator("li")).toHaveCount(4);
  await expect(timeline.locator(".is-recorded")).toHaveCount(1);
  await expect(timeline.locator(".is-complete")).toContainText("10:10");
  await expect(timeline).toContainText("No event recorded");
  const washing = page
    .getByRole("heading", { name: "Washing & bin return", exact: true })
    .locator("..");
  await expect(washing).toContainText("DMP-M02");
  await expect(washing).toContainText("Washing");
  await expect(washing).toContainText("Original still owed");
  await expect(washing).toContainText("Not selected");
  await expect(washing).toContainText("cleanup incomplete");
});
test("F: completed reassignment stays guarded and saved-location/history controls remain genuine", async ({
  page,
}) => {
  await page.goto("/bookings/COL-M5-01");
  await expect(
    page.getByRole("button", { name: "Reassign COL-M5-01", exact: true }),
  ).toBeDisabled();
  await page
    .getByRole("button", { name: "View saved location", exact: true })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Saved location" }),
  ).toContainText("18 Baatsona Road");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "View saved location", exact: true }),
  ).toBeFocused();
  await page.getByRole("tab", { name: "History", exact: true }).click();
  await expect(page.getByRole("tabpanel")).toContainText("ASG-M5-COMPLETED");
  await expect(page.getByRole("tabpanel")).toContainText(
    "Waste collection completed",
  );
});
test("G: narrow and desktop worklists/details preserve controls, columns and no page overflow", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/bookings");
  for (const width of [1440, 1366, 1024, 768, 390])
    for (const mode of width === 390
      ? ["expanded"]
      : ["expanded", "collapsed"]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(
        (mode) =>
          localStorage.setItem(
            "dumpiit.admin.sidebar.v1",
            JSON.stringify({ version: 1, mode }),
          ),
        mode,
      );
      for (const route of ["/bookings", "/bookings/COL-M5-01"]) {
        await page.goto(route);
        await expect(page.locator("main h1")).toBeVisible();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        if (route === "/bookings") {
          await expect(page.locator(".booking-row")).toHaveCount(6);
          await expect(
            page.getByRole("complementary", { name: "Selected booking" }),
          ).toHaveCSS("display", "block");
        } else {
          const identity = await page
            .locator(".booking-identity h2")
            .boundingBox();
          expect(identity!.width).toBeGreaterThan(180);
          await expect(
            page.getByRole("button", {
              name: "Reassign COL-M5-01",
              exact: true,
            }),
          ).toBeDisabled();
        }
      }
    }
});
test("selection Back/Forward and refresh keep inspector identity without independent fixtures", async ({
  page,
}) => {
  await page.goto("/bookings");
  await page
    .getByRole("button", { name: "Select Adjoa Asare booking", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Select Kwesi Appiah booking", exact: true })
    .click();
  await page.goBack();
  await expect(
    page.getByRole("complementary", { name: "Selected booking" }),
  ).toContainText("COL-B01-03");
  await page.goForward();
  await expect(
    page.getByRole("complementary", { name: "Selected booking" }),
  ).toContainText("COL-B01-04");
  await page.reload();
  await expect(
    page.getByRole("complementary", { name: "Selected booking" }),
  ).toContainText("COL-B01-04");
});
test("row selection has stable hover geometry, visible keyboard focus and direct detail links", async ({
  page,
}) => {
  await page.goto("/bookings");
  const select = page.getByRole("button", {
    name: "Select Adjoa Asare booking",
    exact: true,
  });
  await select.scrollIntoViewIfNeeded();
  const box = await select.boundingBox();
  await select.hover();
  expect(await select.boundingBox()).toEqual(box);
  await expect(select).toHaveCSS("text-decoration-line", "none");
  await select.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(select).toHaveCSS("outline-width", "2px");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("complementary", { name: "Selected booking" }),
  ).toContainText("COL-B01-03");
  await page
    .getByRole("link", { name: "Open Adjoa Asare booking", exact: true })
    .click();
  await expect(page).toHaveURL(/bookings\/COL-B01-03/);
});
test("details keyboard tabs, unavailable changes and missing-record boundary remain explicit", async ({
  page,
}) => {
  await page.goto("/bookings/COL-B01-03");
  await expect(
    page.getByRole("button", {
      name: "Review change · Unavailable",
      exact: true,
    }),
  ).toBeDisabled();
  await page.getByRole("tab", { name: "Service", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Payment", exact: true }),
  ).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("PAY-B01-03");
  await page.keyboard.press("End");
  await expect(page.getByRole("tabpanel")).toContainText("Payment accepted");
  await page.goto("/bookings/UNKNOWN-RECORD");
  await expect(
    page.getByRole("heading", { name: "Booking unavailable", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Booking not found" }),
  ).toBeVisible();
});
