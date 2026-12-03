import { env as evidenceEnvironment } from "node:process";
import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const output = path.resolve(
  evidenceEnvironment.DUMPIIT_EVIDENCE_DIR ??
    "../../docs/evidence/admin-v2-pilot-v01/focused",
);
const pilots = [
  ["A01", "/", "Dashboard"],
  ["A02", "/bookings", "Bookings"],
  ["A04", "/dispatch", "Dispatch and assignment"],
  ["A12", "/catalogue", "Service catalogue"],
] as const;
const errors = new WeakMap<Page, string[]>();
test("rendered text, focus and control boundaries retain accessible contrast", async ({
  page,
}) => {
  await page.goto("/bookings");
  const colors = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(
      [
        "text",
        "secondary",
        "muted",
        "canvas",
        "surface",
        "raised",
        "lime",
        "on-lime",
        "focus",
        "control-border",
      ].map((name) => [name, style.getPropertyValue(`--${name}`).trim()]),
    );
  });
  const luminance = (hex: string) => {
    const channels = [1, 3, 5]
      .map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255)
      .map((value) =>
        value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
      );
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const checks = [
    ["text", "surface", 4.5],
    ["secondary", "surface", 4.5],
    ["muted", "surface", 4.5],
    ["on-lime", "lime", 4.5],
    ["focus", "surface", 3],
    ["control-border", "surface", 3],
  ] as const;
  const results = checks.map(([foreground, background, minimum]) => {
    const a = luminance(colors[foreground]),
      b = luminance(colors[background]);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    expect(ratio, `${foreground} on ${background}`).toBeGreaterThanOrEqual(
      minimum,
    );
    return {
      foreground: colors[foreground],
      background: colors[background],
      ratio,
      minimum,
    };
  });
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(
    path.join(output, "contrast.json"),
    JSON.stringify(results, null, 2),
  );
});
test.beforeEach(({ page }) => {
  const findings: string[] = [];
  errors.set(page, findings);
  page.on("pageerror", (error) => findings.push(error.message));
  page.on("request", (request) => {
    if (!/^(http:\/\/127\.0\.0\.1:5173\/|data:|blob:)/.test(request.url()))
      findings.push(request.url());
  });
});
test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]));

