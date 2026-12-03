import { test, expect } from "@playwright/test";

test("A01 retains its composition with the owner spacing contract and loaded Inter", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1599, height: 984 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const geometry = await page.evaluate(() => {
    const rect = (selector: string) =>
      document.querySelector(selector)!.getBoundingClientRect().toJSON();
    return {
      sidebar: rect(".sidebar"),
      header: rect(".topbar"),
      heading: rect(".dashboard-reference-heading"),
      kpis: rect(".dashboard-kpis"),
      middle: rect(".dashboard-middle"),
      bottom: rect(".dashboard-bottom"),
      followUp: rect(".dashboard-follow-up"),
      sources: rect(".dashboard-retained-summaries"),
      panelInsets: [...document.querySelectorAll(".dashboard-panel")].map(
        (el) => getComputedStyle(el).padding,
      ),
      bottomInset: getComputedStyle(document.querySelector("main")!)
        .paddingBottom,
      fonts: [...document.fonts]
        .filter((face) => face.status === "loaded")
        .map((face) => face.family),
    };
  });
  expect(geometry.sidebar.width).toBe(240);
  expect(geometry.header.height).toBe(64);
  expect(geometry.kpis.top - geometry.heading.bottom).toBe(32);
  expect(geometry.middle.top - geometry.kpis.bottom).toBe(48);
  expect(geometry.bottom.top - geometry.middle.bottom).toBe(40);
  expect(geometry.followUp.top - geometry.bottom.bottom).toBe(40);
  expect(geometry.sources.top - geometry.followUp.bottom).toBe(40);
  expect(geometry.panelInsets.every((padding) => padding === "24px")).toBe(
    true,
  );
  expect(geometry.bottomInset).toBe("48px");
  expect(geometry.fonts).toContain("Inter");
  await expect(page.locator(".dashboard-kpis > a")).toHaveCount(5);
  await expect(
    page.getByRole("meter", { name: "Completed collections", exact: true }),
  ).toHaveAttribute("aria-valuenow", "2");
  await expect(
    page.getByRole("meter", {
      name: "Needs attention collections",
      exact: true,
    }),
  ).toHaveAttribute("aria-valuenow", "0");
});

test("A01 KPI and area cells open the same canonical filtered records as their displayed counts", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .locator(".dashboard-kpis > a")
    .filter({ hasText: "Completed" })
    .click();
  await expect(page).toHaveURL(/status=Confirmed&collection=Completed/);
  await expect(page.locator(".booking-row")).toHaveCount(2);
  await page.goto("/");
  const matrix = page.getByRole("table", {
    name: "Loaded booking activity for Spintex / Baatsona",
  });
  await expect(matrix.locator("tbody tr")).toHaveCount(5);
  await expect(matrix.locator(".heatmap-unloaded")).toHaveCount(25);
  await matrix
    .getByRole("link", {
      name: "Scheduled: 5, 2027-02-15; open source bookings",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(
    /area=SUB-BA01&date=2027-02-15&status=Confirmed/,
  );
  await expect(page.locator(".booking-row")).toHaveCount(5);
  await page.goto("/");
  await page
    .getByRole("link", {
      name: "Resolution: 1, 2027-02-15; open source bookings",
      exact: true,
    })
    .click();
  await expect(page.locator(".booking-row")).toHaveCount(1);
  await expect(page.locator(".booking-rows")).toContainText("Kojo Addy");
});

test("A01 keeps recorded dates, physical obligations and four distinct compact source summaries", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".dashboard-activity li").first()).toContainText(
    "PAY-B01-06",
  );
  await expect(page.locator(".dashboard-activity li").last()).toContainText(
    "14 Feb · 16:30",
  );
  await expect(page.locator(".dashboard-source-tile")).toHaveCount(4);
  const settlement = page.getByRole("region", {
    name: "Settlement summary",
    exact: true,
  });
  await expect(settlement).toContainText("Operational known receipts");
  await expect(settlement).toContainText("GH₵82.00");
  await expect(settlement).toContainText("2 unknown");
  const purchasing = page.getByRole("region", {
    name: "Purchasing summary",
    exact: true,
  });
  await expect(purchasing).toContainText("Provisional source costs");
  await expect(purchasing).toContainText("GH₵750.00");
  await expect(purchasing).toContainText("O7 pending · Disputed: GH₵200.00");
  const payroll = page.getByRole("region", {
    name: "Payroll summary",
    exact: true,
  });
  await expect(payroll).toContainText("February obligations");
  await expect(payroll).toContainText("GH₵2,850.00");
  await expect(payroll).toContainText("Paid: GH₵1,200.00");
  const stock = page.getByRole("region", {
    name: "Stock & Fuel summary",
    exact: true,
  });
  await expect(stock.locator("strong")).toHaveText("3");
  await expect(stock).toContainText("Fuel exceptions: 0");
  await expect(page.locator(".dashboard-retained-summaries .card")).toHaveCount(
    0,
  );
  await expect(page.locator(".dashboard-bin-obligations")).toContainText(
    "Originals ready for return",
  );
  await expect(page.locator(".dashboard-bin-obligations")).toContainText(
    "Temporary bins to retrieve",
  );
  await page
    .getByRole("link", { name: "Open Adjoa Asare", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Booking details", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("GH₵42.00", { exact: true })).toBeVisible();
});

