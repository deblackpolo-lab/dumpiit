# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing-workflows.spec.ts >> G/H — transfer between canonical routes preserves unrelated order and supports later destination ordering
- Location: e2e\routing-workflows.spec.ts:476:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('status')
Expected substring: "Internal reassignment accepted"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByRole('status') with timeout 5000ms
  - waiting for getByRole('status')

```

```yaml
- link "Skip to content":
  - /url: "#main"
- complementary "Admin navigation":
  - text: Dumpiit
  - navigation:
    - link "Dashboard":
      - /url: /
    - paragraph: Operations
    - link "Bookings":
      - /url: /bookings
    - link "Dispatch":
      - /url: /dispatch
    - link "Routes & monitoring":
      - /url: /routes
    - link "Attention":
      - /url: /attention
    - link "Daily handover":
      - /url: /handover
    - paragraph: Services
    - link "Areas & calendar":
      - /url: /areas
    - link "Catalogue & pricing":
      - /url: /catalogue
    - link "Subscriptions":
      - /url: /subscriptions
    - paragraph: People & resources
    - link "Customers":
      - /url: /customers
    - link "Employees":
      - /url: /employees
    - link "Drivers & vehicles":
      - /url: /drivers
    - link "Vehicles":
      - /url: /vehicles
    - link "Bins & washing":
      - /url: /bins
    - paragraph: Finance
    - link "Payments & reports":
      - /url: /payments
    - link "Financial overview":
      - /url: /financial-overview
    - link "Expenses & purchasing":
      - /url: /expenses
    - link "Payroll & accounts":
      - /url: /salary-periods
    - paragraph: Inventory & fuel
    - link "Stock & assets":
      - /url: /stock
    - link "Office fuel":
      - /url: /fuel
    - paragraph: Administration
    - link "Support":
      - /url: /support
    - link "Settings":
      - /url: /settings
  - paragraph: Other modules unavailable
  - button "Super Admin"
- banner:
  - search:
    - text: Search bookings
    - textbox "Search bookings":
      - /placeholder: Search bookings…
    - text: Ctrl K
  - text: Mock workspace
  - button "Notifications"
  - button "Super Admin"
