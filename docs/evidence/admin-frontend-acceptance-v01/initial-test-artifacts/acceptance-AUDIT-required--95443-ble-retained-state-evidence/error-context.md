# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: acceptance.spec.ts >> AUDIT: required reassignment and stop ordering gaps have reproducible retained-state evidence
- Location: e2e\acceptance.spec.ts:380:1

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.click: Test timeout of 120000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Assign work', exact: true })

```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - link "Skip to content" [ref=f1e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=f1e5]:
    - generic [ref=f1e6]: Dumpiit
    - navigation [ref=f1e7]:
      - link "Dashboard" [ref=f1e8] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e12]:
        - paragraph [ref=f1e13]: Operations
        - link "Bookings" [ref=f1e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=f1e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=f1e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=f1e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=f1e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=f1e34]:
        - paragraph [ref=f1e35]: Services
        - link "Areas & calendar" [ref=f1e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=f1e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=f1e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=f1e48]:
        - paragraph [ref=f1e49]: People & resources
        - link "Customers" [ref=f1e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=f1e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=f1e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=f1e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=f1e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=f1e70]:
        - paragraph [ref=f1e71]: Finance
        - link "Payments & reports" [ref=f1e72] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=f1e76] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=f1e80] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=f1e84] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=f1e88]:
        - paragraph [ref=f1e89]: Inventory & fuel
        - link "Stock & assets" [ref=f1e90] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=f1e94] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=f1e98]:
        - paragraph [ref=f1e99]: Administration
        - link "Support" [ref=f1e100] [cursor=pointer]:
          - /url: /support
        - link "Settings" [ref=f1e104] [cursor=pointer]:
          - /url: /settings
    - generic [ref=f1e108]:
      - paragraph [ref=f1e109]: Other modules unavailable
      - button "Super Admin" [ref=f1e110] [cursor=pointer]
  - banner [ref=f1e112]:
    - search [ref=f1e113]:
      - generic [ref=f1e114]: Search bookings
      - textbox "Search bookings" [ref=f1e115]:
        - /placeholder: Search bookings…
      - generic [ref=f1e116]: Ctrl K
    - generic [ref=f1e117]: Mock workspace
    - button "Notifications" [ref=f1e118] [cursor=pointer]
    - button "Super Admin" [ref=f1e121] [cursor=pointer]
  - main [ref=f1e122]:
    - generic [ref=f1e123]:
      - generic [ref=f1e124]:
        - button "Back to bookings" [ref=f1e125] [cursor=pointer]
        - heading "Booking details" [level=1] [ref=f1e128]
        - paragraph [ref=f1e129]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
      - generic [ref=f1e130]: 15 Feb · Spintex / Baatsona
    - generic [ref=f1e131]:
      - link "Customer account" [ref=f1e132] [cursor=pointer]:
        - /url: /customers/CUS-B01-3
      - heading "COL-B01-03 · Adjoa Asare" [level=2] [ref=f1e133]
      - generic [ref=f1e134]:
        - generic [ref=f1e135]: Confirmed
        - link "Inspect dispatch" [ref=f1e136] [cursor=pointer]:
          - /url: /dispatch?booking=COL-B01-03
    - generic [ref=f1e137]:
      - link "Area details" [ref=f1e138] [cursor=pointer]:
        - /url: /areas/SUB-BA01
      - link "Service calendar" [ref=f1e139] [cursor=pointer]:
        - /url: /calendar?area=SUB-BA01&date=2027-02-15
    - tablist "Booking information" [ref=f1e140]:
      - tab "Service" [selected] [ref=f1e141] [cursor=pointer]
      - tab "Payment" [ref=f1e142] [cursor=pointer]
      - tab "History" [ref=f1e143] [cursor=pointer]
    - tabpanel "Service" [ref=f1e144]:
      - generic [ref=f1e145]:
        - generic [ref=f1e146]:
          - generic [ref=f1e147]:
            - heading "Service and fulfilment" [level=2] [ref=f1e148]
            - generic [ref=f1e149]:
              - generic [ref=f1e150]:
                - term [ref=f1e151]: Collection
                - definition [ref=f1e152]: Not started
              - generic [ref=f1e153]:
                - term [ref=f1e154]: Date / window
                - definition [ref=f1e155]: 15 Feb 2027 · 09:00–12:00
              - generic [ref=f1e156]:
                - term [ref=f1e157]: Internal assignment
                - definition [ref=f1e158]:
                  - text: Yaw Owusu ·
                  - link "GA-2418-24" [ref=f1e159] [cursor=pointer]:
                    - /url: /vehicles/GA-2418-24
              - generic [ref=f1e160]:
                - term [ref=f1e161]: Waste configuration
                - definition [ref=f1e162]: 1 medium · General waste
              - generic [ref=f1e163]:
                - term [ref=f1e164]: Service arrangement
                - definition [ref=f1e165]: Pay as you go
              - generic [ref=f1e166]:
                - term [ref=f1e167]: Physical bin custody
                - definition [ref=f1e168]: With Adjoa Asare
                - definition [ref=f1e169]:
                  - link "Open linked washing job" [ref=f1e170] [cursor=pointer]:
                    - /url: /washing/DMP-M04
                  - link "Open return obligation" [ref=f1e171] [cursor=pointer]:
                    - /url: /returns/WASH-ADJOA
              - generic [ref=f1e172]:
                - term [ref=f1e173]: DMP-M04
                - definition [ref=f1e174]: Washing requested · Not taken
              - generic [ref=f1e175]:
                - term [ref=f1e176]: Temporary replacement
                - definition [ref=f1e177]: Not selected
              - generic [ref=f1e178]:
                - term [ref=f1e179]: Original return
                - definition [ref=f1e180]: 19 Feb · 09:00–12:00
              - generic [ref=f1e181]:
                - term [ref=f1e182]: Pickup media
                - definition [ref=f1e183]: No pickup media
          - generic [ref=f1e184]:
            - heading "Changes" [level=2] [ref=f1e185]
            - generic [ref=f1e186]:
              - button "Review change · Unavailable" [disabled] [ref=f1e187]
              - button "Review cancellation · Unavailable" [disabled] [ref=f1e188]
        - generic [ref=f1e189]:
          - generic [ref=f1e190]:
            - heading "Customer and location" [level=2] [ref=f1e191]
            - heading "Adjoa Asare" [level=3] [ref=f1e192]
            - paragraph [ref=f1e193]: 16 Community Road
            - paragraph [ref=f1e194]: Spintex / Baatsona
            - paragraph [ref=f1e195]: Use the side gate. Call on arrival.
            - button "View saved location" [ref=f1e196] [cursor=pointer]
          - generic [ref=f1e197]:
            - heading "Accepted price" [level=2] [ref=f1e198]
            - generic [ref=f1e199]:
              - generic [ref=f1e200]:
                - term [ref=f1e201]: Collection
                - definition [ref=f1e202]: GH₵20.00
              - generic [ref=f1e203]:
                - term [ref=f1e204]: Special date
                - definition [ref=f1e205]: GH₵15.00
              - generic [ref=f1e206]:
                - term [ref=f1e207]: Washing
                - definition [ref=f1e208]: GH₵7.00
              - generic [ref=f1e209]:
                - term [ref=f1e210]: Total paid
                - definition [ref=f1e211]: GH₵42.00
            - paragraph [ref=f1e212]: SAMPLE-PRICE-01 · PAY-B01-03
          - generic [ref=f1e213]:
            - heading "Historical configuration" [level=2] [ref=f1e214]
            - paragraph [ref=f1e215]: "Pricing reference: SAMPLE-PRICE-01"
            - link "Inspect preserved pricing reference" [ref=f1e216] [cursor=pointer]:
              - /url: /pricing/SAMPLE-PRICE-01
            - paragraph [ref=f1e217]:
              - link "Inspect original service definition" [ref=f1e218] [cursor=pointer]:
                - /url: /plans/PLAN-PAYG-01
            - paragraph [ref=f1e219]: The recorded amount, service and dates are accepted snapshots. New drafts do not recalculate them.
```

