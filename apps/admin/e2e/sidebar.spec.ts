import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { env } from "node:process";
import { acceptanceRoutes } from "./acceptance-register";
import { capture } from "./evidence";

const out = path.resolve(
  env.DUMPIIT_EVIDENCE_DIR ?? "../../docs/evidence/admin-sidebar-v01/focused",
);
const preference = "dumpiit.admin.sidebar.v1";
const business = "dumpiit.admin.synthetic.v1";
fs.mkdirSync(out, { recursive: true });
async function photo(page: Page, name: string) {
  await page.evaluate(() => document.fonts.ready);
  await capture(
    page,
    { path: path.join(out, name + ".png"), fullPage: false },
    true,
  );
}
async function raw(page: Page) {
  return page.evaluate((key) => localStorage.getItem(key), business);
}
async function mode(page: Page, collapsed: boolean) {
  await expect(page.locator(".admin-sidebar")).toHaveCSS(
    "width",
    collapsed ? "76px" : "240px",
  );
  await expect(page.locator("main")).toHaveCSS(
    "margin-left",
    collapsed ? "76px" : "240px",
  );
  await expect(page.locator(".topbar")).toHaveCSS(
    "margin-left",
    collapsed ? "76px" : "240px",
  );
  const bounds = await page.evaluate(() => {
    const rect = (q: string) =>
      document.querySelector(q)!.getBoundingClientRect();
    return {
      sidebarRight: rect(".admin-sidebar").right,
      mainLeft: rect("main").left,
      headerLeft: rect(".topbar").left,
      mainWidth: rect("main").width,
      scroll: document.documentElement.scrollWidth,
      viewport: innerWidth,
    };
  });
  expect(bounds.mainLeft).toBe(bounds.sidebarRight);
  expect(bounds.headerLeft).toBe(bounds.sidebarRight);
  expect(bounds.scroll).toBeLessThanOrEqual(bounds.viewport);
  return bounds;
}

test("brand keyboard toggle resizes content, uses collapsed destinations and persists without business writes", async ({
  page,
}) => {
  await page.goto("/");
  const before = await raw(page);
  const expanded = await mode(page, false);
  await page
    .getByRole("button", { name: "Collapse sidebar", exact: true })
    .focus();
  await page.keyboard.press("Enter");
  const collapsed = await mode(page, true);
  expect(collapsed.mainWidth - expanded.mainWidth).toBe(164);
  await page
    .locator(".sidebar")
    .getByRole("link", { name: "Bookings", exact: true })
    .click();
  await expect(page).toHaveURL(/\/bookings$/);
  await expect(
    page.locator('.sidebar a[aria-current="page"]'),
  ).toHaveAccessibleName("Bookings");
  const brand = page.getByRole("button", {
    name: "Expand sidebar",
    exact: true,
  });
  await brand.focus();
  await page.keyboard.press("Space");
  await mode(page, false);
  await page.reload();
  await mode(page, false);
  await page
    .getByRole("button", { name: "Collapse sidebar", exact: true })
    .click();
  await page.reload();
  await mode(page, true);
  expect(await raw(page)).toBe(before);
  await expect
    .poll(() =>
      page.evaluate(
        (key) => JSON.parse(localStorage.getItem(key)!).mode,
        preference,
      ),
    )
    .toBe("collapsed");
});

for (const width of [1440, 1366, 1024, 768]) {
  test(`shared sidebar and content fit expanded/collapsed at ${width} across representative modules`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(
      (key) =>
        localStorage.setItem(
          key,
          JSON.stringify({ version: 1, mode: "expanded" }),
        ),
      preference,
    );
    for (const [id, route] of [
      ["A01", "/"],
      ["A60", "/financial-overview"],
      ["A50", "/stock"],
      ["A65", "/support"],
    ]) {
      await page.goto(route);
      const before = await raw(page);
      const expanded = await mode(page, false);
      if (id === "A01" || width === 1440)
        await photo(page, `sidebar-${id}-${width}-expanded`);
      await page
        .getByRole("button", { name: "Collapse sidebar", exact: true })
        .click();
      const collapsed = await mode(page, true);
      expect(collapsed.mainWidth - expanded.mainWidth).toBe(164);
      if (id === "A01" || width === 1440)
        await photo(page, `sidebar-${id}-${width}-collapsed`);
      await page
        .getByRole("button", { name: "Expand sidebar", exact: true })
        .click();
      await mode(page, false);
      expect(await raw(page)).toBe(before);
    }
  });
}