- main:
  - heading "Dispatch and assignment" [level=1]
  - paragraph: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
  - text: 15 Feb · Spintex / Baatsona
  - strong: 0 eligible unassigned collections
  - link "View assigned route":
    - /url: /routes
  - heading "Collections" [level=2]
  - checkbox "Kojo Addy"
  - text: Kojo Addy
  - paragraph: PAY-B01-06 · Requested 11:00 · Spintex / Baatsona
  - paragraph: Capacity unresolved · Paid · Needs resolution
  - paragraph: Needs eligibility review; no confirmed assignment permitted.
  - link "Inspect booking":
    - /url: /bookings/PAY-B01-06
  - button "Select eligible group"
  - button "Clear selection"
  - heading "Assignment review" [level=2]
  - paragraph: 0 selected
  - text: Company driver
  - combobox "Company driver":
    - option "Select company driver" [selected]
    - option "Yaw Owusu · DRV-007 · Busy"
    - option "Kwame Adu · DRV-008 · Busy"
  - text: Company vehicle
  - combobox "Company vehicle":
    - option "Select company vehicle" [selected]
    - option "GA-2418-24 · Open-bed truck · Conflict"
    - option "GA-3260-24 · Company vehicle · Unavailable for new work · Conflict"
    - option "GA-DEMO-10 · Open-bed truck · Unavailable / restricted"
    - option "GA-DEMO-11 · Box truck · Unavailable / restricted"
  - paragraph: "Test-only compatibility: one medium bin per selected eligible B01 job. No general vehicle-capacity policy is configured."
  - button "Review assignment"
  - button "Refresh availability"
  - heading "Assigned work" [level=2]
  - text: ASG-M5-COMPLETED · Yaw Owusu · GA-2418-24 Kofi Owusu, Baatsona Clinic
  - link "Inspect assignment":
    - /url: /routes?assignment=ASG-M5-COMPLETED
  - button "Reassign COL-M5-01" [disabled]
  - paragraph: "COL-M5-01: Completed — locked"
  - button "Reassign COL-M5-04" [disabled]
  - paragraph: "COL-M5-04: Completed — locked"
  - text: ASG-B01-KWESI · Kwame Adu · GA-3260-24 Kwesi Appiah
  - link "Inspect assignment":
    - /url: /routes?assignment=ASG-B01-KWESI
  - button "Reassign COL-B01-04" [disabled]
  - paragraph: "COL-B01-04: Completed — locked"
  - text: 16500493-ac67-497f-af08-333f209fbd8a · Yaw Owusu · GA-2418-24 Abena Addo
  - link "Inspect assignment":
    - /url: /routes?assignment=16500493-ac67-497f-af08-333f209fbd8a
  - button "Reassign COL-B01-05"
  - text: a7564096-7058-4582-8873-f063c5c8c34d · Kwame Adu · GA-3260-24 Adjoa Asare
  - link "Inspect assignment":
    - /url: /routes?assignment=a7564096-7058-4582-8873-f063c5c8c34d
  - button "Reassign COL-B01-03"
  - heading "Assignment attempts" [level=2]
  - strong: Accepted
  - text: COL-B01-03, COL-B01-05 Internal assignment saved; collection is not completed.
  - heading "Assignment history" [level=2]
  - strong: "a7564096-7058-4582-8873-f063c5c8c34d · Current membership: COL-B01-03"
  - text: Kwame Adu · GA-3260-24 · 2027-02-15 COL-B01-03 Reassigned from 16500493-ac67-497f-af08-333f209fbd8a · Accepted · 2027-02-15T10:40:05.000Z · staff@example.test · Reviewed synthetic replacement; retain customer, progress and physical obligations.
  - link "Audit a7564096-7058-4582-8873-f063c5c8c34d":
    - /url: /audit?event=a7564096-7058-4582-8873-f063c5c8c34d
  - link "Open current route a7564096-7058-4582-8873-f063c5c8c34d":
    - /url: /routes?route=SPF-02%7C2027-02-15%7CDRV-008%7CGA-3260-24
  - strong: "16500493-ac67-497f-af08-333f209fbd8a · Current membership: COL-B01-05"
  - text: Yaw Owusu · GA-2418-24 · 2027-02-15 COL-B01-03, COL-B01-05 Original accepted source; actor/time not recorded in this retained assignment.
  - link "Open current route 16500493-ac67-497f-af08-333f209fbd8a":
    - /url: /routes?route=SPF-01%7C2027-02-15%7CDRV-007%7CGA-2418-24
