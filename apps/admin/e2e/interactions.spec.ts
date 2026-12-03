import { test, expect, type Locator } from "@playwright/test";
import fs from "node:fs";

async function stableHover(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  const before = await target.boundingBox();
  await target.hover();
  await expect(target).toHaveCSS("text-decoration-line", "none");
  await expect.poll(() => target.boundingBox()).toEqual(before);
}

test("interactive cards, Dashboard actions and inline sources have distinct stable feedback", async ({
  page,
}) => {
  await page.goto("/");
  for (const selector of [
    ".dashboard-kpi",
    ".dashboard-resource",
    ".dashboard-source-link",
    ".dashboard-dispatch-action",
    ".dashboard-ready-list > a",
    ".dashboard-attention-link",
    ".dashboard-customer",
    ".dashboard-activity li > a",
    ".dashboard-source-tile h3 > a",
    ".dashboard-context-links > a",
  ]) {
    await stableHover(page.locator(selector).first());
  }
  const resource = page.locator(".dashboard-resource").first();
  await resource.hover();
  await expect(resource).toHaveCSS("background-color", "rgb(38, 39, 46)");
  await expect(resource).toHaveCSS("border-color", "rgb(99, 101, 108)");
  await expect(resource).toHaveCSS(
    "transition-duration",
    "0.14s, 0.14s, 0.14s",
  );
  const action = page.locator(".dashboard-source-link").first();
  await action.hover();
  await expect(action).toHaveCSS("color", "rgb(220, 200, 255)");
  const inline = page.locator(".dashboard-source-detail a").first();
  await inline.hover();
  await expect(inline).toHaveCSS("text-decoration-line", "underline");
});

for (const [name, route, selector] of [
  ["Bookings", "/bookings", ".open-link"],
  ["Dispatch", "/dispatch", "main a.button"],
  [
    "Service Catalogue",
    "/catalogue",
    "main a.button:not([aria-current='page'])",
  ],
  [
    "Finance",
    "/financial-overview",
    "main a.button:not([aria-current='page'])",
  ],
  ["Settings", "/settings", "main a.button:not([aria-current='page'])"],
] as const) {
  test(`${name} uses shared button-like feedback without underline or geometry changes`, async ({
    page,
  }) => {
    await page.goto(route);
    const target = page.locator(selector).first();
    await stableHover(target);
    if (name !== "Bookings")
      await expect(target).toHaveCSS("background-color", "rgb(51, 57, 66)");
    await target.focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(target).toBeFocused();
    await expect(target).toHaveCSS("outline-style", "solid");
    await expect(target).toHaveCSS("outline-width", "2px");
  });
}

test("navigation retains lime selection and visible keyboard focus with restrained inactive hover", async ({
  page,
}) => {
  await page.goto("/");
  const active = page.locator("aside a[aria-current='page']");
  await stableHover(active);
  await expect(active).toHaveCSS("background-color", "rgb(211, 241, 131)");
  const inactive = page.locator("aside a[href='/bookings']");
  await stableHover(inactive);
  await expect(inactive).toHaveCSS("background-color", "rgb(36, 37, 43)");
  await active.focus();
  await page.keyboard.press("Tab");
  await expect(inactive).toBeFocused();
  await expect(inactive).toHaveCSS("outline-width", "2px");
  await expect(inactive).toHaveCSS("outline-offset", "-2px");
});