test("A01 shared navigation keeps every module and keyboard search/account actions", async ({
  page,
}) => {
  await page.goto("/");
  for (const label of [
    "Catalogue & pricing",
    "Stock & assets",
    "Financial overview",
  ]) {
    const link = page
      .locator(".sidebar")
      .getByRole("link", { name: label, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toContainText(label);
  }
  await expect(page.locator(".sidebar .admin-nav-link")).toHaveCount(23);
  await page.getByRole("link", { name: "Office fuel", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Office fuel balances", exact: true }),
  ).toBeVisible();
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(
    page.getByRole("textbox", { name: "Search bookings", exact: true }),
  ).toBeFocused();
  await page.keyboard.type("Adjoa");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/bookings\?q=Adjoa/);
  await page.goto("/");
  await page.getByRole("button", { name: "Super Admin", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Super Admin", exact: true }),
  ).toBeFocused();
});

test("A01 has no page overflow at all six widths and the compact bookings table remains keyboard-scrollable", async ({
  page,
}) => {
  for (const width of [1599, 1440, 1366, 1024, 768, 390]) {
    await page.setViewportSize({
      width,
      height:
        width === 1599 ? 984 : width === 768 ? 1024 : width === 390 ? 844 : 900,
    });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Dashboard", exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width === 1440 || width === 1366) {
      const region = await page
        .getByRole("region", { name: "Recent bookings table", exact: true })
        .boundingBox();
      for (const cell of await page
        .locator(".dashboard-bookings .status-pill")
        .all()) {
        const box = await cell.boundingBox();
        expect(box!.x + box!.width).toBeLessThanOrEqual(
          region!.x + region!.width,
        );
      }
      await page
        .locator(".sidebar")
        .getByRole("link", { name: "Settings", exact: true })
        .scrollIntoViewIfNeeded();
      const settings = await page
        .locator(".sidebar")
        .getByRole("link", { name: "Settings", exact: true })
        .boundingBox();
      const footer = await page.locator(".sidebar-account-area").boundingBox();
      expect(settings!.y + settings!.height).toBeLessThanOrEqual(footer!.y);
    }
  }
  const table = page.getByRole("region", {
    name: "Recent bookings table",
    exact: true,
  });
  await table.focus();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => table.evaluate((e) => e.scrollLeft))
    .toBeGreaterThan(0);
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  await expect(
    page.getByRole("dialog", { name: "Admin navigation", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Bookings", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Bookings", exact: true }),
  ).toBeVisible();
});

test("A01 activity uses the existing source-scope guard instead of exposing audit events to Support", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Super Admin", exact: true }).click();
  await page
    .getByLabel("Mock permission profile", { exact: true })
    .selectOption("support");
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  await expect(page.locator(".dashboard-activity")).toContainText(
    "Activity access unavailable for this mock profile.",
  );
  await expect(page.locator(".dashboard-activity li")).toHaveCount(0);
  await expect(
    page
      .locator(".dashboard-activity")
      .getByRole("link", { name: "View all", exact: true }),
  ).toHaveCount(0);
});

test("A01 page styles stay scoped while held pages use the global sidebar", async ({
  page,
}) => {
  for (const route of ["/bookings", "/dispatch", "/catalogue"]) {
    await page.goto(route);
    await expect(page.locator(".dashboard-reference-shell")).toHaveCount(0);
    await expect(page.locator(".topbar .header-avatar")).toHaveCount(1);
    await expect(page.locator(".topbar .header-avatar")).toHaveCSS("width", "32px");
    await expect(page.locator(".topbar")).toHaveCSS("height", "64px");
    await expect(page.locator(".sidebar")).toHaveCSS("width", "240px");
  }
});