```

# Test source

```ts
  37  |   const list: string[] = [];
  38  |   faults.set(page, list);
  39  |   page.on("pageerror", (e) => list.push(e.message));
  40  |   page.on("console", (m) => {
  41  |     if (m.type() === "error") list.push(m.text());
  42  |   });
  43  |   page.on("request", (r) => {
  44  |     if (!/^(http:\/\/127\.0\.0\.1:5173\/|data:|blob:)/.test(r.url()))
  45  |       list.push("External " + r.url());
  46  |   });
  47  | });
  48  | test.afterEach(({ page }) => expect(faults.get(page)).toEqual([]));
  49  | async function state(page: Page): Promise<BusinessState> {
  50  |   const raw = await page.evaluate((k) => localStorage.getItem(k), key);
  51  |   return raw ? JSON.parse(raw).business : seedBusiness();
  52  | }
  53  | async function install(
  54  |   page: Page,
  55  |   s: BusinessState = seedBusiness(),
  56  |   version = 14,
  57  | ) {
  58  |   const raw =
  59  |     version === 14
  60  |       ? encodeDemo(s)
  61  |       : JSON.stringify({
  62  |           version,
  63  |           dataset: "dumpiit-synthetic-demo",
  64  |           business: legacySnapshot(s, 13),
  65  |         });
  66  |   expect(() => decodeDemo(raw)).not.toThrow();
  67  |   await page.addInitScript(
  68  |     ({ key, raw }) => {
  69  |       if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  70  |     },
  71  |     { key, raw },
  72  |   );
  73  |   return raw;
  74  | }
  75  | async function assign(page: Page, group = false) {
  76  |   await page.goto("/dispatch?booking=COL-B01-03");
  77  |   if (group)
  78  |     await page
  79  |       .getByRole("button", { name: "Select eligible group", exact: true })
  80  |       .click();
  81  |   await page
  82  |     .getByLabel("Company driver", { exact: true })
  83  |     .selectOption("DRV-007");
  84  |   await page
  85  |     .getByLabel("Company vehicle", { exact: true })
  86  |     .selectOption("GA-2418-24");
  87  |   await page
  88  |     .getByRole("button", { name: "Review assignment", exact: true })
  89  |     .click();
  90  |   await page
  91  |     .getByRole("button", { name: "Confirm assignment", exact: true })
  92  |     .click();
  93  |   await expect(page.getByRole("status")).toContainText("accepted");
  94  | }
  95  | async function finishKwesi(page: Page) {
  96  |   await page.goto("/routes?booking=COL-B01-04");
  97  |   for (const phase of ["Arrived", "Waste emptied", "Completed"])
  98  |     await page
  99  |       .getByRole("button", { name: "Record " + phase, exact: true })
  100 |       .click();
  101 |   await page.getByLabel("Agreed waste was emptied").check();
  102 |   await page
  103 |     .getByRole("button", { name: "Accept completed collection" })
  104 |     .click();
  105 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  106 | }
  107 | async function proposeReassign(
  108 |   page: Page,
  109 |   id = "COL-B01-03",
  110 |   vehicle = "GA-2418-24",
  111 |   driver = "DRV-008",
  112 | ) {
  113 |   await page.goto("/dispatch?booking=" + id);
  114 |   await page
  115 |     .getByRole("button", { name: "Reassign " + id, exact: true })
  116 |     .click();
  117 |   await page
  118 |     .getByLabel("Replacement Driver", { exact: true })
  119 |     .selectOption(driver);
  120 |   await page
  121 |     .getByLabel("Replacement vehicle", { exact: true })
  122 |     .selectOption(vehicle);
  123 |   await page
  124 |     .getByLabel("Reassignment reason", { exact: true })
  125 |     .fill(
  126 |       "Reviewed synthetic replacement; retain customer, progress and physical obligations.",
  127 |     );
  128 |   await page
  129 |     .getByRole("button", { name: "Review reassignment", exact: true })
  130 |     .click();
  131 | }
  132 | async function acceptReassign(page: Page) {
  133 |   await page
  134 |     .getByRole("button", { name: "Confirm reassignment", exact: true })
  135 |     .click();
  136 |   await expect(page.getByRole("dialog")).toHaveCount(0);
> 137 |   await expect(page.getByRole("status")).toContainText(
      |                                          ^ Error: expect(locator).toContainText(expected) failed
  138 |     "Internal reassignment accepted",
  139 |   );
  140 | }
  141 | async function openRoute(page: Page, id = "COL-B01-03") {
  142 |   const route = routeKey(assignmentForBooking(await state(page), id)!);
  143 |   await page.goto("/routes?route=" + encodeURIComponent(route));
  144 |   await expect(
  145 |     page.getByLabel("Route to inspect", { exact: true }),
  146 |   ).toHaveValue(route);
  147 |   return route;
  148 | }
  149 | function editor(page: Page) {
  150 |   return page
  151 |     .getByRole("heading", { name: "Manual route stop order", exact: true })
  152 |     .locator("..");
  153 | }
  154 | async function beginOrder(page: Page) {
  155 |   await editor(page)
  156 |     .getByRole("button", { name: "Edit stop order", exact: true })
  157 |     .click();
  158 | }
  159 | async function saveOrder(page: Page) {
  160 |   await page
  161 |     .getByLabel("Route order reason", { exact: true })
  162 |     .fill("Reviewed manual order within the accepted booked window.");
  163 |   await page
  164 |     .getByRole("button", { name: "Review stop order", exact: true })
  165 |     .click();
  166 |   await page.getByRole("button", { name: "Save order", exact: true }).click();
  167 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  168 |   await expect(editor(page)).toContainText("Route stop order saved.");
  169 | }
  170 | async function failNext(page: Page) {
  171 |   await page.locator(".account-button").click();
  172 |   await page.getByLabel("Fail next mock save").check();
  173 |   await page.getByRole("button", { name: "Close dialog" }).click();
  174 | }
  175 | async function preview(page: Page, name: string) {
  176 |   await page.locator("main").focus();
  177 |   await page.evaluate(() => window.scrollTo(0, 0));
  178 |   await capture(page, { path: path.join(out, name), fullPage: false }, true);
  179 | }
  180 | 
  181 | test("A — original MAJ-A01 reproduction now confirms retained-history reassignment across owning screens", async ({
  182 |   page,
  183 | }) => {
  184 |   await install(page);
  185 |   await finishKwesi(page);
  186 |   await assign(page);
  187 |   const before = await state(page),
  188 |     old = assignmentForBooking(before, "COL-B01-03")!;
  189 |   await proposeReassign(page);
  190 |   await capture(
  191 |     page,
  192 |     { path: path.join(out, "reassignment-review.png"), fullPage: false },
  193 |     true,
  194 |   );
  195 |   await acceptReassign(page);
  196 |   const s = await state(page),
  197 |     a = assignmentForBooking(s, "COL-B01-03")!;
  198 |   expect(a.driverId).toBe("DRV-008");
  199 |   expect(a.previousAssignmentId).toBe(old.id);
  200 |   expect(s.assignments.slice(0, before.assignments.length)).toEqual(
  201 |     before.assignments,
  202 |   );
  203 |   for (const k of preserved) expect(s[k], k).toEqual(before[k]);
  204 |   await page.goto("/bookings");
  205 |   await expect(
  206 |     page.getByRole("row").filter({ hasText: "COL-B01-03" }),
  207 |   ).toContainText("Kwame Adu");
  208 |   await page.goto("/bookings/COL-B01-03");
  209 |   await expect(page.locator(".detail-list").first()).toContainText("Kwame Adu");
  210 |   await page.getByRole("tab", { name: "History", exact: true }).click();
  211 |   await expect(page.locator("main")).toContainText(old.id);
  212 |   await expect(page.locator("main")).toContainText(a.id);
  213 |   await page.goto("/routes?booking=COL-B01-03");
  214 |   await expect(
  215 |     page.getByRole("row").filter({ hasText: "COL-B01-03" }),
  216 |   ).toContainText("Kwame Adu");
  217 |   await page.goto("/handover");
  218 |   await expect(
  219 |     page.locator(".record-row").filter({ hasText: "COL-B01-03" }).first(),
  220 |   ).toContainText("Kwame Adu");
  221 |   for (const driver of ["DRV-007", "DRV-008"]) {
  222 |     await page.goto("/drivers/" + driver);
  223 |     const work = page
  224 |       .getByRole("heading", {
  225 |         name: "Assigned collections and completed history",
  226 |         exact: true,
  227 |       })
  228 |       .locator("..");
  229 |     if (driver === "DRV-007")
  230 |       await expect(work).not.toContainText("COL-B01-03");
  231 |     else await expect(work).toContainText("COL-B01-03");
  232 |     await expect(
  233 |       page
  234 |         .getByRole("heading", { name: "Assignment history", exact: true })
  235 |         .locator(".."),
  236 |     ).toContainText(driver === "DRV-007" ? old.id : a.id);
  237 |   }
```