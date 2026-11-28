# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing-workflows.spec.ts >> failed reassignment save keeps its review; retry accepts the same action once
- Location: e2e\routing-workflows.spec.ts:539:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "Simulated save failed"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')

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
  - strong: 1 eligible unassigned collections
  - link "View assigned route":
    - /url: /routes
  - heading "Collections" [level=2]
  - checkbox "Abena Addo"
  - text: Abena Addo
  - paragraph: COL-B01-05 · 09:00–12:00 · Spintex / Baatsona
  - paragraph: 1 medium · Covered · Confirmed
  - link "Inspect booking":
    - /url: /bookings/COL-B01-05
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
    - option "Yaw Owusu · DRV-007 · Available"
    - option "Kwame Adu · DRV-008 · Busy"
  - text: Company vehicle
  - combobox "Company vehicle":
    - option "Select company vehicle" [selected]
    - option "GA-2418-24 · Open-bed truck · Conflict"
    - option "GA-3260-24 · Company vehicle · Unavailable for new work · Unavailable / restricted"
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
  - text: de89f3e5-16b8-4865-8927-5a61edcaafb1 · Kwame Adu · GA-2418-24 Adjoa Asare
  - link "Inspect assignment":
    - /url: /routes?assignment=de89f3e5-16b8-4865-8927-5a61edcaafb1
  - button "Reassign COL-B01-03"
  - heading "Assignment attempts" [level=2]
  - strong: Accepted
  - text: COL-B01-03 Internal assignment saved; collection is not completed.
  - heading "Assignment history" [level=2]
  - strong: "de89f3e5-16b8-4865-8927-5a61edcaafb1 · Current membership: COL-B01-03"
  - text: Kwame Adu · GA-2418-24 · 2027-02-15 COL-B01-03 Reassigned from fd2588cb-a95d-4664-93ac-581adf118edb · Accepted · 2027-02-15T10:40:04.000Z · staff@example.test · Reviewed synthetic replacement; retain customer, progress and physical obligations.
  - link "Audit de89f3e5-16b8-4865-8927-5a61edcaafb1":
    - /url: /audit?event=de89f3e5-16b8-4865-8927-5a61edcaafb1
  - link "Open current route de89f3e5-16b8-4865-8927-5a61edcaafb1":
    - /url: /routes?route=SPF-01%7C2027-02-15%7CDRV-008%7CGA-2418-24
  - strong: fd2588cb-a95d-4664-93ac-581adf118edb · Historical assignment
  - text: Yaw Owusu · GA-2418-24 · 2027-02-15 COL-B01-03 Original accepted source; actor/time not recorded in this retained assignment.
```

# Test source

```ts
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
  471 |   await expect(page.getByRole("alert")).toContainText("another tab");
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
> 551 |   await expect(page.getByRole("alert")).toContainText("Simulated save failed");
      |                                         ^ Error: expect(locator).toContainText(expected) failed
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
  572 |     .fill("Reviewed retry-safe sequence");
  573 |   await page
  574 |     .getByRole("button", { name: "Review stop order", exact: true })
  575 |     .click();
  576 |   await page.getByRole("button", { name: "Save order", exact: true }).click();
  577 |   await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
  578 |     "Simulated save failed",
  579 |   );
  580 |   expect(await state(page)).toEqual(before);
  581 |   await page.getByRole("button", { name: "Save order", exact: true }).click();
  582 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  583 |   expect((await state(page)).routeOrders).toHaveLength(1);
  584 |   expect((await state(page)).assignments).toEqual(before.assignments);
  585 | });
  586 | test("dispatch scope loss disables reassignment and route-order writes after direct load and refresh", async ({
  587 |   page,
  588 | }) => {
  589 |   await install(page);
  590 |   await assign(page, true);
  591 |   const route = await openRoute(page),
  592 |     before = await state(page);
  593 |   await page.locator(".account-button").click();
  594 |   await page.getByLabel("Mock permission profile").selectOption("read-only");
  595 |   await page.getByRole("button", { name: "Close dialog" }).click();
  596 |   await expect(
  597 |     page.getByRole("button", { name: "Edit stop order", exact: true }),
  598 |   ).toBeDisabled();
  599 |   await page.goto("/dispatch?booking=COL-B01-03");
  600 |   await expect(
  601 |     page.getByRole("button", { name: "Reassign COL-B01-03", exact: true }),
  602 |   ).toBeDisabled();
  603 |   await page.goto("/routes?route=" + encodeURIComponent(route));
  604 |   await page.reload();
  605 |   await expect(
  606 |     page.getByRole("button", { name: "Edit stop order", exact: true }),
  607 |   ).toBeDisabled();
  608 |   expect(await state(page)).toEqual(before);
  609 | });
  610 | test("schema13 accepted history migrates without hydration writes; reassignment saves14 and reset restores canonical fixtures", async ({
  611 |   page,
  612 | }) => {
  613 |   const old = routingAssigned(),
  614 |     raw = await install(page, old, 13);
  615 |   await page.goto("/dispatch?booking=COL-B01-03");
  616 |   expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  617 |   await proposeReassign(page, "COL-B01-03", "GA-3260-24");
  618 |   await acceptReassign(page);
  619 |   const s = await state(page);
  620 |   expect(s.assignments.slice(0, old.assignments.length)).toEqual(
  621 |     old.assignments,
  622 |   );
  623 |   expect(s.supportEvents).toEqual(old.supportEvents);
  624 |   expect(
  625 |     JSON.parse((await page.evaluate((k) => localStorage.getItem(k), key))!)
  626 |       .version,
  627 |   ).toBe(14);
  628 |   await page.reload();
  629 |   expect((await state(page)).assignments).toEqual(s.assignments);
  630 |   await page.locator(".account-button").click();
  631 |   await page
  632 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  633 |     .click();
  634 |   await page
  635 |     .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
  636 |     .click();
  637 |   expect(await state(page)).toEqual(seedBusiness());
  638 | });
  639 | test("corrupt route history is retained for explicit recovery instead of replacing accepted records", async ({
  640 |   page,
  641 | }) => {
  642 |   await install(page);
  643 |   await assign(page, true);
  644 |   await openRoute(page);
  645 |   await beginOrder(page);
  646 |   await page
  647 |     .getByRole("button", { name: "Move booking COL-B01-05 up", exact: true })
  648 |     .click();
  649 |   await saveOrder(page);
  650 |   const raw = await page.evaluate((k) => localStorage.getItem(k)!, key),
  651 |     bad = JSON.parse(raw);
```