test("A01 compact sources keep working owning-module destinations", async ({
  page,
}) => {
  for (const [label, href] of [
    ["Settlement", "/payments"],
    ["Purchasing", "/expenses"],
    ["Payroll", "/salary-periods/SAL-FEB-DEMO-01"],
    ["Stock & Fuel", "/stock"],
    ["Paid: GH₵1,200.00 · Cashbook", "/money-accounts"],
    ["Fuel exceptions: 0 · Open fuel", "/fuel"],
    ["View details", "/financial-overview"],
  ]) {
    await page.goto("/");
    await page
      .locator(".dashboard-retained-summaries")
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(href + "$"));
    await expect(page.locator("main h1")).toBeVisible();
    await expect(
      page.getByText("You do not have access", { exact: false }),
    ).toHaveCount(0);
  }
});

test("A01 compact sources preserve payroll, inventory and fuel restrictions", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Super Admin", exact: true }).click();
  await page
    .getByLabel("Mock permission profile", { exact: true })
    .selectOption("support");
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  const payroll = page.getByRole("region", {
    name: "Payroll summary",
    exact: true,
  });
  await expect(payroll).toContainText("Payroll access unavailable");
  await expect(payroll.locator("strong")).toHaveText("—");
  await expect(payroll).not.toContainText("GH₵2,850.00");
  await expect(payroll.getByRole("link", { name: /Cashbook/ })).toHaveCount(0);
  const stock = page.getByRole("region", {
    name: "Stock & Fuel summary",
    exact: true,
  });
  await expect(stock).toContainText("Inventory access unavailable");
  await expect(stock).toContainText("Fuel access unavailable");
  await expect(stock.locator("strong")).toHaveText("—");
  await expect(stock.getByRole("link", { name: /Open fuel/ })).toHaveCount(0);
  await expect(
    page.getByRole("region", { name: "Settlement summary", exact: true }),
  ).toContainText("2 unknown");
});

test("A01 retains compact sources at390px and adapts the table to available card width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1599, height: 984 });
  await page.goto("/");
  await expect(
    page.locator(".dashboard-bookings .dashboard-compact-service").first(),
  ).toBeHidden();
  await expect(page.locator(".dashboard-bookings th").nth(1)).toHaveText(
    "Service",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => document.fonts.ready);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(390);
  for (const name of [
    "Settlement summary",
    "Purchasing summary",
    "Payroll summary",
    "Stock & Fuel summary",
  ]) {
    await expect(page.getByRole("region", { name, exact: true })).toBeVisible();
  }
});

test("A01 reviewed responsive labels keep clearance from chart values, arrows and sticky status", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "dumpiit.admin.sidebar.v1",
      JSON.stringify({ version: 1, mode: "expanded" }),
    ),
  );
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const chartGap = await page.evaluate(() => {
    const context = document
      .querySelector(".dashboard-progress .dashboard-panel-context")!
      .getBoundingClientRect();
    const values = [
      ...document.querySelectorAll(".dashboard-chart-bar strong"),
    ].map((e) => e.getBoundingClientRect().top);
    return Math.min(...values) - context.bottom;
  });
  expect(chartGap).toBeGreaterThanOrEqual(8);
  await page.setViewportSize({ width: 1366, height: 900 });
  const gaps = await page.evaluate(() => {
    const ink = (selector: string) => {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector(selector)!);
      return range.getBoundingClientRect();
    };
    return {
      arrow:
        document.querySelector(".dashboard-kpi-arrow")!.getBoundingClientRect()
          .left -
        ink(".dashboard-kpi-featured .dashboard-kpi-body > span").right,
      date:
        document
          .querySelector(
            ".dashboard-bookings tbody tr:first-child td:last-child",
          )!
          .getBoundingClientRect().left -
        ink(".dashboard-bookings tbody tr:first-child td:nth-child(4) small")
          .right,
    };
  });
  // The shared stable gutter reduces actual1366 content width by10px.
  // Keep a clear visible gap there, then protect the prior6px minimum at
  // exactly the historical available content width below.
  expect(gaps.arrow).toBeGreaterThanOrEqual(4);
  expect(gaps.date).toBeGreaterThanOrEqual(4);
  await expect(
    page.locator(".dashboard-bookings td .dashboard-compact-service").first(),
  ).toBeVisible();
  await expect(
    page.locator(".dashboard-bookings tbody tr").first(),
  ).toContainText("Collection + washing");
  const gutter = await page.evaluate(
    () => innerWidth - document.body.getBoundingClientRect().width,
  );
  await page.setViewportSize({ width: 1366 + gutter, height: 900 });
  const historicalWidthGap = await page.evaluate(() => {
    const range = document.createRange();
    range.selectNodeContents(
      document.querySelector(".dashboard-kpi-featured .dashboard-kpi-body > span")!,
    );
    return document.querySelector(".dashboard-kpi-arrow")!.getBoundingClientRect().left - range.getBoundingClientRect().right;
  });
  expect(historicalWidthGap).toBeGreaterThanOrEqual(6);
});
