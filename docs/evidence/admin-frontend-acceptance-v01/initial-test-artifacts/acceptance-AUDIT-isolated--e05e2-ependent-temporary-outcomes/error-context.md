# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: acceptance.spec.ts >> AUDIT: isolated Ama pre-collection study exercises every original stage and independent temporary outcomes
- Location: e2e\acceptance.spec.ts:237:1

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.click: Test timeout of 120000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Confirm assignment', exact: true })

```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - link "Skip to content" [ref=f2e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=f2e5]:
    - generic [ref=f2e6]: Dumpiit
    - navigation [ref=f2e7]:
      - link "Dashboard" [ref=f2e8] [cursor=pointer]:
        - /url: /
      - generic [ref=f2e12]:
        - paragraph [ref=f2e13]: Operations
        - link "Bookings" [ref=f2e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=f2e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=f2e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=f2e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=f2e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=f2e34]:
        - paragraph [ref=f2e35]: Services
        - link "Areas & calendar" [ref=f2e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=f2e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=f2e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=f2e48]:
        - paragraph [ref=f2e49]: People & resources
        - link "Customers" [ref=f2e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=f2e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=f2e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=f2e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=f2e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=f2e70]:
        - paragraph [ref=f2e71]: Finance
        - link "Payments & reports" [ref=f2e72] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=f2e76] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=f2e80] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=f2e84] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=f2e88]:
        - paragraph [ref=f2e89]: Inventory & fuel
        - link "Stock & assets" [ref=f2e90] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=f2e94] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=f2e98]:
        - paragraph [ref=f2e99]: Administration
        - link "Support" [ref=f2e100] [cursor=pointer]:
          - /url: /support
        - link "Settings" [ref=f2e104] [cursor=pointer]:
          - /url: /settings
    - generic [ref=f2e108]:
      - paragraph [ref=f2e109]: Other modules unavailable
      - button "Super Admin" [ref=f2e110] [cursor=pointer]
  - banner [ref=f2e112]:
    - search [ref=f2e113]:
      - generic [ref=f2e114]: Search bookings
      - textbox "Search bookings" [ref=f2e115]:
        - /placeholder: Search bookings…
      - generic [ref=f2e116]: Ctrl K
    - generic [ref=f2e117]: Mock workspace
    - button "Notifications" [ref=f2e118] [cursor=pointer]
    - button "Super Admin" [ref=f2e121] [cursor=pointer]
  - main [ref=f2e122]:
    - generic [ref=f2e123]:
      - generic [ref=f2e124]:
        - heading "Dispatch and assignment" [level=1] [ref=f2e125]
        - paragraph [ref=f2e126]: 19 Feb · Spintex / Baatsona · Updated 10:40
      - generic [ref=f2e127]: 19 Feb · Spintex / Baatsona
    - generic [ref=f2e128]:
      - strong [ref=f2e129]: 1 eligible unassigned collections
      - link "View assigned route" [ref=f2e130] [cursor=pointer]:
        - /url: /routes
    - generic [ref=f2e131]:
      - generic [ref=f2e132]:
        - heading "Collections" [level=2] [ref=f2e133]
        - generic [ref=f2e134]:
          - generic [ref=f2e135]:
            - checkbox "Ama Mensah" [checked] [ref=f2e136]
            - text: Ama Mensah
          - paragraph [ref=f2e137]: COL-SUB-AMA03 · 09:00–12:00 · Spintex / Baatsona
          - paragraph [ref=f2e138]: 1 medium · General waste · Covered · Confirmed
          - link "Inspect booking" [ref=f2e139] [cursor=pointer]:
            - /url: /bookings/COL-SUB-AMA03
        - generic [ref=f2e140]:
          - button "Select eligible group" [ref=f2e141] [cursor=pointer]
          - button "Clear selection" [ref=f2e142] [cursor=pointer]
      - generic [ref=f2e143]:
        - heading "Assignment review" [level=2] [ref=f2e144]
        - paragraph [ref=f2e145]: 1 selected
        - generic [ref=f2e146]:
          - generic [ref=f2e147]: Company driver
          - combobox "Company driver" [ref=f2e148] [cursor=pointer]:
            - option "Select company driver"
            - option "Yaw Owusu · DRV-007 · Available" [selected]
            - option "Kwame Adu · DRV-008 · Available"
        - generic [ref=f2e149]:
          - generic [ref=f2e150]: Company vehicle
          - combobox "Company vehicle" [ref=f2e151] [cursor=pointer]:
            - option "Select company vehicle"
            - option "GA-2418-24 · Open-bed truck" [selected]
            - option "GA-3260-24 · Company vehicle · Unavailable for new work · Unavailable / restricted · Conflict"
            - option "GA-DEMO-10 · Open-bed truck · Unavailable / restricted"
            - option "GA-DEMO-11 · Box truck · Unavailable / restricted"
        - paragraph [ref=f2e152]: "Test-only compatibility: one medium bin per selected eligible B01 job. No general vehicle-capacity policy is configured."
        - generic [ref=f2e153]:
          - button "Review assignment" [active] [ref=f2e154] [cursor=pointer]
          - button "Refresh availability" [ref=f2e155] [cursor=pointer]
        - alert [ref=f2e156]: "COL-SUB-AMA03: vehicle compatibility is not verified in this test fixture."
    - generic [ref=f2e157]:
      - heading "Assigned work" [level=2] [ref=f2e158]
      - generic [ref=f2e159]:
        - generic [ref=f2e160]: ASG-M5-COMPLETED · Yaw Owusu · GA-2418-24
        - generic [ref=f2e161]: Kofi Owusu, Baatsona Clinic
        - link "Inspect assignment" [ref=f2e162] [cursor=pointer]:
          - /url: /routes?assignment=ASG-M5-COMPLETED
      - generic [ref=f2e163]:
        - generic [ref=f2e164]: ASG-B01-KWESI · Kwame Adu · GA-3260-24
        - generic [ref=f2e165]: Kwesi Appiah
        - link "Inspect assignment" [ref=f2e166] [cursor=pointer]:
          - /url: /routes?assignment=ASG-B01-KWESI
    - generic [ref=f2e167]:
      - heading "Assignment attempts" [level=2] [ref=f2e168]
      - generic [ref=f2e169]:
        - strong [ref=f2e170]: Rejected
        - generic [ref=f2e171]: COL-SUB-AMA03
        - generic [ref=f2e172]: "COL-SUB-AMA03: vehicle compatibility is not verified in this test fixture."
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
> 64  |     .click();
      |      ^ Error: locator.click: Test timeout of 120000ms exceeded.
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
  87  |     await expect(page.locator("main h1").first()).toBeVisible();
  88  |     const h1 = await page.locator("main h1").first().innerText();
  89  |     expect(h1).not.toMatch(/not found|unavailable|restricted access/i);
  90  |     const before = await page.evaluate((k) => localStorage.getItem(k), key);
  91  |     const observed = await page.locator("main").evaluate((el) => ({
  92  |       heading: el.querySelector("h1")?.textContent,
  93  |       text: el.textContent?.slice(0, 13000),
  94  |       buttons: Array.from(el.querySelectorAll("button")).map((b) => ({
  95  |         text: b.textContent,
  96  |         label: b.getAttribute("aria-label"),
  97  |         disabled: b.disabled,
  98  |       })),
  99  |       links: Array.from(el.querySelectorAll("a[href]")).map((a) => ({
  100 |         text: a.textContent,
  101 |         href: a.getAttribute("href"),
  102 |       })),
  103 |       inputs: el.querySelectorAll("input,select,textarea").length,
  104 |       rows: el.querySelectorAll("tbody tr").length,
  105 |     }));
  106 |     expect(
  107 |       observed.buttons.length + observed.links.length + observed.inputs,
  108 |     ).toBeGreaterThan(0);
  109 |     await page.reload();
  110 |     await expect(page.locator("main h1").first()).toHaveText(h1);
  111 |     expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(
  112 |       before,
  113 |     );
  114 |     fs.writeFileSync(
  115 |       path.join(out, "screens", row.id + ".json"),
  116 |       JSON.stringify(
  117 |         {
  118 |           ...row,
  119 |           ...observed,
  120 |           directLoad: "PASS",
  121 |           refresh: "PASS",
  122 |           readDoesNotWrite: "PASS",
  123 |         },
  124 |         null,
  125 |         2,
  126 |       ),
  127 |     );
  128 |   });
  129 | 
  130 | test("AUDIT: all emitted record/source navigation targets resolve, including finance and support handoffs", async ({
  131 |   page,
  132 | }) => {
  133 |   test.setTimeout(240000);
  134 |   const links = new Map<string, string[]>();
  135 |   for (const row of acceptanceRoutes) {
  136 |     const x = JSON.parse(
  137 |       fs.readFileSync(path.join(out, "screens", row.id + ".json"), "utf8"),
  138 |     );
  139 |     for (const l of x.links) {
  140 |       if (!l.href?.startsWith("/") || l.href === "/access") continue;
  141 |       const p = l.href.split("?")[0];
  142 |       if (!links.has(p)) links.set(p, []);
  143 |       links.get(p)!.push(row.id);
  144 |     }
  145 |   }
  146 |   const results = [];
  147 |   for (const [href, from] of links) {
  148 |     await page.goto(href);
  149 |     await expect(page.locator("main h1").first()).toBeVisible();
  150 |     const title = await page.locator("main h1").first().innerText();
  151 |     results.push({ href, from, title });
  152 |   }
  153 |   fs.writeFileSync(
  154 |     path.join(out, "navigation-targets.json"),
  155 |     JSON.stringify(results, null, 2),
  156 |   );
  157 |   expect(
  158 |     results.filter((x) =>
  159 |       /not found|unavailable|restricted access|not implemented/i.test(x.title),
  160 |     ),
  161 |   ).toEqual([]);
  162 | });
  163 | 
  164 | test("AUDIT: Dashboard through completion and handover preserves one booking source across refresh", async ({
```