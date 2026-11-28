# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing-workflows.spec.ts >> F — restore/cancel retain accepted order and a competing tab cannot overwrite the saved route
- Location: e2e\routing-workflows.spec.ts:426:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "another tab"
Error: strict mode violation: getByRole('alert') resolved to 3 elements:
    1) <div role="alert" class="error-banner">…</div> aka getByRole('alert').filter({ hasText: 'Demo storage needs' })
    2) <p role="alert" class="inline-note">Demo save unavailable. No business change accepte…</p> aka locator('#main').getByText('Demo save unavailable. No')
    3) <p role="alert" class="inline-note">Demo save unavailable. No business change accepte…</p> aka getByRole('dialog', { name: 'Review route stop order' }).getByRole('alert')

Call log:
  - Expect "toContainText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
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
      - alert [ref=f1e123]:
        - generic [ref=f1e124]:
          - strong [ref=f1e125]: Demo storage needs recovery
          - paragraph [ref=f1e126]: Demo data changed in another tab. Reload to load its current records; no action was applied.
          - paragraph [ref=f1e127]: Showing a read-only snapshot. No stored record has been replaced. Use Super Admin → Reset Demo Data only if you want to discard the saved demo.
        - button "Reload stored demo" [ref=f1e128] [cursor=pointer]
      - generic [ref=f1e129]:
        - generic [ref=f1e130]:
          - heading "Routes & monitoring" [level=1] [ref=f1e131]
          - paragraph [ref=f1e132]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
        - generic [ref=f1e133]: 15 Feb · Spintex / Baatsona
      - generic [ref=f1e134]:
        - generic [ref=f1e135]:
          - text: Route
          - combobox "Route to inspect" [ref=f1e136] [cursor=pointer]:
            - option "All routes"
            - option "SPF-01 · 2027-02-15 · Yaw Owusu · GA-2418-24" [selected]
            - option "SPF-02 · 2027-02-15 · Kwame Adu · GA-3260-24"
        - generic [ref=f1e137]:
          - text: Driver
          - combobox "Filter driver" [ref=f1e138] [cursor=pointer]:
            - option "All drivers" [selected]
            - option "Yaw Owusu"
            - option "Kwame Adu"
        - generic [ref=f1e139]:
          - text: Vehicle
          - combobox "Filter vehicle" [ref=f1e140] [cursor=pointer]:
            - option "All vehicles" [selected]
            - option "GA-2418-24"
            - option "GA-3260-24"
            - option "GA-DEMO-10"
            - option "GA-DEMO-11"
        - generic [ref=f1e141]:
          - text: Date
          - textbox "Filter date" [ref=f1e142]
        - generic [ref=f1e143]:
          - text: Area
          - combobox "Filter area" [ref=f1e144] [cursor=pointer]:
            - option "All areas" [selected]
            - option "Spintex / Baatsona"
        - button "Clear filters" [ref=f1e145] [cursor=pointer]
      - generic "Monitoring view" [ref=f1e146]:
        - button "Stops" [pressed] [ref=f1e147] [cursor=pointer]
        - button "Bin work" [ref=f1e148] [cursor=pointer]
        - button "Map" [ref=f1e149] [cursor=pointer]
      - generic [ref=f1e150]:
        - heading "Manual route stop order" [level=2] [ref=f1e151]
        - paragraph [ref=f1e152]: SPF-01 · 2027-02-15 · Yaw Owusu · GA-2418-24
        - paragraph [ref=f1e153]: Completed, in-progress and uncertain stops are locked. Only planned stops within the same booked window can move. Manual order does not confirm the route was physically followed.
        - list "Route stop sequence" [ref=f1e154]:
          - listitem [ref=f1e155]:
            - strong [ref=f1e156]: 1. COL-M5-01
            - text: · Kofi Owusu · 09:00–12:00
            - generic [ref=f1e157]: · Completed — locked
            - generic [ref=f1e158]:
              - button "Move booking COL-M5-01 up" [disabled] [ref=f1e159]: Move up
              - button "Move booking COL-M5-01 down" [disabled] [ref=f1e160]: Move down
          - listitem [ref=f1e161]:
            - strong [ref=f1e162]: 2. COL-M5-04
            - text: · Baatsona Clinic · Completed 08:10
            - generic [ref=f1e163]: · Completed — locked
            - generic [ref=f1e164]:
              - button "Move booking COL-M5-04 up" [disabled] [ref=f1e165]: Move up
              - button "Move booking COL-M5-04 down" [disabled] [ref=f1e166]: Move down
          - listitem [ref=f1e167]:
            - strong [ref=f1e168]: 3. COL-B01-05
            - text: · Abena Addo · 09:00–12:00
            - generic [ref=f1e169]: · Planned — may reorder
            - generic [ref=f1e170]:
              - button "Move booking COL-B01-05 up" [disabled] [ref=f1e171]: Move up
              - button "Move booking COL-B01-05 down" [ref=f1e172] [cursor=pointer]: Move down
          - listitem [ref=f1e173]:
            - strong [ref=f1e174]: 4. COL-B01-03
            - text: · Adjoa Asare · 09:00–12:00
            - generic [ref=f1e175]: · Planned — may reorder
            - generic [ref=f1e176]:
              - button "Move booking COL-B01-03 up" [ref=f1e177] [cursor=pointer]: Move up
              - button "Move booking COL-B01-03 down" [disabled] [ref=f1e178]: Move down
        - status [ref=f1e179]: COL-B01-05 moved to position 3. Unsaved.
        - generic [ref=f1e180]:
          - text: Route order reason
          - textbox "Route order reason" [ref=f1e181]: Stale competing route review
        - generic [ref=f1e182]:
          - button "Cancel changes" [ref=f1e183] [cursor=pointer]
          - button "Restore original unsaved sequence" [ref=f1e184] [cursor=pointer]
          - button "Review stop order" [ref=f1e185] [cursor=pointer]
        - alert [ref=f1e186]: Demo save unavailable. No business change accepted; the draft is retained. Check the storage recovery message.
      - table [ref=f1e188]:
        - rowgroup [ref=f1e189]:
          - row [ref=f1e190]:
            - columnheader "Customer / reference" [ref=f1e191]
            - columnheader "Driver / vehicle" [ref=f1e192]
            - columnheader "Date / window" [ref=f1e193]
            - columnheader "Collection" [ref=f1e194]
            - columnheader "Action" [ref=f1e195]
        - rowgroup [ref=f1e196]:
          - row [ref=f1e197]:
            - cell "Kofi Owusu COL-M5-01" [ref=f1e198]:
              - text: Kofi Owusu
              - generic [ref=f1e199]: COL-M5-01
            - cell [ref=f1e200]:
              - link "Yaw Owusu" [ref=f1e201] [cursor=pointer]:
                - /url: /drivers/DRV-007
              - link "GA-2418-24" [ref=f1e203] [cursor=pointer]:
                - /url: /vehicles/GA-2418-24
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e204]:
              - text: 15 Feb 2027
              - generic [ref=f1e205]: 09:00–12:00
            - cell "Completed Washing / return tracked separately" [ref=f1e206]:
              - text: Completed
              - generic [ref=f1e207]: Washing / return tracked separately
            - cell [ref=f1e208]:
              - button "Monitor Kofi Owusu" [ref=f1e209] [cursor=pointer]: Open
          - row [ref=f1e210]:
            - cell "Baatsona Clinic COL-M5-04" [ref=f1e211]:
              - text: Baatsona Clinic
              - generic [ref=f1e212]: COL-M5-04
            - cell [ref=f1e213]:
              - link "Yaw Owusu" [ref=f1e214] [cursor=pointer]:
                - /url: /drivers/DRV-007
              - link "GA-2418-24" [ref=f1e216] [cursor=pointer]:
                - /url: /vehicles/GA-2418-24
            - cell "15 Feb 2027 Completed 08:10" [ref=f1e217]:
              - text: 15 Feb 2027
              - generic [ref=f1e218]: Completed 08:10
            - cell "Completed" [ref=f1e219]
            - cell [ref=f1e220]:
              - button "Monitor Baatsona Clinic" [ref=f1e221] [cursor=pointer]: Open
          - row [ref=f1e222]:
            - cell "Adjoa Asare COL-B01-03" [ref=f1e223]:
              - text: Adjoa Asare
              - generic [ref=f1e224]: COL-B01-03
            - cell [ref=f1e225]:
              - link "Yaw Owusu" [ref=f1e226] [cursor=pointer]:
                - /url: /drivers/DRV-007
              - link "GA-2418-24" [ref=f1e228] [cursor=pointer]:
                - /url: /vehicles/GA-2418-24
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e229]:
              - text: 15 Feb 2027
              - generic [ref=f1e230]: 09:00–12:00
            - cell "Not started Washing / return tracked separately" [ref=f1e231]:
              - text: Not started
              - generic [ref=f1e232]: Washing / return tracked separately
            - cell [ref=f1e233]:
              - button "Monitor Adjoa Asare" [ref=f1e234] [cursor=pointer]: Open
          - row [ref=f1e235]:
            - cell "Abena Addo COL-B01-05" [ref=f1e236]:
              - text: Abena Addo
              - generic [ref=f1e237]: COL-B01-05
            - cell [ref=f1e238]:
              - link "Yaw Owusu" [ref=f1e239] [cursor=pointer]:
                - /url: /drivers/DRV-007
              - link "GA-2418-24" [ref=f1e241] [cursor=pointer]:
                - /url: /vehicles/GA-2418-24
            - cell "15 Feb 2027 09:00–12:00" [ref=f1e242]:
              - text: 15 Feb 2027
              - generic [ref=f1e243]: 09:00–12:00
            - cell "Not started" [ref=f1e244]
            - cell [ref=f1e245]:
              - button "Monitor Abena Addo" [ref=f1e246] [cursor=pointer]: Open
  - dialog "Review route stop order" [ref=f1e247]:
    - generic [ref=f1e248]:
      - heading "Review route stop order" [level=2] [ref=f1e249]
      - button "Close dialog" [ref=f1e250] [cursor=pointer]
    - list [ref=f1e253]:
      - listitem [ref=f1e254]: COL-M5-01
      - listitem [ref=f1e255]: COL-M5-04
      - listitem [ref=f1e256]: COL-B01-05
      - listitem [ref=f1e257]: COL-B01-03
    - paragraph [ref=f1e258]: "Reason: Stale competing route review"
    - alert [ref=f1e259]: Demo save unavailable. No business change accepted; the draft is retained. Check the storage recovery message.
    - generic [ref=f1e260]:
      - button "Back to stop order" [ref=f1e261] [cursor=pointer]
      - button "Save order" [active] [ref=f1e262] [cursor=pointer]