test("phone drawer ignores desktop collapse, contains focus/background, closes on Escape/destination and restores focus", async ({
  page,
}) => {
  await page.addInitScript(
    (key) =>
      localStorage.setItem(
        key,
        JSON.stringify({ version: 1, mode: "collapsed" }),
      ),
    preference,
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".sidebar")).toHaveCount(0);
  expect(
    await page
      .locator("main")
      .evaluate((el) => el.getBoundingClientRect().left),
  ).toBe(0);
  const trigger = page.getByRole("button", {
    name: "Open navigation",
    exact: true,
  });
  await trigger.click();
  const drawer = page.getByRole("dialog", {
    name: "Admin navigation",
    exact: true,
  });
  await expect(drawer).toBeVisible();
  await expect(
    drawer.getByRole("button", { name: "Close dialog", exact: true }),
  ).toBeVisible();
  await expect(
    drawer.getByRole("link", { name: "Bookings", exact: true }),
  ).toContainText("Bookings");
  await expect(drawer.locator(".sidebar-avatar")).toHaveCSS("display", "grid");
  await expect(drawer.locator(".sidebar-avatar")).toHaveCSS(
    "position",
    "static",
  );
  await photo(page, "sidebar-390-drawer");
  for (let n = 0; n < 30; n++) {
    await page.keyboard.press("Tab");
    expect(
      await drawer.evaluate((el) => el.contains(document.activeElement)),
    ).toBe(true);
  }
  await page.keyboard.press("Shift+Tab");
  expect(
    await drawer.evaluate((el) => el.contains(document.activeElement)),
  ).toBe(true);
  await page
    .locator(".global-search input")
    .evaluate((el) => (el as HTMLElement).focus());
  expect(
    await drawer.evaluate((el) => el.contains(document.activeElement)),
  ).toBe(true);
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await drawer
    .getByRole("link", { name: "Financial overview", exact: true })
    .click();
  await expect(drawer).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Financial overview", exact: true }),
  ).toBeVisible();
  await expect(trigger).toBeFocused();
  await page.setViewportSize({ width: 1024, height: 900 });
  await mode(page, true);
  await page.setViewportSize({ width: 390, height: 844 });
  await trigger.click();
  await drawer
    .getByRole("button", { name: "Close dialog", exact: true })
    .click();
  await expect(trigger).toBeFocused();
  expect(
    await page.evaluate(
      (key) => JSON.parse(localStorage.getItem(key)!).mode,
      preference,
    ),
  ).toBe("collapsed");
});