# Test source

```ts
  288 |     ),
  289 |   };
  290 |   s = syncBinObligations({
  291 |     ...s,
  292 |     compatibility: [
  293 |       ...s.compatibility,
  294 |       {
  295 |         bookingId: "COL-SUB-AMA03",
  296 |         vehicleId: "GA-2418-24",
  297 |         configuration: s.bookings.find((b) => b.id === "COL-SUB-AMA03")!
  298 |           .configuration,
  299 |       },
  300 |     ],
  301 |   });
  302 |   expect(decodeDemo(encodeDemo(s))).toEqual(s);
  303 |   await seed(page, s);
  304 |   const financial = s.financeEvents;
  305 |   await page.goto("/customers/CUS-AMA");
  306 |   await expect(page.locator("main")).toContainText("Spintex");
  307 |   await page.goto("/subscriptions/SUB-FEB-AMA");
  308 |   await expect(page.getByRole("row")).toHaveCount(5);
  309 |   await page
  310 |     .getByRole("link", { name: "Open covered booking COL-SUB-AMA03" })
  311 |     .click();
  312 |   await expect(page.locator("main")).toContainText(
  313 |     "No new pay-as-you-go charge",
  314 |   );
  315 |   await assign(page, "COL-SUB-AMA03");
  316 |   await complete(page, "COL-SUB-AMA03", "DMP-M01");
  317 |   expect(binPosition(await state(page), "DMP-M01")?.stage).toBe("Taken");
  318 |   await page.goto("/washing/DMP-M01");
  319 |   for (const button of [
  320 |     "Record depot intake",
  321 |     "Record washing started",
  322 |     "Record washing completed",
  323 |     "Record inspection accepted",
  324 |   ])
  325 |     await physicalAction(page, button, "DMP-M01");
  326 |   await page.goto("/returns/RET-FEB-02");
  327 |   await physicalAction(page, "Prepare depot release", "DMP-M01");
  328 |   await physicalAction(page, "Confirm original handover", "DMP-M01");
  329 |   s = await state(page);
  330 |   expect(binPosition(s, "DMP-M01")?.holderId).toBe("CUS-AMA");
  331 |   expect(binPosition(s, "TMP-M01")?.place).toBe("Customer");
  332 |   expect(s.bins.find((b) => b.id === "RET-FEB-02")?.temporaryRetrieved).toBe(
  333 |     false,
  334 |   );
  335 |   for (const route of [
  336 |     "/customers/CUS-AMA?tab=Bins",
  337 |     "/bins/DMP-M01",
  338 |     "/returns/RET-FEB-02",
  339 |     "/routes?view=bins",
  340 |     "/handover",
  341 |   ]) {
  342 |     await page.goto(route);
  343 |     await expect(page.locator("main")).toContainText("With Ama Mensah");
  344 |     await expect(page.locator("main")).toContainText("TMP-M01");
  345 |     await page.reload();
  346 |   }
  347 |   await page.goto("/returns/RET-FEB-02");
  348 |   await physicalAction(page, "Confirm temporary retrieval", "TMP-M01", true);
  349 |   s = await state(page);
  350 |   expect(binPosition(s, "TMP-M01")?.place).toBe("Driver");
  351 |   expect(binPosition(s, "TMP-M01")?.rubbishHandled).toBe(true);
  352 |   expect(s.financeEvents).toEqual(financial);
  353 |   await page.reload();
  354 |   expect((await state(page)).binMovements).toEqual(s.binMovements);
  355 |   fs.writeFileSync(
  356 |     path.join(out, "ama-isolated-lifecycle.json"),
  357 |     JSON.stringify(
  358 |       {
  359 |         precondition:
  360 |           "Isolated earlier lifecycle study; original seed/history preserved; return 22 February follows collection19 February",
  361 |         movements: s.binMovements.filter((e) =>
  362 |           ["DMP-M01", "TMP-M01"].includes(e.binId),
  363 |         ),
  364 |         obligation: s.bins.find((b) => b.id === "RET-FEB-02"),
  365 |         entitlements: s.entitlements.filter((e) => e.periodId === "PP-FEB-AMA"),
  366 |         events: s.entitlementEvents.filter(
  367 |           (e) => e.bookingId === "COL-SUB-AMA03",
  368 |         ),
  369 |         noNewMoneyEffect: true,
  370 |       },
  371 |       null,
  372 |       2,
  373 |     ),
  374 |   );
  375 | });
  376 | 
  377 | test("AUDIT: historical Back/Forward and session recovery do not reopen a stale destination", async ({
  378 |   page,
  379 | }) => {
  380 |   await seed(page);
  381 |   await page.goto("/support");
  382 |   await page.getByRole("link", { name: "Dashboard", exact: true }).click();
  383 |   await page.getByRole("link", { name: "Bookings", exact: true }).click();
  384 |   await page.goBack();
  385 |   await expect(page.locator("main h1")).toHaveText("Dashboard");
  386 |   await page.locator(".account-button").click();
  387 |   await page.getByRole("button", { name: "Expire sample session" }).click();
> 388 |   await page.getByRole("button", { name: "Resume sample session" }).click();
      |                                                                      ^ Error: locator.click: Test timeout of 120000ms exceeded.
  389 |   await page.getByRole("button", { name: "Continue", exact: true }).click();
  390 |   await page.getByLabel("Email code").fill("246810");
  391 |   await page.getByRole("button", { name: "Verify and sign in" }).click();
  392 |   await expect(page).toHaveURL("http://127.0.0.1:5173/");
  393 |   await page.getByRole("link", { name: "Bookings", exact: true }).click();
  394 |   await page.goBack();
  395 |   await page.goForward();
  396 |   await expect(page.locator("main h1")).toHaveText("Bookings");
  397 | });
  398 | 
  399 | test("AUDIT: required reassignment and stop ordering gaps have reproducible retained-state evidence", async ({
  400 |   page,
  401 | }) => {
  402 |   await seed(page);
  403 |   await assign(page, "COL-B01-03");
  404 |   const before = await state(page);
  405 |   await page.goto("/bookings/COL-B01-03");
  406 |   const details = await page.locator("main").innerText();
  407 |   await page.getByRole("link", { name: "Assign work", exact: true }).click();
  408 |   expect(
  409 |     await page
  410 |       .getByRole("checkbox", { name: "Adjoa Asare", exact: true })
  411 |       .count(),
  412 |   ).toBe(0);
  413 |   await page.goto("/routes?booking=COL-B01-03");
  414 |   const routes = await page.locator("main").innerText();
  415 |   expect(
  416 |     await page
  417 |       .getByRole("button", { name: /reassign|move (up|down)|reorder/i })
  418 |       .count(),
  419 |   ).toBe(0);
  420 |   expect((await state(page)).assignments).toEqual(before.assignments);
  421 |   await capture(
  422 |     page,
  423 |     { path: path.join(out, "MAJ-01-route-controls.png"), fullPage: true },
  424 |     true,
  425 |   );
  426 |   fs.writeFileSync(
  427 |     path.join(out, "workflow-gaps-baseline.json"),
  428 |     JSON.stringify(
  429 |       {
  430 |         screens: ["A04", "A05"],
  431 |         booking: "COL-B01-03",
  432 |         detail: details,
  433 |         routes,
  434 |         assignment: before.assignments.filter((a) =>
  435 |           a.bookingIds.includes("COL-B01-03"),
  436 |         ),
  437 |         reassignmentAvailable: false,
  438 |         stopOrderControlsAvailable: false,
  439 |         acceptedStatePreserved: true,
  440 |       },
  441 |       null,
  442 |       2,
  443 |     ),
  444 |   );
  445 | });
  446 | 
  447 | for (const width of [1440, 1366, 1024])
  448 |   test(`AUDIT: representative functional tables and keyboard at ${width}px`, async ({
  449 |     page,
  450 |   }) => {
  451 |     await page.setViewportSize({ width, height: 900 });
  452 |     await seed(page);
  453 |     for (const [id, route] of [
  454 |       ["A02", "/bookings"],
  455 |       ["A33", "/returns/RET-FEB-02"],
  456 |       ["A49", "/money-accounts"],
  457 |     ]) {
  458 |       await page.goto(route);
  459 |       await expect(page.locator("main h1")).toBeVisible();
  460 |       expect(
  461 |         await page.evaluate(
  462 |           () => document.documentElement.scrollWidth <= innerWidth + 1,
  463 |         ),
  464 |       ).toBe(true);
  465 |       const scroller = page.locator(".table-scroll").first();
  466 |       if (await scroller.count()) {
  467 |         await scroller.focus();
  468 |         await page.keyboard.press("End");
  469 |         await scroller.evaluate((el) => (el.scrollLeft = el.scrollWidth));
  470 |         expect(await scroller.evaluate((el) => el.scrollLeft >= 0)).toBe(true);
  471 |       }
  472 |       await page.evaluate(() => window.scrollTo(0, 0));
  473 |       await capture(
  474 |         page,
  475 |         { path: path.join(out, `${id}-${width}.png`), fullPage: true },
  476 |         true,
  477 |       );
  478 |     }
  479 |   });
  480 | 
  481 | for (const version of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
  482 |   test(`AUDIT: supported schema${version} preserves raw hydration, saves13 and reloads canonical sources`, async ({
  483 |     page,
  484 |   }) => {
  485 |     const raw = await seed(page, seedBusiness(), version);
  486 |     const migrated = decodeDemo(raw);
  487 |     await page.goto("/areas/SUB-BA01");
  488 |     await expect(page.locator("main h1")).toBeVisible();
```