```

# Test source

```ts
  371 |           : "authorised company driver",
  372 |       );
  373 |       await expect(
  374 |         page.getByRole("button", { name: "Confirm reassignment", exact: true }),
  375 |       ).toHaveCount(0);
  376 |       expect((await state(page)).assignments).toEqual(before.assignments);
  377 |     },
  378 |   );
  379 | test("B/O8 — completed and uncertain work cannot be forced through reassignment", async ({
  380 |   page,
  381 | }) => {
  382 |   const s = routingAssigned();
  383 |   await install(page, {
  384 |     ...s,
  385 |     progress: s.progress.map((p) =>
  386 |       p.bookingId === "COL-B01-03"
  387 |         ? { ...p, phase: "Needs attention", state: "Needs attention" }
  388 |         : p,
  389 |     ),
  390 |   });
  391 |   await page.goto("/dispatch");
  392 |   for (const id of ["COL-M5-01", "COL-B01-03"])
  393 |     await expect(
  394 |       page.getByRole("button", { name: "Reassign " + id, exact: true }),
  395 |     ).toBeDisabled();
  396 |   const before = await state(page);
  397 |   await page.goto("/routes?booking=COL-B01-03");
  398 |   await expect(
  399 |     page.getByRole("button", { name: "Reassign COL-B01-03", exact: true }),
  400 |   ).toBeDisabled();
  401 |   await expect(page.locator("main")).toContainText(
  402 |     "investigation required (O8)",
  403 |   );
  404 |   expect(await state(page)).toEqual(before);
  405 | });
  406 | test("C — repeated confirmation and same replacement cannot add another accepted event", async ({
  407 |   page,
  408 | }) => {
  409 |   await install(page);
  410 |   await finishKwesi(page);
  411 |   await assign(page);
  412 |   await proposeReassign(page);
  413 |   await page
  414 |     .getByRole("button", { name: "Confirm reassignment", exact: true })
  415 |     .click({ clickCount: 2 });
  416 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  417 |   const accepted = await state(page);
  418 |   expect(
  419 |     accepted.assignments.filter((a) => a.previousAssignmentId),
  420 |   ).toHaveLength(1);
  421 |   await proposeReassign(page);
  422 |   await expect(page.getByRole("alert")).toContainText("Choose a replacement");
  423 |   expect((await state(page)).assignments).toEqual(accepted.assignments);
  424 |   expect((await state(page)).acceptedIds).toEqual(accepted.acceptedIds);
  425 | });
  426 | test("F — restore/cancel retain accepted order and a competing tab cannot overwrite the saved route", async ({
  427 |   page,
  428 |   context,
  429 | }) => {
  430 |   await install(page);
  431 |   await assign(page, true);
  432 |   const route = await openRoute(page),
  433 |     before = await state(page);
  434 |   await beginOrder(page);
  435 |   await page
  436 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  437 |     .click();
  438 |   await page
  439 |     .getByRole("button", { name: "Restore original unsaved sequence" })
  440 |     .click();
  441 |   await expect(editor(page).locator("[data-booking]").nth(2)).toHaveAttribute(
  442 |     "data-booking",
  443 |     "COL-B01-03",
  444 |   );
  445 |   await page
  446 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  447 |     .click();
  448 |   await page
  449 |     .getByRole("button", { name: "Cancel changes", exact: true })
  450 |     .click();
  451 |   expect(await state(page)).toEqual(before);
  452 |   await beginOrder(page);
  453 |   await page
  454 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  455 |     .click();
  456 |   const other = await context.newPage();
  457 |   await other.goto("/routes?route=" + encodeURIComponent(route));
  458 |   await beginOrder(other);
  459 |   await other
  460 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  461 |     .click();
  462 |   await saveOrder(other);
  463 |   const newer = await state(other);
  464 |   await page
  465 |     .getByLabel("Route order reason", { exact: true })
  466 |     .fill("Stale competing route review");
  467 |   await page
  468 |     .getByRole("button", { name: "Review stop order", exact: true })
  469 |     .click();
  470 |   await page.getByRole("button", { name: "Save order", exact: true }).click();
> 471 |   await expect(page.getByRole("alert")).toContainText("another tab");
      |                                         ^ Error: expect(locator).toContainText(expected) failed
  472 |   await page.reload();
  473 |   expect((await state(page)).routeOrders).toEqual(newer.routeOrders);
  474 |   await other.close();
  475 | });
  476 | test("G/H — transfer between canonical routes preserves unrelated order and supports later destination ordering", async ({
  477 |   page,
  478 | }) => {
  479 |   await install(page, routingStudy());
  480 |   await finishKwesi(page);
  481 |   await assign(page, true);
  482 |   const source = await openRoute(page);
  483 |   await beginOrder(page);
  484 |   await page
  485 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  486 |     .click();
  487 |   await saveOrder(page);
  488 |   const before = await state(page),
  489 |     previous = routeStopOrder(before, source);
  490 |   await proposeReassign(page, "COL-B01-03", "GA-3260-24");
  491 |   await acceptReassign(page);
  492 |   let s = await state(page);
  493 |   const dest = routeKey(assignmentForBooking(s, "COL-B01-03")!);
  494 |   expect(dest).not.toBe(source);
  495 |   expect(routeStopOrder(s, source)).toEqual(
  496 |     previous.filter((id) => id !== "COL-B01-03"),
  497 |   );
  498 |   expect(routeStopOrder(s, dest)).toEqual(["COL-B01-04", "COL-B01-03"]);
  499 |   await proposeReassign(page, "COL-B01-05", "GA-3260-24");
  500 |   await acceptReassign(page);
  501 |   await page.goto("/routes?route=" + encodeURIComponent(dest));
  502 |   await beginOrder(page);
  503 |   await page
  504 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  505 |     .click();
  506 |   await saveOrder(page);
  507 |   await page.reload();
  508 |   s = await state(page);
  509 |   expect(routeStopOrder(s, dest)).toEqual([
  510 |     "COL-B01-04",
  511 |     "COL-B01-05",
  512 |     "COL-B01-03",
  513 |   ]);
  514 |   expect(routeStopOrder(s, source)).toEqual(["COL-M5-01", "COL-M5-04"]);
  515 |   expect(s.routeOrders?.[0]).toEqual(before.routeOrders?.[0]);
  516 |   for (const k of preserved) expect(s[k], k).toEqual(before[k]);
  517 |   expect(new Set(currentAssignments(s).flatMap((a) => a.bookingIds)).size).toBe(
  518 |     currentAssignments(s).flatMap((a) => a.bookingIds).length,
  519 |   );
  520 |   await preview(page, "route-transfer-saved.png");
  521 |   fs.writeFileSync(
  522 |     path.join(out, "combined-route-journey.json"),
  523 |     JSON.stringify(
  524 |       {
  525 |         source,
  526 |         destination: dest,
  527 |         sourceOrder: routeStopOrder(s, source),
  528 |         destinationOrder: routeStopOrder(s, dest),
  529 |         assignments: s.assignments,
  530 |         orders: s.routeOrders,
  531 |         syntheticCompatibilityOnly: true,
  532 |         actualGAFuelEligibilityUnchanged: true,
  533 |       },
  534 |       null,
  535 |       2,
  536 |     ),
  537 |   );
  538 | });
  539 | test("failed reassignment save keeps its review; retry accepts the same action once", async ({
  540 |   page,
  541 | }) => {
  542 |   await install(page);
  543 |   await finishKwesi(page);
  544 |   await assign(page);
  545 |   const before = await state(page);
  546 |   await failNext(page);
  547 |   await proposeReassign(page);
  548 |   await page
  549 |     .getByRole("button", { name: "Confirm reassignment", exact: true })
  550 |     .click();
  551 |   await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  552 |   expect((await state(page)).assignments).toEqual(before.assignments);
  553 |   await acceptReassign(page);
  554 |   expect(
  555 |     (await state(page)).assignments.filter((a) => a.previousAssignmentId),
  556 |   ).toHaveLength(1);
  557 | });
  558 | test("failed order save retains draft; retry posts one order without changing assignments", async ({
  559 |   page,
  560 | }) => {
  561 |   await install(page);
  562 |   await assign(page, true);
  563 |   await openRoute(page);
  564 |   const before = await state(page);
  565 |   await beginOrder(page);
  566 |   await page
  567 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  568 |     .click();
  569 |   await failNext(page);
  570 |   await page
  571 |     .getByLabel("Route order reason", { exact: true })
```