for (const width of [1440, 1366, 1024, 768, 390]) {
  test(`pilot presentation and bounded table scrolling at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({
      width,
      height: width === 768 ? 1024 : width === 390 ? 844 : 900,
    });
    const measurements: unknown[] = [];
    for (const [id, route, heading] of pilots) {
      await page.goto(route);
      await expect(
        page.getByRole("heading", { name: heading, exact: true }),
      ).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect
        .poll(() =>
          page.evaluate(() =>
            [...document.images]
              .filter((img) => !img.complete || !img.naturalWidth)
              .map((img) => img.src),
          ),
        )
        .toEqual([]);
      const geometry = await page.evaluate(() => {
        const h1 = document.querySelector("h1")!;
        const style = getComputedStyle(h1);
        const controls = [
          ...document.querySelectorAll<HTMLElement>(
            "main button, main a.button, main input, main select",
          ),
        ]
          .filter(
            (el) =>
              el.getClientRects().length &&
              !el.closest(".table-scroll") &&
              getComputedStyle(el).visibility !== "hidden",
          )
          .map((el) => ({
            label:
              el.getAttribute("aria-label") ??
              el.textContent?.trim().slice(0, 80),
            x: el.getBoundingClientRect().x,
            right: el.getBoundingClientRect().right,
            height: el.getBoundingClientRect().height,
          }));
        return {
          width: innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          font: style.fontFamily,
          loadedFonts: [...document.fonts]
            .filter((face) => face.status === "loaded")
            .map((face) => face.family),
          titleSize: style.fontSize,
          controls,
          brokenImages: [...document.images]
            .filter((img) => !img.complete || !img.naturalWidth)
            .map((img) => img.src),
        };
      });
      expect(
        geometry.documentWidth,
        `${id}: no page-level horizontal overflow`,
      ).toBeLessThanOrEqual(width + 1);
      expect(geometry.font).toContain("Inter");
      expect(geometry.loadedFonts).toContain("Inter");
      expect(geometry.brokenImages).toEqual([]);
      for (const control of geometry.controls) {
        expect(
          control.x,
          `${id}: ${control.label} left edge`,
        ).toBeGreaterThanOrEqual(-1);
        expect(
          control.right,
          `${id}: ${control.label} right edge`,
        ).toBeLessThanOrEqual(width + 1);
      }
      measurements.push({ id, ...geometry });
      const directory = path.join(output, "screens", id);
      fs.mkdirSync(directory, { recursive: true });
      await page.screenshot({
        path: path.join(directory, `${width}.png`),
        fullPage: false,
      });
      await page.screenshot({
        path: path.join(directory, `${width}-full.png`),
        fullPage: true,
      });
      if (id === "A02") {
        const rows = page.locator(".booking-row");
        await expect(rows).toHaveCount(6);
        for (const row of await rows.all()) {
          const box = await row.boundingBox();
          expect(box.x).toBeGreaterThanOrEqual(0);
          expect(box.x + box.width).toBeLessThanOrEqual(width);
          await expect(row.locator(".booking-row-states")).toBeVisible();
        }
        await page
          .getByRole("button", {
            name: "Select Kofi Owusu booking",
            exact: true,
          })
          .focus();
        await page.keyboard.press("Enter");
        await expect(
          page.getByRole("complementary", { name: "Selected booking" }),
        ).toContainText("COL-M5-01");
        await expect(
          page.getByRole("link", { name: "Open Adjoa Asare booking" }),
        ).toBeVisible();
      }
    }
    fs.writeFileSync(
      path.join(output, `pilot-measurements-${width}.json`),
      JSON.stringify(measurements, null, 2),
    );
  });
}

test("narrow navigation traps focus, closes on Escape and reaches Catalogue", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Admin navigation" });
  await expect(dialog).toBeVisible();
  for (let index = 0; index < 30; index++) {
    await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate((el) => el.contains(document.activeElement)),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog
    .getByRole("link", { name: "Catalogue & pricing", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Service catalogue", exact: true }),
  ).toBeVisible();
  await expect(dialog).toHaveCount(0);
});

test("selection summary follows real dispatch choices without confirming work", async ({
  page,
}) => {
  await page.goto("/dispatch");
  await page
    .getByRole("checkbox", { name: "Adjoa Asare", exact: true })
    .check();
  const summary = page.locator(".dispatch-selection");
  await expect(summary).toContainText("Adjoa Asare");
  await expect(summary).toContainText("16 Community Road");
  await expect(summary).toContainText("Spintex / Baatsona");
  await expect(summary).toContainText("Eligible for review");
  await page
    .getByRole("button", { name: "Review assignment", exact: true })
    .click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(
    page.getByRole("dialog", { name: "Confirm internal assignment" }),
  ).toHaveCount(0);
  await page
    .getByRole("button", { name: "Clear selection", exact: true })
    .click();
  await expect(summary).not.toContainText("Adjoa Asare");
  await page.getByRole("checkbox", { name: "Kojo Addy", exact: true }).check();
  await expect(summary).toContainText("Eligibility unresolved");
});

test("catalogue previews real definitions, grid/list share filters and draft guards", async ({
  page,
}) => {
  await page.goto("/catalogue");
  await page
    .getByRole("button", { name: "Preview Bin washing", exact: true })
    .click();
  await expect(
    page.getByRole("complementary", { name: "Definition preview" }),
  ).toContainText("SVC-WASH");
  await page
    .getByRole("button", { name: "Inspect definition", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("COL-B01-03");
  await expect(page.getByLabel("Name", { exact: true })).toBeDisabled();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Inspect definition", exact: true }),
  ).toBeFocused();
  await page.getByLabel("Filter catalogue type").selectOption("Bin");
  await expect(page.getByRole("article")).toHaveCount(3);
  await page.getByRole("button", { name: "List view", exact: true }).click();
  await expect(page.getByRole("row")).toHaveCount(4);
  await expect(page.getByRole("table")).toContainText("BIN-M");
  await page.getByRole("button", { name: "Grid view", exact: true }).click();
  await page
    .getByLabel("Search catalogue", { exact: true })
    .fill("no-definition-matches");
  await expect(
    page.getByRole("heading", { name: "No catalogue definitions match." }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Clear catalogue filters", exact: true })
    .click();
  await expect(page.getByRole("article")).toHaveCount(20);
  await page.setViewportSize({ width: 390, height: 844 });
  await page
    .getByRole("button", { name: "Preview Bin washing", exact: true })
    .click();
  const compactPreview = page.getByRole("dialog", {
    name: "Definition preview",
    exact: true,
  });
  await expect(compactPreview).toContainText("SVC-WASH");
  fs.mkdirSync(path.join(output, "states"), { recursive: true });
  await page.screenshot({
    path: path.join(output, "states", "catalogue-preview-390.png"),
  });
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Preview Bin washing", exact: true }),
  ).toBeFocused();
});

test("shared loading, empty and error states retain recovery controls", async ({
  page,
}) => {
  await page.goto("/bookings");
  for (const [value, expected] of [
    ["loading", "Loading sample records"],
    ["empty", "No bookings found"],
    ["error", ""],
  ] as const) {
    await page
      .getByRole("button", { name: "Super Admin", exact: true })
      .first()
      .click();
    await page.getByLabel("Preview state").selectOption(value);
    await page.keyboard.press("Escape");
    if (value === "loading")
      await expect(page.getByRole("status", { name: expected })).toBeVisible();
    if (value === "empty")
      await expect(
        page.getByRole("heading", { name: expected, exact: true }),
      ).toBeVisible();
    if (value === "error") await expect(page.getByRole("alert")).toBeVisible();
    fs.mkdirSync(path.join(output, "states"), { recursive: true });
    await page.screenshot({
      path: path.join(output, "states", `${value}.png`),
    });
  }
});

for (const route of [
  "/bookings/COL-B01-03",
  "/routes",
  "/payments",
  "/salary-periods",
  "/stock",
  "/settings",
]) {
  test(`shared presentation remains operable on ${route}`, async ({ page }) => {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect(page.locator("main h1")).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width + 1);
      const name = route.replaceAll("/", "-").slice(1);
      fs.mkdirSync(path.join(output, "shared-impact"), { recursive: true });
      await page.screenshot({
        path: path.join(output, "shared-impact", `${name}-${width}.png`),
      });
    }
  });
}
