import { test, expect, type Page } from "@playwright/test";
import { acceptanceRoutes } from "./acceptance-register";

const preference = "dumpiit.admin.sidebar.v1";
const routes = [
  "/",
  "/bookings",
  "/bookings/COL-M5-01",
  "/dispatch",
  "/routes",
  "/catalogue",
  "/financial-overview",
  "/stock",
  "/settings",
];
async function geometry(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  return page.locator(".topbar").evaluate((header) => {
    const rect = (selector: string) => {
      const element = header.querySelector(selector)!;
      const { x, y, width, height } = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return { x, y, width, height, radius: style.borderRadius };
    };
    const { x, y, width, height } = header.getBoundingClientRect();
    return {
      header: { x, y, width, height },
      search: rect("#global-search"),
      notifications: rect('button[aria-label="Notifications"]'),
      account: rect(".account-button"),
      avatar: rect(".header-avatar"),
      chevron: rect(".header-chevron"),
    };
  });
}
async function setMode(page: Page, mode: string) {
  await page.evaluate(
    ({ key, mode }) =>
      localStorage.setItem(key, JSON.stringify({ version: 1, mode })),
    { key: preference, mode },
  );
}

test("one header geometry across nine routes at each requested width and sidebar state", async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [1440, 1366, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const mode of width === 390 ? ["expanded"] : ["expanded", "collapsed"]) {
      await setMode(page, mode);
      let baseline: Awaited<ReturnType<typeof geometry>> | undefined;
      for (const route of routes) {
        await page.goto(route);
        const current = await geometry(page);
        expect(current.header.height).toBe(64);
        expect(current.search.height).toBe(44);
        expect(current.notifications.width).toBe(44);
        expect(current.notifications.height).toBe(44);
        expect(current.account.width).toBe(width < 768 ? 64 : 176);
        expect(current.avatar.width).toBe(32);
        expect(current.avatar.height).toBe(32);
        expect(current.chevron.width).toBe(14);
        if (baseline) expect(current, `${width}/${mode} ${route}`).toEqual(baseline);
        else baseline = current;
        const boxes = [current.search, current.notifications, current.account];
        for (let i = 1; i < boxes.length; i++)
          expect(boxes[i].x).toBeGreaterThanOrEqual(boxes[i - 1].x + boxes[i - 1].width + 8);
        for (const box of boxes) {
          expect(box.x).toBeGreaterThanOrEqual(current.header.x);
          expect(box.x + box.width).toBeLessThanOrEqual(current.header.x + current.header.width);
          expect(box.y).toBeGreaterThanOrEqual(0);
          expect(box.y + box.height).toBeLessThanOrEqual(64);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        await expect(page.locator(".topbar")).not.toContainText("Mock workspace");
        await expect(page.locator(".header-avatar")).toHaveText("SA");
      }
    }
  }
});

test("all74 authenticated primaries use the same banner; A06 remains standalone", async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await setMode(page, "expanded");
  await page.reload();
  const baseline = await geometry(page);
  for (const entry of acceptanceRoutes) {
    await page.goto(entry.route);
    if (entry.id === "A06") {
      await expect(page.locator(".topbar")).toHaveCount(0);
      await expect(page.locator(".admin-shell")).toHaveCount(0);
      await expect(page.locator("html")).toHaveCSS("scrollbar-gutter", "auto");
      continue;
    }
    await expect(page.getByRole("banner", { name: "Admin workspace" })).toHaveCount(1);
    expect(await geometry(page), entry.id).toEqual(baseline);
    await expect(page.locator(".topbar .account-button")).toHaveAccessibleName("Super Admin");
    await expect(page.locator(".topbar")).not.toContainText("Mock workspace");
  }
});

test("actual navigation, sidebar toggles and refresh retain the global header contract", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const raw = await page.evaluate(() => localStorage.getItem("dumpiit.admin.synthetic.v1"));
  for (const mode of ["expanded", "collapsed"]) {
    const toggle = page.getByRole("button", { name: mode === "expanded" ? "Expand sidebar" : "Collapse sidebar", exact: true });
    if (await toggle.count()) await toggle.click();
    await expect(page.locator(".admin-shell")).toHaveAttribute("data-sidebar-mode", mode);
    await expect(page.locator(".topbar")).toHaveCSS("margin-left", mode === "expanded" ? "240px" : "76px");
    const baseline = await geometry(page);
    for (const label of ["Bookings", "Dispatch", "Financial overview", "Stock & assets", "Settings", "Dashboard"]) {
      await page.getByRole("navigation", { name: "Workspace destinations" }).getByRole("link", { name: label, exact: true }).click();
      expect(await geometry(page), label).toEqual(baseline);
      if (label === "Bookings") {
        await page.getByRole("link", { name: "Open Adjoa Asare booking", exact: true }).click();
        expect(await geometry(page)).toEqual(baseline);
      }
    }
    await page.reload();
    expect(await geometry(page)).toEqual(baseline);
    await expect(page.locator(".admin-shell")).toHaveAttribute("data-sidebar-mode", mode);
  }
  expect(await page.evaluate(() => localStorage.getItem("dumpiit.admin.synthetic.v1"))).toBe(raw);
});

