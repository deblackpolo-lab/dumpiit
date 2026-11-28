# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: acceptance.spec.ts >> AUDIT: Dashboard through completion and handover preserves one booking source across refresh
- Location: e2e\acceptance.spec.ts:166:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 1

@@ -91,11 +91,11 @@
        "address": "16 Community Road",
        "community": "Spintex",
        "instructions": "Use the side gate. Call on arrival.",
        "subarea": "Baatsona",
      },
-     "media": "No pickup media",
+     "media": "Deletion scheduled on collection completion (mock; no real deletion)",
      "planDefinitionId": "PLAN-PAYG-01",
      "pricingReference": "SAMPLE-PRICE-01",
      "receiptId": "PAY-B01-03",
      "scheduleValid": true,
      "serviceDefinitionIds": Array [
```

# Page snapshot

```yaml
- generic [ref=f3e3]:
  - link "Skip to content" [ref=f3e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=f3e5]:
    - generic [ref=f3e6]: Dumpiit
    - navigation [ref=f3e7]:
      - link "Dashboard" [ref=f3e8] [cursor=pointer]:
        - /url: /
      - generic [ref=f3e12]:
        - paragraph [ref=f3e13]: Operations
        - link "Bookings" [ref=f3e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=f3e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=f3e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=f3e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=f3e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=f3e34]:
        - paragraph [ref=f3e35]: Services
        - link "Areas & calendar" [ref=f3e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=f3e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=f3e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=f3e48]:
        - paragraph [ref=f3e49]: People & resources
        - link "Customers" [ref=f3e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=f3e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=f3e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=f3e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=f3e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=f3e70]:
        - paragraph [ref=f3e71]: Finance
        - link "Payments & reports" [ref=f3e72] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=f3e76] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=f3e80] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=f3e84] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=f3e88]:
        - paragraph [ref=f3e89]: Inventory & fuel
        - link "Stock & assets" [ref=f3e90] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=f3e94] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=f3e98]:
        - paragraph [ref=f3e99]: Administration
        - link "Support" [ref=f3e100] [cursor=pointer]:
          - /url: /support
        - link "Settings" [ref=f3e104] [cursor=pointer]:
          - /url: /settings
    - generic [ref=f3e108]:
      - paragraph [ref=f3e109]: Other modules unavailable
      - button "Super Admin" [ref=f3e110] [cursor=pointer]
  - banner [ref=f3e112]:
    - search [ref=f3e113]:
      - generic [ref=f3e114]: Search bookings
      - textbox "Search bookings" [ref=f3e115]:
        - /placeholder: Search bookings…
      - generic [ref=f3e116]: Ctrl K
    - generic [ref=f3e117]: Mock workspace
    - button "Notifications" [ref=f3e118] [cursor=pointer]
    - button "Super Admin" [ref=f3e121] [cursor=pointer]
  - main [ref=f3e122]:
    - generic [ref=f3e123]:
      - generic [ref=f3e124]:
        - heading "Daily close and handover" [level=1] [ref=f3e125]
        - paragraph [ref=f3e126]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
      - generic [ref=f3e127]: 15 Feb · Spintex / Baatsona
    - generic [ref=f3e128]:
      - heading "Stock and property follow-up" [level=2] [ref=f3e129]
      - paragraph [ref=f3e130]: 3 inventory exceptions · no automatic financial loss or operational completion
      - link "Disposable work gloves · 0 pairs available · threshold 10" [ref=f3e132] [cursor=pointer]:
        - /url: /stock/PPE-002
      - link "Cleaning cloths · 3 packs available · threshold 5" [ref=f3e134] [cursor=pointer]:
        - /url: /stock/CLN-003
      - link "INC-TOOL-DEMO-01 · Equipment TOOL-004 · investigation remains open" [ref=f3e136] [cursor=pointer]:
        - /url: /incidents?incident=INC-TOOL-DEMO-01
      - link "Open stock and assets" [ref=f3e137] [cursor=pointer]:
        - /url: /stock
    - generic [ref=f3e138]:
      - heading "Office fuel follow-up" [level=2] [ref=f3e139]
      - paragraph [ref=f3e140]: 0 fuel exceptions · physical stock and consumption remain separate
      - link "Open office fuel" [ref=f3e141] [cursor=pointer]:
        - /url: /fuel
    - generic [ref=f3e142]:
      - link "Attention" [ref=f3e143] [cursor=pointer]:
        - /url: /attention
      - strong [ref=f3e144]: 5 scheduled
      - generic [ref=f3e145]: 3 completed collections
      - generic [ref=f3e146]: 2 outstanding collections
      - generic [ref=f3e147]: 1 eligible unassigned
    - generic [ref=f3e148]:
      - generic [ref=f3e149]:
        - heading "Outstanding work" [level=2] [ref=f3e150]
        - generic [ref=f3e151]:
          - strong [ref=f3e152]: Kwesi Appiah · COL-B01-04
          - generic [ref=f3e153]: "Collection: In progress · Kwame Adu"
          - link "Open booking" [ref=f3e154] [cursor=pointer]:
            - /url: /bookings/COL-B01-04
        - generic [ref=f3e155]:
          - strong [ref=f3e156]: Abena Addo · COL-B01-05
          - generic [ref=f3e157]: "Collection: Not started · Unassigned"
          - link "Open booking" [ref=f3e158] [cursor=pointer]:
            - /url: /bookings/COL-B01-05
        - generic [ref=f3e159]:
          - strong [ref=f3e160]: Kofi Owusu · DMP-M02
          - generic [ref=f3e161]: Company depot · Washing · Original still owed · Unscheduled
          - link "Inspect return task WASH-KOFI" [ref=f3e162] [cursor=pointer]:
            - /url: /returns/WASH-KOFI
          - link "Inspect bin work" [ref=f3e163] [cursor=pointer]:
            - /url: /routes?view=bins
        - generic [ref=f3e164]:
          - strong [ref=f3e165]: Ama Mensah · DMP-M01
          - generic [ref=f3e166]: Ready at depot · return owed · Washed · Original still owed · 15 Feb · 09:00–12:00
          - generic [ref=f3e167]: TMP-M01 · Temporary retrieval owed · Included rubbish owed
          - link "Inspect return task RET-FEB-02" [ref=f3e168] [cursor=pointer]:
            - /url: /returns/RET-FEB-02
          - link "Inspect bin work" [ref=f3e169] [cursor=pointer]:
            - /url: /routes?view=bins
        - generic [ref=f3e170]:
          - strong [ref=f3e171]: Adjoa Asare · DMP-M04
          - generic [ref=f3e172]: With Yaw Owusu · customer handover owed · Bin taken · Original still owed · 19 Feb · 09:00–12:00
          - link "Inspect return task WASH-ADJOA" [ref=f3e173] [cursor=pointer]:
            - /url: /returns/WASH-ADJOA
          - link "Inspect bin work" [ref=f3e174] [cursor=pointer]:
            - /url: /routes?view=bins
        - generic [ref=f3e175]:
          - strong [ref=f3e176]: DEL-M5-01 · Bin delivery
          - generic [ref=f3e177]: DMP-L01 · Planned · 12:00–15:00
        - link "Review exceptions and follow-up owners" [ref=f3e178] [cursor=pointer]:
          - /url: /attention
      - generic [ref=f3e179]:
        - heading "Handover review" [level=2] [ref=f3e180]
        - generic [ref=f3e181]:
          - generic [ref=f3e182]:
            - term [ref=f3e183]: Originals still owed
            - definition [ref=f3e184]: "3"
          - generic [ref=f3e185]:
            - term [ref=f3e186]: Temporary retrievals
            - definition [ref=f3e187]: "1"
          - generic [ref=f3e188]:
            - term [ref=f3e189]: Pending driver actions
            - definition [ref=f3e190]: "0"
          - generic [ref=f3e191]:
            - term [ref=f3e192]: Open critical exceptions
            - definition [ref=f3e193]: "2"
        - generic [ref=f3e194]:
          - generic [ref=f3e195]: Handover note (required)
          - textbox "Handover note (required)" [ref=f3e196]
        - button "Review and record handover" [ref=f3e198] [cursor=pointer]
        - generic [ref=f3e199]:
          - strong [ref=f3e200]: Review recorded
          - paragraph [ref=f3e201]: "Consolidated audit: collection complete; all original and temporary obligations retained."
          - paragraph [ref=f3e202]: "Recorded snapshot: 2 unfinished collections, 3 originals owed, 1 temporary retrievals, 0 pending actions. Current work remains live above."
        - paragraph [ref=f3e203]: Reviewing the day leaves unfinished work open. This is a local mock operational review, not an accounting close.