test("collapsed brand tooltip clears Search, page headings and controls across representative routes and widths", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const original = await page.evaluate(() =>
    localStorage.getItem("dumpiit.admin.synthetic.v1"),
  );
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Collapse sidebar", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Space");
  for (const width of [1440, 1024, 768]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/bookings",
      "/dispatch",
      "/catalogue",
      "/financial-overview",
      "/settings",
    ]) {
      await page.goto(route);
      const brand = page.getByRole("button", {
        name: "Expand sidebar",
        exact: true,
      });
      await brand.hover();
      await expect(page.getByRole("tooltip")).toHaveText("Expand sidebar");
      const overlap = await page.evaluate(() => {
        const tip = document
          .querySelector("[role='tooltip']")!
          .getBoundingClientRect();
        const intersect = (r: DOMRect) =>
          Math.max(
            0,
            Math.min(tip.right, r.right) - Math.max(tip.left, r.left),
          ) *
          Math.max(
            0,
            Math.min(tip.bottom, r.bottom) - Math.max(tip.top, r.top),
          );
        return {
          search: intersect(
            document.querySelector(".topbar form")!.getBoundingClientRect(),
          ),
          heading: intersect(
            document.querySelector("main h1")!.getBoundingClientRect(),
          ),
          controls: [...document.querySelectorAll("button,a,input,select")]
            .filter((e) => {
              const r = e.getBoundingClientRect();
              return r.width && r.height && intersect(r) > 0;
            })
            .map((e) => e.getAttribute("aria-label") ?? e.textContent),
          clipped:
            tip.left < 0 ||
            tip.top < 0 ||
            tip.right > innerWidth ||
            tip.bottom > innerHeight,
        };
      });
      expect(overlap).toEqual({
        search: 0,
        heading: 0,
        controls: [],
        clipped: false,
      });
      await page.keyboard.press("Escape");
      await expect(page.getByRole("tooltip")).toHaveCount(0);
    }
  }
  await page
    .getByRole("button", { name: "Expand sidebar", exact: true })
    .focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("tooltip")).toHaveText("Expand sidebar");
  await page.keyboard.press("Enter");
  await expect(page.locator(".admin-sidebar")).toHaveCSS("width", "240px");
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  expect(
    await page.evaluate(() =>
      localStorage.getItem("dumpiit.admin.synthetic.v1"),
    ),
  ).toBe(original);
});

test("reduced motion removes colour transitions and disabled controls retain their state on hover", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const selector of [
    ".dashboard-resource",
    ".dashboard-source-link",
    ".sidebar-brand",
    ".admin-nav-link",
  ])
    await expect(page.locator(selector).first()).toHaveCSS(
      "transition-duration",
      "0s",
    );
  await page.goto("/dispatch");
  const disabled = page.locator("button.button:disabled").first();
  await expect(disabled).toBeVisible();
  const normal = await disabled.evaluate((e) => {
    const c = getComputedStyle(e);
    return {
      background: c.backgroundColor,
      color: c.color,
      border: c.borderColor,
      opacity: c.opacity,
    };
  });
  await disabled.hover({ force: true });
  expect(
    await disabled.evaluate((e) => {
      const c = getComputedStyle(e);
      return {
        background: c.backgroundColor,
        color: c.color,
        border: c.borderColor,
        opacity: c.opacity,
      };
    }),
  ).toEqual(normal);
  await expect(disabled).toBeDisabled();
});

test("accepted A01 body geometry and source content remain unchanged at matching available width after shared header/gutter refinement", async ({
  page,
}) => {
  const baseline = JSON.parse(
    fs.readFileSync(
      new URL(
        "../../../docs/evidence/admin-a01-spacing-v01/review/measurements.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const view of baseline.results) {
    await page.setViewportSize({ width: view.width, height: view.height });
    await page.evaluate(
      (mode) =>
        localStorage.setItem(
          "dumpiit.admin.sidebar.v1",
          JSON.stringify({ version: 1, mode }),
        ),
      view.mode,
    );
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    // The owner-authorised stable root gutter reserves space even in headless
    // Chrome. Match the historical available page width, then permit only the
    // shared header's vertical offset; page-body geometry stays protected.
    const gutter = await page.evaluate(
      () => innerWidth - document.body.getBoundingClientRect().width,
    );
    await page.setViewportSize({ width: view.width + gutter, height: view.height });
    const headerDelta =
      (await page.locator(".topbar").boundingBox())!.height -
      view.rects[".topbar"].height;
    for (const [selector, rect] of Object.entries(view.rects) as [
      string,
      { x: number; y: number; width: number; height: number },
    ][]) {
      const current = await page.locator(selector).boundingBox();
      expect(current, `${view.name}: ${selector}`).toEqual({
        x: rect.x,
        y: rect.y + (selector === ".sidebar" || selector === ".topbar" ? 0 : headerDelta),
        width: rect.width,
        height: selector === ".topbar" ? 64 : rect.height,
      });
    }
    expect(await page.locator("main").innerText()).toBe(view.text);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(view.width + gutter);
  }
});