test("booking-oriented search and Ctrl+K keep their existing scope across navigation", async ({
  page,
}) => {
  await page.goto("/settings");
  await page.keyboard.press("Control+k");
  const input = page.getByRole("textbox", { name: "Search bookings", exact: true });
  await expect(input).toBeFocused();
  await input.fill("Adjoa");
  await page.getByRole("navigation", { name: "Workspace destinations" }).getByRole("link", { name: "Dashboard", exact: true }).click();
  await expect(input).toHaveValue("Adjoa");
  await page.keyboard.press("Control+k");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/bookings\?q=Adjoa$/);
  await expect(page.locator(".booking-row")).toHaveCount(1);
  await expect(page.locator(".booking-row")).toContainText("Adjoa Asare");
  await page.keyboard.press("Meta+k");
  await expect(input).toBeFocused();
});

test("notifications and account retain actions, focus recovery and synthetic tools outside the header", async ({
  page,
}) => {
  await page.goto("/bookings");
  const baseline = await geometry(page);
  const notifications = page.getByRole("button", { name: "Notifications", exact: true });
  await notifications.click();
  await expect(page.getByRole("dialog", { name: "Notifications", exact: true })).toBeVisible();
  expect(await geometry(page)).toEqual(baseline);
  await page.keyboard.press("Escape");
  await expect(notifications).toBeFocused();
  const account = page.locator(".topbar").getByRole("button", { name: "Super Admin", exact: true });
  await account.click();
  const dialog = page.getByRole("dialog", { name: "Mock workspace", exact: true });
  await expect(dialog).toContainText("Synthetic records · No live services");
  await expect(dialog.getByRole("combobox", { name: /^Preview state/ })).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Reset Demo Data", exact: true })).toBeVisible();
  expect(await geometry(page)).toEqual(baseline);
  await page.keyboard.press("Escape");
  await expect(account).toBeFocused();
  await notifications.click();
  await page.getByRole("link", { name: "Open notification history", exact: true }).click();
  await expect(page).toHaveURL(/\/notifications$/);
});

test("phone header retains drawer, search, notifications, profile and visible dropdown indicator", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const baseline = await geometry(page);
  await page.getByRole("button", { name: "Open navigation", exact: true }).click();
  const drawer = page.getByRole("dialog", { name: "Admin navigation", exact: true });
  await expect(drawer).toBeVisible();
  await drawer.getByRole("link", { name: "Dispatch", exact: true }).click();
  expect(await geometry(page)).toEqual(baseline);
  await page.getByRole("button", { name: "Notifications", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "Notifications", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".topbar .account-button").click();
  await expect(page.getByRole("dialog", { name: "Mock workspace", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".header-chevron")).toBeVisible();
  await page.getByRole("textbox", { name: "Search bookings", exact: true }).fill("Kojo");
  await page.keyboard.press("Enter");
  await expect(page.locator(".booking-row")).toHaveCount(1);
  await expect(page.locator(".booking-row")).toContainText("Kojo Addy");
});

test("stable gutter prevents header shifts for short content and overflow changes", async ({
  page,
}) => {
  await page.goto("/bookings");
  await expect(page.locator("html")).toHaveCSS("scrollbar-gutter", "stable");
  const baseline = await geometry(page);
  await page.locator("main").evaluate((main) => main.setAttribute("style", "height:20px;min-height:0;overflow:hidden"));
  expect(await geometry(page)).toEqual(baseline);
  await page.locator("main").evaluate((main) => main.removeAttribute("style"));
  await page.locator("html").evaluate((root) => (root.style.overflowY = "hidden"));
  await expect(page.locator("html")).toHaveCSS("overflow-y", "hidden");
  expect(await geometry(page)).toEqual(baseline);
  await page.locator("html").evaluate((root) => (root.style.overflowY = ""));
  expect(await geometry(page)).toEqual(baseline);
});

test("keyboard focus, control hover geometry and reduced motion remain clear and stable", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await page.keyboard.press("Tab");
  const notifications = page.getByRole("button", { name: "Notifications", exact: true });
  await expect(notifications).toBeFocused();
  expect(await notifications.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
  await page.keyboard.press("Tab");
  const profile = page.locator(".topbar .account-button");
  await expect(profile).toBeFocused();
  const baseline = await geometry(page);
  await profile.hover();
  expect(await geometry(page)).toEqual(baseline);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Mock workspace", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(profile).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(profile).toHaveCSS("transition-duration", "0s");
});