```

# Test source

```ts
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
> 217 |   expect(s.bookings).toEqual(assigned.bookings);
      |                      ^ Error: expect(received).toEqual(expected) // deep equality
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
  240 |   // Explicit precondition study, separate from unchanged production seed and its imported Ready history.
  241 |   let s = seedBusiness();
  242 |   s = {
  243 |     ...s,
  244 |     bins: s.bins.map((b) =>
  245 |       b.id === "RET-FEB-02"
  246 |         ? {
  247 |             ...b,
  248 |             bookingId: "COL-SUB-AMA03",
  249 |             sourceId: "COL-SUB-AMA03",
  250 |             originalTaken: false,
  251 |             washing: "Requested",
  252 |             returnDate: "2027-02-22",
  253 |             due: "22 Feb · 09:00–12:00",
  254 |           }
  255 |         : b,
  256 |     ),
  257 |     returnPlans: s.returnPlans.map((p) =>
  258 |       p.obligationId === "RET-FEB-02"
  259 |         ? {
  260 |             ...p,
  261 |             date: "2027-02-22",
  262 |             reason:
  263 |               "ISOLATED AUDIT PRECONDITION: later return appointment, not a rewrite of accepted Ama history",
  264 |           }
  265 |         : p,
  266 |     ),
  267 |     binMovements: s.binMovements.map((e) =>
  268 |       e.binId === "DMP-M01"
  269 |         ? {
  270 |             ...e,
  271 |             note: "ISOLATED AUDIT PRECONDITION: original still with Ama before COL-SUB-AMA03; not evidence of historical stage dates",
  272 |             after: {
  273 |               ...e.after,
  274 |               place: "Customer",
  275 |               holderId: "CUS-AMA",
  276 |               stage: "With customer",
  277 |             },
  278 |           }
  279 |         : e,
  280 |     ),
  281 |   };
  282 |   s = syncBinObligations(s);
  283 |   expect(decodeDemo(encodeDemo(s))).toEqual(s);
  284 |   await seed(page, s);
  285 |   const financial = s.financeEvents;
  286 |   await page.goto("/customers/CUS-AMA");
  287 |   await expect(page.locator("main")).toContainText("Spintex");
  288 |   await page.goto("/subscriptions/SUB-FEB-AMA");
  289 |   await expect(page.getByRole("row")).toHaveCount(5);
  290 |   await page
  291 |     .getByRole("link", { name: "Open covered booking COL-SUB-AMA03" })
  292 |     .click();
  293 |   await expect(page.locator("main")).toContainText(
  294 |     "No new pay-as-you-go charge",
  295 |   );
  296 |   await assign(page, "COL-SUB-AMA03");
  297 |   await complete(page, "COL-SUB-AMA03", "DMP-M01");
  298 |   expect(binPosition(await state(page), "DMP-M01")?.stage).toBe("Taken");
  299 |   await page.goto("/washing/DMP-M01");
  300 |   for (const button of [
  301 |     "Record depot intake",
  302 |     "Record washing started",
  303 |     "Record washing completed",
  304 |     "Record inspection accepted",
  305 |   ])
  306 |     await physicalAction(page, button, "DMP-M01");
  307 |   await page.goto("/returns/RET-FEB-02");
  308 |   await physicalAction(page, "Prepare depot release", "DMP-M01");
  309 |   await physicalAction(page, "Confirm original handover", "DMP-M01");
  310 |   s = await state(page);
  311 |   expect(binPosition(s, "DMP-M01")?.holderId).toBe("CUS-AMA");
  312 |   expect(binPosition(s, "TMP-M01")?.place).toBe("Customer");
  313 |   expect(s.bins.find((b) => b.id === "RET-FEB-02")?.temporaryRetrieved).toBe(
  314 |     false,
  315 |   );
  316 |   for (const route of [
  317 |     "/customers/CUS-AMA?tab=Bins",
```