# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: acceptance.spec.ts >> AUDIT: all emitted record/source navigation targets resolve, including finance and support handoffs
- Location: e2e\acceptance.spec.ts:132:1

# Error details

```
Error: ENOENT: no such file or directory, open 'C:\Users\Nana Kwadwo\Documents\DumpiiT\docs\evidence\admin-frontend-acceptance-v01\screens\A06.json'
```

# Test source

```ts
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
  87  |     await expect(page.locator("main h1").first()).toBeVisible();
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
> 139 |       fs.readFileSync(path.join(out, "screens", row.id + ".json"), "utf8"),
      |          ^ Error: ENOENT: no such file or directory, open 'C:\Users\Nana Kwadwo\Documents\DumpiiT\docs\evidence\admin-frontend-acceptance-v01\screens\A06.json'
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
  188 |     assigned.assignments.filter((a) => a.bookingIds.includes("COL-B01-03")),
  189 |   ).toHaveLength(1);
  190 |   await complete(page, "COL-B01-03", "DMP-M04");
  191 |   await page.goto("/");
  192 |   await expect(
  193 |     page.locator(".metric").filter({ hasText: "Completed" }),
  194 |   ).toContainText("3");
  195 |   await page.getByRole("link", { name: "Daily handover", exact: true }).click();
  196 |   await page
  197 |     .getByLabel("Handover note (required)")
  198 |     .fill(
  199 |       "Consolidated audit: collection complete; all original and temporary obligations retained.",
  200 |     );
  201 |   await page
  202 |     .getByRole("button", { name: "Review and record handover" })
  203 |     .click();
  204 |   await page.getByLabel(/I reviewed the listed unfinished work/).check();
  205 |   await page
  206 |     .getByRole("button", { name: "Record handover", exact: true })
  207 |     .click();
  208 |   await page.reload();
  209 |   const s = await state(page);
  210 |   expect(s.progress.find((p) => p.bookingId === "COL-B01-03")?.phase).toBe(
  211 |     "Completed",
  212 |   );
  213 |   expect(s.bins.find((b) => b.binId === "DMP-M04")?.originalReturned).toBe(
  214 |     false,
  215 |   );
  216 |   expect(s.financeEvents).toEqual(assigned.financeEvents);
  217 |   expect(s.bookings).toEqual(assigned.bookings);
  218 |   expect(s.assignments).toEqual(assigned.assignments);
  219 |   fs.writeFileSync(
  220 |     path.join(out, "operational-journey.json"),
  221 |     JSON.stringify(
  222 |       {
  223 |         booking: "COL-B01-03",
  224 |         assignment: s.assignments.filter((a) =>
  225 |           a.bookingIds.includes("COL-B01-03"),
  226 |         ),
  227 |         progress: s.progress.filter((p) => p.bookingId === "COL-B01-03"),
  228 |         bin: binPosition(s, "DMP-M04"),
  229 |         handover: s.handovers,
  230 |       },
  231 |       null,
  232 |       2,
  233 |     ),
  234 |   );
  235 | });
  236 | 
  237 | test("AUDIT: isolated Ama pre-collection study exercises every original stage and independent temporary outcomes", async ({
  238 |   page,
  239 | }) => {
```