test("rail labels work on hover and keyboard, escape dismissal and account/scroll controls remain usable", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Collapse sidebar", exact: true })
    .click();
  await mode(page, true);
  const bookings = page
    .locator(".sidebar")
    .getByRole("link", { name: "Bookings", exact: true });
  await bookings.hover();
  await expect(page.getByRole("tooltip")).toHaveText("Bookings");
  await page.getByRole("tooltip").hover();
  await expect(page.getByRole("tooltip")).toBeVisible();
  await bookings.focus();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("tooltip")).toHaveText("Dispatch");
  const settings = page
    .locator(".sidebar")
    .getByRole("link", { name: "Settings", exact: true });
  await settings.focus();
  await expect(page.getByRole("tooltip")).toHaveText("Settings");
  const settingsBox = await settings.boundingBox(),
    footer = await page.locator(".sidebar-account-area").boundingBox();
  expect(settingsBox!.y + settingsBox!.height).toBeLessThanOrEqual(footer!.y);
  const account = page.getByRole("button", {
    name: "Account and administrative controls",
    exact: true,
  });
  await account.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("dialog", { name: "Mock workspace", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(account).toBeFocused();
  for (const width of [1024, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await account.hover();
    await account.focus();
    const avatar = page.locator(".admin-sidebar .sidebar-avatar");
    await expect(avatar).toHaveCSS("display", "grid");
    await expect(avatar).toHaveCSS("position", "static");
    const box = await avatar.boundingBox();
    expect(box!.x + box!.width).toBeLessThan(76);
  }
});

test("corrupt and unavailable preference storage retain operable navigation without changing business storage", async ({
  page,
  browser,
}) => {
  await page.addInitScript(
    (key) => localStorage.setItem(key, "{invalid"),
    preference,
  );
  await page.goto("/");
  const before = await raw(page);
  await mode(page, false);
  expect(
    await page.evaluate((key) => localStorage.getItem(key), preference),
  ).toBe("{invalid");
  const blockedContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const blocked = await blockedContext.newPage();
  const errors: string[] = [];
  blocked.on("pageerror", (error) => errors.push(error.message));
  await blocked.addInitScript((key) => {
    const get = Storage.prototype.getItem,
      set = Storage.prototype.setItem;
    Storage.prototype.getItem = function (k) {
      if (k === key) throw new DOMException("Denied", "SecurityError");
      return get.call(this, k);
    };
    Storage.prototype.setItem = function (k, v) {
      if (k === key) throw new DOMException("Quota", "QuotaExceededError");
      set.call(this, k, v);
    };
  }, preference);
  await blocked.goto("http://127.0.0.1:5173/");
  await mode(blocked, false);
  await blocked
    .getByRole("button", { name: "Collapse sidebar", exact: true })
    .click();
  await mode(blocked, true);
  await blocked
    .getByRole("button", { name: "Expand sidebar", exact: true })
    .click();
  await mode(blocked, false);
  expect(await raw(blocked)).toBe(before);
  expect(errors).toEqual([]);
  await blockedContext.close();
});

test("sidebar toggling retains selected booking/filter state, Back/Forward and reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/bookings?q=Adjoa&selected=COL-B01-03");
  const before = await raw(page);
  const selected = page.locator(".booking-row.is-selected");
  await expect(selected).toContainText("Adjoa Asare");
  await page
    .getByRole("button", { name: "Collapse sidebar", exact: true })
    .click();
  await mode(page, true);
  await expect(selected).toContainText("Adjoa Asare");
  await expect(
    page.getByRole("textbox", {
      name: "Search name or reference",
      exact: true,
    }),
  ).toHaveValue("Adjoa");
  await expect(page).toHaveURL(/bookings\?q=Adjoa/);
  await expect(page.locator(".sidebar")).toHaveCSS("transition-duration", "0s");
  await page
    .locator(".sidebar")
    .getByRole("link", { name: "Stock & assets", exact: true })
    .click();
  await expect(
    page.locator('.sidebar a[aria-current="page"]'),
  ).toHaveAccessibleName("Stock & assets");
  await page.goBack();
  await expect(page).toHaveURL(/bookings\?q=Adjoa/);
  await expect(
    page.locator('.sidebar a[aria-current="page"]'),
  ).toHaveAccessibleName("Bookings");
  await page.goForward();
  await expect(
    page.locator('.sidebar a[aria-current="page"]'),
  ).toHaveAccessibleName("Stock & assets");
  expect(await raw(page)).toBe(before);
});

test("all75 primaries retain their shell contract:74 share navigation and A06 stays standalone access", async ({
  page,
}) => {
  test.setTimeout(300_000);
  const errors: string[] = [],
    results = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const { id, route } of acceptanceRoutes) {
    await page.goto(route);
    await expect(page.locator("main h1").first()).toBeVisible();
    if (route === "/access") {
      await expect(page.locator(".admin-sidebar")).toHaveCount(0);
      await expect(
        page.getByRole("heading", { name: "Sign in", exact: true }),
      ).toBeVisible();
      results.push({
        id,
        route,
        active: null,
        label: "Existing standalone access boundary preserved",
      });
      continue;
    }
    await expect(page.locator(".admin-sidebar")).toHaveCount(1);
    await expect(page.locator(".admin-nav-link")).toHaveCount(23);
    const current = page.locator('.admin-nav-link[aria-current="page"]');
    await expect(current).toHaveCount(1);
    results.push({
      id,
      route,
      active: await current.getAttribute("href"),
      label: await current.getAttribute("aria-label"),
    });
  }
  expect(errors).toEqual([]);
  fs.writeFileSync(
    path.join(out, "sidebar-primary-navigation.json"),
    JSON.stringify(results, null, 2),
  );
});
