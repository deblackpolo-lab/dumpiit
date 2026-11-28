# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: acceptance.spec.ts >> A06: real primary direct load, refresh and source links
- Location: e2e\acceptance.spec.ts:82:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('main h1').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('main h1').first() with timeout 5000ms
  - waiting for locator('main h1').first()

```

```yaml
- paragraph: Mock Admin access · No real authentication
- heading "Sign in" [level=1]
- text: Staff email address
- textbox "Staff email address": staff@example.test
- button "Continue"
- paragraph: "Authorised fixtures: staff@example.test (full mock access), readonly@example.test (read-only), plus existing employee identities with a reviewed active capability assignment. Selecting a workspace grants no access."
```

# Test source

```ts
  1   | import { test, expect, type Page } from "@playwright/test";
  2   | import fs from "node:fs";
  3   | import path from "node:path";
  4   | import { acceptanceRoutes } from "./acceptance-register";
  5   | import { capture } from "./evidence";
  6   | import { seedBusiness } from "../src/data/seed";
  7   | import { encodeDemo, decodeDemo } from "../src/data/persistence";
  8   | import { legacySnapshot } from "../src/test/legacy";
  9   | import { physicalAction } from "./bin-helpers";
  10  | import {
  11  |   binPosition,
  12  |   syncBinObligations,
  13  |   type BusinessState,
  14  | } from "@dumpiit/domain";
  15  | 
  16  | const out = path.resolve("../../docs/evidence/admin-frontend-acceptance-v01");
  17  | const key = "dumpiit.admin.synthetic.v1";
  18  | fs.mkdirSync(path.join(out, "screens"), { recursive: true });
  19  | test.use({ storageState: { cookies: [], origins: [] } });
  20  | const errors = new WeakMap<Page, string[]>();
  21  | test.beforeEach(({ page }) => {
  22  |   const list: string[] = [];
  23  |   errors.set(page, list);
  24  |   page.on("pageerror", (e) => list.push(e.message));
  25  |   page.on("console", (m) => {
  26  |     if (m.type() === "error") list.push(m.text());
  27  |   });
  28  |   page.on("request", (r) => {
  29  |     if (!/^(http:\/\/127\.0\.0\.1:5173\/|data:|blob:)/.test(r.url()))
  30  |       list.push("External request: " + r.url());
  31  |   });
  32  | });
  33  | test.afterEach(({ page }) => expect(errors.get(page)).toEqual([]));
  34  | async function state(page: Page): Promise<BusinessState> {
  35  |   const raw = await page.evaluate((k) => localStorage.getItem(k), key);
  36  |   return raw ? JSON.parse(raw).business : seedBusiness();
  37  | }
  38  | async function seed(page: Page, s = seedBusiness(), version = 13) {
  39  |   const raw =
  40  |     version === 13
  41  |       ? encodeDemo(s)
  42  |       : JSON.stringify({ version, business: legacySnapshot(s, version as 12) });
  43  |   await page.addInitScript(
  44  |     ({ key, raw }) => {
  45  |       if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  46  |     },
  47  |     { key, raw },
  48  |   );
  49  |   return raw;
  50  | }
  51  | async function assign(page: Page, id: string) {
  52  |   await page.goto("/dispatch?booking=" + id);
  53  |   await page
  54  |     .getByLabel("Company driver", { exact: true })
  55  |     .selectOption("DRV-007");
  56  |   await page
  57  |     .getByLabel("Company vehicle", { exact: true })
  58  |     .selectOption("GA-2418-24");
  59  |   await page
  60  |     .getByRole("button", { name: "Review assignment", exact: true })
  61  |     .click();
  62  |   await page
  63  |     .getByRole("button", { name: "Confirm assignment", exact: true })
  64  |     .click();
  65  |   await expect(page.getByRole("status")).toContainText("accepted");
  66  | }
  67  | async function complete(page: Page, id: string, bin?: string) {
  68  |   await page.goto("/routes?booking=" + id);
  69  |   for (const phase of ["En route", "Arrived", "Waste emptied", "Completed"])
  70  |     await page
  71  |       .getByRole("button", { name: "Record " + phase, exact: true })
  72  |       .click();
  73  |   await page.getByLabel("Agreed waste was emptied").check();
  74  |   if (bin) await page.getByLabel(bin + " was taken for washing").check();
  75  |   await page
  76  |     .getByRole("button", { name: "Accept completed collection" })
  77  |     .click();
  78  |   await expect(page.getByRole("dialog")).toHaveCount(0);
  79  | }
  80  | 
  81  | for (const row of acceptanceRoutes)
  82  |   test(`${row.id}: real primary direct load, refresh and source links`, async ({
  83  |     page,
  84  |   }) => {
  85  |     await seed(page);
  86  |     await page.goto(row.route);
> 87  |     await expect(page.locator("main h1").first()).toBeVisible();
      |                                                   ^ Error: expect(locator).toBeVisible() failed
  88  |     const h1 = await page.locator("main h1").first().innerText();
  89  |     expect(h1).not.toMatch(/not found|unavailable|restricted access/i);
  90  |     const before = await page.evaluate((k) => localStorage.getItem(k), key);
  91  |     const observed = await page
  92  |       .locator("main")
  93  |       .evaluate((el) => ({
  94  |         heading: el.querySelector("h1")?.textContent,
  95  |         text: el.textContent?.slice(0, 13000),
  96  |         buttons: Array.from(el.querySelectorAll("button")).map((b) => ({
  97  |           text: b.textContent,
  98  |           label: b.getAttribute("aria-label"),
  99  |           disabled: b.disabled,
  100 |         })),
  101 |         links: Array.from(el.querySelectorAll("a[href]")).map((a) => ({
  102 |           text: a.textContent,
  103 |           href: a.getAttribute("href"),
  104 |         })),
  105 |         inputs: el.querySelectorAll("input,select,textarea").length,
  106 |         rows: el.querySelectorAll("tbody tr").length,
  107 |       }));
  108 |     expect(
  109 |       observed.buttons.length + observed.links.length + observed.inputs,
  110 |     ).toBeGreaterThan(0);
  111 |     await page.reload();
  112 |     await expect(page.locator("main h1").first()).toHaveText(h1);
  113 |     expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(
  114 |       before,
  115 |     );
  116 |     fs.writeFileSync(
  117 |       path.join(out, "screens", row.id + ".json"),
  118 |       JSON.stringify(
  119 |         {
  120 |           ...row,
  121 |           ...observed,
  122 |           directLoad: "PASS",
  123 |           refresh: "PASS",
  124 |           readDoesNotWrite: "PASS",
  125 |         },
  126 |         null,
  127 |         2,
  128 |       ),
  129 |     );
  130 |   });
  131 | 
  132 | test("AUDIT: all emitted record/source navigation targets resolve, including finance and support handoffs", async ({
  133 |   page,
  134 | }) => {
  135 |   test.setTimeout(240000);
  136 |   const links = new Map<string, string[]>();
  137 |   for (const row of acceptanceRoutes) {
  138 |     const x = JSON.parse(
  139 |       fs.readFileSync(path.join(out, "screens", row.id + ".json"), "utf8"),
  140 |     );
  141 |     for (const l of x.links) {
  142 |       if (!l.href?.startsWith("/") || l.href === "/access") continue;
  143 |       const p = l.href.split("?")[0];
  144 |       if (!links.has(p)) links.set(p, []);
  145 |       links.get(p)!.push(row.id);
  146 |     }
  147 |   }
  148 |   const results = [];
  149 |   for (const [href, from] of links) {
  150 |     await page.goto(href);
  151 |     await expect(page.locator("main h1").first()).toBeVisible();
  152 |     const title = await page.locator("main h1").first().innerText();
  153 |     results.push({ href, from, title });
  154 |   }
  155 |   fs.writeFileSync(
  156 |     path.join(out, "navigation-targets.json"),
  157 |     JSON.stringify(results, null, 2),
  158 |   );
  159 |   expect(
  160 |     results.filter((x) =>
  161 |       /not found|unavailable|restricted access|not implemented/i.test(x.title),
  162 |     ),
  163 |   ).toEqual([]);
  164 | });
  165 | 
  166 | test("AUDIT: Dashboard through completion and handover preserves one booking source across refresh", async ({
  167 |   page,
  168 | }) => {
  169 |   await seed(page);
  170 |   await page.goto("/");
  171 |   await page.getByRole("link", { name: "Bookings", exact: true }).click();
  172 |   await page.getByRole("link", { name: "Open Adjoa Asare booking" }).click();
  173 |   await page.getByRole("link", { name: "Assign work", exact: true }).click();
  174 |   await page
  175 |     .getByLabel("Company driver", { exact: true })
  176 |     .selectOption("DRV-007");
  177 |   await page
  178 |     .getByLabel("Company vehicle", { exact: true })
  179 |     .selectOption("GA-2418-24");
  180 |   await page
  181 |     .getByRole("button", { name: "Review assignment", exact: true })
  182 |     .click();
  183 |   await page
  184 |     .getByRole("button", { name: "Confirm assignment", exact: true })
  185 |     .click();
  186 |   const assigned = await state(page);
  187 |   expect(
```