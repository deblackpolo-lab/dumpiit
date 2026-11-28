# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing-workflows.spec.ts >> G/H — transfer between canonical routes preserves unrelated order and supports later destination ordering
- Location: e2e\routing-workflows.spec.ts:507:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 5
+ Received  + 1

- Array [
-   "Kwesi Appiah",
-   "Abena Addo",
-   "Adjoa Asare",
- ]
+ Array []
```

# Page snapshot

```yaml
- generic [ref=f6e3]:
  - link "Skip to content" [ref=f6e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=f6e5]:
    - generic [ref=f6e6]: Dumpiit
    - navigation [ref=f6e7]:
      - link "Dashboard" [ref=f6e8] [cursor=pointer]:
        - /url: /
      - generic [ref=f6e12]:
        - paragraph [ref=f6e13]: Operations
        - link "Bookings" [ref=f6e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=f6e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=f6e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=f6e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=f6e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=f6e34]:
        - paragraph [ref=f6e35]: Services
        - link "Areas & calendar" [ref=f6e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=f6e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=f6e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=f6e48]:
        - paragraph [ref=f6e49]: People & resources
        - link "Customers" [ref=f6e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=f6e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=f6e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=f6e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=f6e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=f6e70]:
        - paragraph [ref=f6e71]: Finance
        - link "Payments & reports" [ref=f6e72] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=f6e76] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=f6e80] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=f6e84] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=f6e88]:
        - paragraph [ref=f6e89]: Inventory & fuel
        - link "Stock & assets" [ref=f6e90] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=f6e94] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=f6e98]:
        - paragraph [ref=f6e99]: Administration
        - link "Support" [ref=f6e100] [cursor=pointer]:
          - /url: /support
        - link "Settings" [ref=f6e104] [cursor=pointer]:
          - /url: /settings
    - generic [ref=f6e108]:
      - paragraph [ref=f6e109]: Other modules unavailable
      - button "Super Admin" [ref=f6e110] [cursor=pointer]
  - banner [ref=f6e112]:
    - search [ref=f6e113]:
      - generic [ref=f6e114]: Search bookings
      - textbox "Search bookings" [ref=f6e115]:
        - /placeholder: Search bookings…
      - generic [ref=f6e116]: Ctrl K
    - generic [ref=f6e117]: Mock workspace
    - button "Notifications" [ref=f6e118] [cursor=pointer]
    - button "Super Admin" [ref=f6e121] [cursor=pointer]
  - main [ref=f6e122]:
    - generic [ref=f6e123]:
      - generic [ref=f6e124]:
        - heading "Routes & monitoring" [level=1] [ref=f6e125]
        - paragraph [ref=f6e126]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
      - generic [ref=f6e127]: 15 Feb · Spintex / Baatsona
    - generic [ref=f6e128]:
      - generic [ref=f6e129]:
        - text: Route
        - combobox "Route to inspect" [ref=f6e130] [cursor=pointer]:
          - option "All routes"
          - option "SPF-01 · 2027-02-15 · Yaw Owusu · GA-2418-24"
          - option "SPF-02 · 2027-02-15 · Kwame Adu · GA-3260-24" [selected]
      - generic [ref=f6e131]:
        - text: Driver
        - combobox "Filter driver" [ref=f6e132] [cursor=pointer]:
          - option "All drivers" [selected]
          - option "Yaw Owusu"
          - option "Kwame Adu"
      - generic [ref=f6e133]:
        - text: Vehicle
        - combobox "Filter vehicle" [ref=f6e134] [cursor=pointer]:
          - option "All vehicles" [selected]
          - option "GA-2418-24"
          - option "GA-3260-24"
          - option "GA-DEMO-10"
          - option "GA-DEMO-11"
      - generic [ref=f6e135]:
        - text: Date
        - textbox "Filter date" [ref=f6e136]
      - generic [ref=f6e137]:
        - text: Area
        - combobox "Filter area" [ref=f6e138] [cursor=pointer]:
          - option "All areas" [selected]
          - option "Spintex / Baatsona"
      - button "Clear filters" [ref=f6e139] [cursor=pointer]
    - generic "Monitoring view" [ref=f6e140]:
      - button "Stops" [ref=f6e141] [cursor=pointer]
      - button "Bin work" [ref=f6e142] [cursor=pointer]
      - button "Map" [active] [pressed] [ref=f6e143] [cursor=pointer]
    - generic [ref=f6e144]:
      - heading "Manual route stop order" [level=2] [ref=f6e145]
      - paragraph [ref=f6e146]: SPF-02 · 2027-02-15 · Kwame Adu · GA-3260-24
      - paragraph [ref=f6e147]: Completed, in-progress and uncertain stops are locked. Only planned stops within the same booked window can move. Manual order does not confirm the route was physically followed.
      - list "Route stop sequence" [ref=f6e148]:
        - listitem [ref=f6e149]:
          - strong [ref=f6e150]: COL-B01-04
          - text: · Kwesi Appiah · 09:00–12:00
          - generic [ref=f6e151]: · Completed — locked
        - listitem [ref=f6e152]:
          - strong [ref=f6e153]: COL-B01-05
          - text: · Abena Addo · 09:00–12:00
          - generic [ref=f6e154]: · Planned — may reorder
        - listitem [ref=f6e155]:
          - strong [ref=f6e156]: COL-B01-03
          - text: · Adjoa Asare · 09:00–12:00
          - generic [ref=f6e157]: · Planned — may reorder
      - status
      - button "Edit stop order" [ref=f6e158] [cursor=pointer]
      - paragraph [ref=f6e159]:
        - text: Accepted 2027-02-15T10:40:07.000Z · staff@example.test · Reviewed manual order within the accepted booked window. · COL-B01-04 → COL-B01-05 → COL-B01-03 ·
        - link "Order audit 40169cdb-6772-41be-b328-e04ed6ad8a26" [ref=f6e160] [cursor=pointer]:
          - /url: /audit?event=40169cdb-6772-41be-b328-e04ed6ad8a26
    - generic [ref=f6e161]:
      - heading "Saved-location schematic" [level=2] [ref=f6e162]
      - paragraph [ref=f6e163]: Synthetic saved addresses in list order · No live GPS or automatic route optimisation.
      - list [ref=f6e164]:
        - listitem [ref=f6e165]:
          - text: Kwesi Appiah · 6 Community Road · Spintex / Baatsona
          - button "Open stop" [ref=f6e166] [cursor=pointer]
        - listitem [ref=f6e167]:
          - text: Abena Addo · 10 Baatsona Road · Spintex / Baatsona
          - button "Open stop" [ref=f6e168] [cursor=pointer]
        - listitem [ref=f6e169]:
          - text: Adjoa Asare · 16 Community Road · Spintex / Baatsona
          - button "Open stop" [ref=f6e170] [cursor=pointer]
```

# Test source

```ts
  456 | }) => {
  457 |   await install(page);
  458 |   await assign(page, true);
  459 |   const route = await openRoute(page),
  460 |     before = await state(page);
  461 |   await beginOrder(page);
  462 |   await page
  463 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  464 |     .click();
  465 |   await page
  466 |     .getByRole("button", { name: "Restore original unsaved sequence" })
  467 |     .click();
  468 |   await expect(editor(page).locator("[data-booking]").nth(2)).toHaveAttribute(
  469 |     "data-booking",
  470 |     "COL-B01-03",
  471 |   );
  472 |   await page
  473 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  474 |     .click();
  475 |   await page
  476 |     .getByRole("button", { name: "Cancel changes", exact: true })
  477 |     .click();
  478 |   expect(await state(page)).toEqual(before);
  479 |   await beginOrder(page);
  480 |   await page
  481 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  482 |     .click();
  483 |   const other = await context.newPage();
  484 |   await other.goto("/routes?route=" + encodeURIComponent(route));
  485 |   await beginOrder(other);
  486 |   await other
  487 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  488 |     .click();
  489 |   await saveOrder(other);
  490 |   const newer = await state(other);
  491 |   await page
  492 |     .getByLabel("Route order reason", { exact: true })
  493 |     .fill("Stale competing route review");
  494 |   await page
  495 |     .getByRole("button", { name: "Review stop order", exact: true })
  496 |     .click();
  497 |   await page.getByRole("button", { name: "Save order", exact: true }).click();
  498 |   await expect(
  499 |     page
  500 |       .getByRole("alert")
  501 |       .filter({ hasText: "Demo data changed in another tab" }),
  502 |   ).toBeVisible();
  503 |   await page.reload();
  504 |   expect((await state(page)).routeOrders).toEqual(newer.routeOrders);
  505 |   await other.close();
  506 | });
  507 | test("G/H — transfer between canonical routes preserves unrelated order and supports later destination ordering", async ({
  508 |   page,
  509 | }) => {
  510 |   await install(page, routingStudy());
  511 |   await finishKwesi(page);
  512 |   await assign(page, true);
  513 |   const source = await openRoute(page);
  514 |   await beginOrder(page);
  515 |   await page
  516 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  517 |     .click();
  518 |   await saveOrder(page);
  519 |   const before = await state(page),
  520 |     previous = routeStopOrder(before, source);
  521 |   await proposeReassign(page, "COL-B01-03", "GA-3260-24");
  522 |   await acceptReassign(page);
  523 |   let s = await state(page);
  524 |   const dest = routeKey(assignmentForBooking(s, "COL-B01-03")!);
  525 |   expect(dest).not.toBe(source);
  526 |   expect(routeStopOrder(s, source)).toEqual(
  527 |     previous.filter((id) => id !== "COL-B01-03"),
  528 |   );
  529 |   expect(routeStopOrder(s, dest)).toEqual(["COL-B01-04", "COL-B01-03"]);
  530 |   await proposeReassign(page, "COL-B01-05", "GA-3260-24");
  531 |   await acceptReassign(page);
  532 |   await page.goto("/routes?route=" + encodeURIComponent(dest));
  533 |   await beginOrder(page);
  534 |   await page
  535 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  536 |     .click();
  537 |   await saveOrder(page);
  538 |   await page.reload();
  539 |   s = await state(page);
  540 |   expect(routeStopOrder(s, dest)).toEqual([
  541 |     "COL-B01-04",
  542 |     "COL-B01-05",
  543 |     "COL-B01-03",
  544 |   ]);
  545 |   expect(
  546 |     await page
  547 |       .locator(".operations-table tbody tr td:first-child small")
  548 |       .allTextContents(),
  549 |   ).toEqual(["COL-B01-04", "COL-B01-05", "COL-B01-03"]);
  550 |   await page.getByRole("button", { name: "Map", exact: true }).click();
  551 |   const mapped = await page
  552 |     .getByRole("heading", { name: "Saved-location schematic", exact: true })
  553 |     .locator("..")
  554 |     .locator("li")
  555 |     .allTextContents();
> 556 |   expect(mapped.map((t) => t.split(" · ")[0])).toEqual([
      |                                                ^ Error: expect(received).toEqual(expected) // deep equality
  557 |     "Kwesi Appiah",
  558 |     "Abena Addo",
  559 |     "Adjoa Asare",
  560 |   ]);
  561 |   await page.getByRole("button", { name: "Stops", exact: true }).click();
  562 |   expect(routeStopOrder(s, source)).toEqual(["COL-M5-01", "COL-M5-04"]);
  563 |   expect(s.routeOrders?.[0]).toEqual(before.routeOrders?.[0]);
  564 |   for (const k of preserved) expect(s[k], k).toEqual(before[k]);
  565 |   expect(new Set(currentAssignments(s).flatMap((a) => a.bookingIds)).size).toBe(
  566 |     currentAssignments(s).flatMap((a) => a.bookingIds).length,
  567 |   );
  568 |   await preview(page, "route-transfer-saved.png");
  569 |   fs.writeFileSync(
  570 |     path.join(out, "combined-route-journey.json"),
  571 |     JSON.stringify(
  572 |       {
  573 |         source,
  574 |         destination: dest,
  575 |         sourceOrder: routeStopOrder(s, source),
  576 |         destinationOrder: routeStopOrder(s, dest),
  577 |         assignments: s.assignments,
  578 |         orders: s.routeOrders,
  579 |         syntheticCompatibilityOnly: true,
  580 |         actualGAFuelEligibilityUnchanged: true,
  581 |       },
  582 |       null,
  583 |       2,
  584 |     ),
  585 |   );
  586 | });
  587 | test("failed reassignment save keeps its review; retry accepts the same action once", async ({
  588 |   page,
  589 | }) => {
  590 |   await install(page);
  591 |   await finishKwesi(page);
  592 |   await assign(page);
  593 |   const before = await state(page);
  594 |   await failNext(page);
  595 |   await proposeReassign(page);
  596 |   await page
  597 |     .getByRole("button", { name: "Confirm reassignment", exact: true })
  598 |     .click();
  599 |   await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  600 |   expect((await state(page)).assignments).toEqual(before.assignments);
  601 |   await acceptReassign(page);
  602 |   expect(
  603 |     (await state(page)).assignments.filter((a) => a.previousAssignmentId),
  604 |   ).toHaveLength(1);
  605 | });
  606 | test("failed order save retains draft; retry posts one order without changing assignments", async ({
  607 |   page,
  608 | }) => {
  609 |   await install(page);
  610 |   await assign(page, true);
  611 |   await openRoute(page);
  612 |   const before = await state(page);
  613 |   await beginOrder(page);
  614 |   await page
  615 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  616 |     .click();
  617 |   await failNext(page);
  618 |   await page
  619 |     .getByLabel("Route order reason", { exact: true })
  620 |     .fill("Reviewed retry-safe sequence");
  621 |   await page
  622 |     .getByRole("button", { name: "Review stop order", exact: true })
  623 |     .click();
  624 |   await page.getByRole("button", { name: "Save order", exact: true }).click();
  625 |   await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
  626 |     "Simulated save failed",
  627 |   );
  628 |   expect(await state(page)).toEqual(before);
  629 |   await page.getByRole("button", { name: "Save order", exact: true }).click();
  630 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  631 |   expect((await state(page)).routeOrders).toHaveLength(1);
  632 |   expect((await state(page)).assignments).toEqual(before.assignments);
  633 | });
  634 | test("dispatch scope loss disables reassignment and route-order writes after direct load and refresh", async ({
  635 |   page,
  636 | }) => {
  637 |   await install(page);
  638 |   await assign(page, true);
  639 |   const route = await openRoute(page),
  640 |     before = await state(page);
  641 |   await page.locator(".account-button").click();
  642 |   await page.getByLabel("Mock permission profile").selectOption("read-only");
  643 |   await page.getByRole("button", { name: "Close dialog" }).click();
  644 |   await expect(
  645 |     page.getByRole("button", { name: "Edit stop order", exact: true }),
  646 |   ).toBeDisabled();
  647 |   await page.goto("/dispatch?booking=COL-B01-03");
  648 |   await expect(
  649 |     page.getByRole("button", { name: "Reassign COL-B01-03", exact: true }),
  650 |   ).toBeDisabled();
  651 |   await page.goto("/routes?route=" + encodeURIComponent(route));
  652 |   await page.reload();
  653 |   await expect(
  654 |     page.getByRole("button", { name: "Edit stop order", exact: true }),
  655 |   ).toBeDisabled();
  656 |   expect(await state(page)).toEqual(before);
```