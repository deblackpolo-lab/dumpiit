# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: reporting.spec.ts >> read-only reports hide payroll/fuel and cannot approve adjustments or export restricted evidence
- Location: e2e\reporting.spec.ts:514:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "cannot access this report family"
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
    - button "Support & settings" [disabled]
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
  - heading "Reports and analytics" [level=1]
  - paragraph: 28 Feb · Spintex / Baatsona · Updated 10:40
  - navigation "Financial reporting navigation":
    - link "Overview":
      - /url: /financial-overview?kind=Payroll
    - link "Income":
      - /url: /income-ledger?kind=Payroll
    - link "Adjustments":
      - /url: /financial-adjustments?kind=Payroll
    - link "Profit & loss":
      - /url: /profit-loss?kind=Payroll
    - link "Reports":
      - /url: /reports?kind=Payroll
  - paragraph: Synthetic sources · 2027-02-01 to 2027-02-28 · Recorded/provisional basis · O7 unresolved
  - heading "Reporting period" [level=2]
  - text: Reporting period preset
  - combobox "Reporting period preset":
    - option "Custom" [selected]
    - option "Today"
    - option "This week"
    - option "This month"
    - option "This year"
    - option "Selected fixture day"
  - text: Fixture day
  - textbox "Fixture day": 2027-02-19
  - text: Report start date
  - textbox "Report start date": 2027-02-01
  - text: Report end date
  - textbox "Report end date": 2027-02-28
  - checkbox "Include undated source snapshots separately"
  - text: Include undated source snapshots separately
  - paragraph: Today/week/month/year use the current clock. Future 2027 fixtures retain their actual dates. Undated snapshots are not attributed to a transaction period.
  - text: Report family
  - combobox "Report family":
    - option "Customer receipts"
    - option "Refunds"
    - option "Settlements"
    - option "Operating costs"
    - option "Supplier payables"
    - option "Payroll" [selected]
    - option "Staff funds"
    - option "Money movements"
    - option "Purchases"
    - option "Stock movements"
    - option "Stock counts"
    - option "Assets and incidents"
    - option "Fuel"
    - option "Bin obligations"
    - option "Collections"
  - heading "Payroll filters" [level=2]
  - text: Report source cohort
  - combobox "Report source cohort":
    - option "All" [selected]
    - option "B09 payroll source"
  - text: Report status
  - combobox "Report status":
    - option "All" [selected]
    - option "Approved"
    - option "confirm"
    - option "confirmed"
  - text: Report employee
  - combobox "Report employee":
    - option "All" [selected]
    - option "EMP-007"
    - option "EMP-DEMO-011"
  - button "Clear report filters"
  - heading "Report coverage" [level=2]
  - paragraph: 4 permitted source records · 1 undated sources excluded. Reporting basis is recorded/provisional; current obligations and snapshots are labelled by their source date basis.
  - button "Download filtered CSV"
  - text: PDF and XLSX unavailable.
  - heading "Known recorded amounts by source category" [level=2]
  - paragraph: GHS · same filtered rows as the table · no earned-revenue or profitability claim. Missing amounts are not plotted as zero.
  - text: B09 payroll source · Salary obligation · Approved · GH₵2,850.00
  - img "B09 payroll source / Salary obligation / 285000 pesewas"
  - text: B09 payroll source · Salary payment · confirm · GH₵500.00
  - img "B09 payroll source / Salary payment / 50000 pesewas"
  - text: B09 payroll source · Salary payment · confirmed · GH₵1,200.00
  - img "B09 payroll source / Salary payment / 120000 pesewas"
  - paragraph: Scroll horizontally for more columns.
  - region "Report result table":
    - table:
      - rowgroup:
        - row "Source / cohort Date / basis Category / status Recorded amount / unit Source evidence":
          - columnheader "Source / cohort"
          - columnheader "Date / basis"
          - columnheader "Category / status"
          - columnheader "Recorded amount / unit"
          - columnheader "Source evidence"
      - rowgroup:
        - row "SAL-YAW-FEB B09 payroll source Date not loaded 2027-02-01 to 2027-02-28 Full overlapping salary period; not prorated daily expense Salary obligation Approved GH₵1,650.00 Recorded terms; O7 recognition provisional":
          - cell "SAL-YAW-FEB B09 payroll source":
            - link "SAL-YAW-FEB":
              - /url: /salary-periods/SAL-FEB-DEMO-01
            - paragraph: B09 payroll source
          - cell "Date not loaded 2027-02-01 to 2027-02-28 Full overlapping salary period; not prorated daily expense":
            - text: Date not loaded
            - paragraph: 2027-02-01 to 2027-02-28
            - paragraph: Full overlapping salary period; not prorated daily expense
          - cell "Salary obligation Approved":
            - text: Salary obligation
            - paragraph: Approved
          - cell "GH₵1,650.00 Recorded terms; O7 recognition provisional":
            - text: GH₵1,650.00
            - paragraph: Recorded terms; O7 recognition provisional
          - cell:
            - group: Source details
        - row "SAL-ABENA-FEB B09 payroll source Date not loaded 2027-02-01 to 2027-02-28 Full overlapping salary period; not prorated daily expense Salary obligation Approved GH₵1,200.00 Recorded terms; O7 recognition provisional":
          - cell "SAL-ABENA-FEB B09 payroll source":
            - link "SAL-ABENA-FEB":
              - /url: /salary-periods/SAL-FEB-DEMO-01
            - paragraph: B09 payroll source
          - cell "Date not loaded 2027-02-01 to 2027-02-28 Full overlapping salary period; not prorated daily expense":
            - text: Date not loaded
            - paragraph: 2027-02-01 to 2027-02-28
            - paragraph: Full overlapping salary period; not prorated daily expense
          - cell "Salary obligation Approved":
            - text: Salary obligation
            - paragraph: Approved
          - cell "GH₵1,200.00 Recorded terms; O7 recognition provisional":
            - text: GH₵1,200.00
            - paragraph: Recorded terms; O7 recognition provisional
          - cell:
            - group: Source details
        - row "SALPAY-YAW-500 B09 payroll source 2027-02-19 Existing synthetic payment-source date Salary payment confirm GH₵500.00 Confirmed settlement of obligation":
          - cell "SALPAY-YAW-500 B09 payroll source":
            - link "SALPAY-YAW-500":
              - /url: /salary-periods/SAL-FEB-DEMO-01
            - paragraph: B09 payroll source
          - cell "2027-02-19 Existing synthetic payment-source date":
            - text: 2027-02-19
            - paragraph: Existing synthetic payment-source date
          - cell "Salary payment confirm":
            - text: Salary payment
            - paragraph: confirm
          - cell "GH₵500.00 Confirmed settlement of obligation":
            - text: GH₵500.00
            - paragraph: Confirmed settlement of obligation
          - cell:
            - group: Source details
        - row "SALPAY-ABENA-1200 B09 payroll source 2027-02-17 Existing synthetic payment-source date Salary payment confirmed GH₵1,200.00 Confirmed settlement of obligation":
          - cell "SALPAY-ABENA-1200 B09 payroll source":
            - link "SALPAY-ABENA-1200":
              - /url: /salary-periods/SAL-FEB-DEMO-01
            - paragraph: B09 payroll source
          - cell "2027-02-17 Existing synthetic payment-source date":
            - text: 2027-02-17
            - paragraph: Existing synthetic payment-source date
          - cell "Salary payment confirmed":
            - text: Salary payment
            - paragraph: confirmed
          - cell "GH₵1,200.00 Confirmed settlement of obligation":
            - text: GH₵1,200.00
            - paragraph: Confirmed settlement of obligation
          - cell:
            - group: Source details
```

# Test source

```ts
  437 |   await expect(rows).toHaveCount(2);
  438 |   expect(
  439 |     reportRows(await state(page), "Money movements", reportActor)
  440 |       .filter((r) => r.sourceId === "TRF-MOMO-BANK-500")
  441 |       .reduce((n, r) => n + r.amountPesewas!, 0),
  442 |   ).toBe(0);
  443 |   await shot(page, "A64-internal-transfer-paired-net-zero.png");
  444 |   await page
  445 |     .getByLabel("Report family", { exact: true })
  446 |     .selectOption("Customer receipts");
  447 |   await expect(
  448 |     page.getByRole("region", { name: "Report result table", exact: true }),
  449 |   ).not.toContainText("TRF-MOMO-BANK-500");
  450 | });
  451 | test("K: schema10 migration does not write on hydration; accepted mapping saves11, refresh and confirmed reset are coherent", async ({
  452 |   page,
  453 | }) => {
  454 |   const old = legacySnapshot(reportingFixture(), 10),
  455 |     raw = JSON.stringify({
  456 |       version: 10,
  457 |       dataset: "dumpiit-synthetic-demo",
  458 |       business: old,
  459 |     });
  460 |   await page.addInitScript(
  461 |     ({ key, raw }) => {
  462 |       if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  463 |     },
  464 |     { key, raw },
  465 |   );
  466 |   await page.goto("/financial-overview");
  467 |   expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  468 |   await propose(page);
  469 |   await accept(page);
  470 |   await approval(page);
  471 |   await accept(page);
  472 |   const saved = await state(page);
  473 |   expect(
  474 |     await page.evaluate(
  475 |       (k) => JSON.parse(localStorage.getItem(k)!).version,
  476 |       key,
  477 |     ),
  478 |   ).toBe(11);
  479 |   for (const k of [
  480 |     "financialEvents",
  481 |     "purchasingEvents",
  482 |     "treasuryEvents",
  483 |     "inventoryEvents",
  484 |     "fuelEvents",
  485 |     "vehicles",
  486 |     "bookings",
  487 |     "entitlementEvents",
  488 |   ] as const)
  489 |     expect(saved[k]).toEqual(old[k]);
  490 |   await page.reload();
  491 |   expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("approve");
  492 |   await page.locator(".account-button").click();
  493 |   await page
  494 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  495 |     .click();
  496 |   await page
  497 |     .getByRole("button", { name: "Keep local work", exact: true })
  498 |     .click();
  499 |   expect(await state(page)).toEqual(saved);
  500 |   await page.locator(".account-button").click();
  501 |   await page
  502 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  503 |     .click();
  504 |   await page
  505 |     .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
  506 |     .click();
  507 |   expect(await state(page)).toEqual(seedBusiness());
  508 |   await page.goto("/financial-overview");
  509 |   expect(
  510 |     salaryReportMetrics(await state(page), reportActor, defaultReportFilters())
  511 |       ?.paidCurrent,
  512 |   ).toBe(120000);
  513 | });
  514 | test("read-only reports hide payroll/fuel and cannot approve adjustments or export restricted evidence", async ({
  515 |   page,
  516 | }) => {
  517 |   await load(page);
  518 |   await propose(page);
  519 |   await accept(page);
  520 |   await page.locator(".account-button").click();
  521 |   await page.getByLabel("Mock permission profile").selectOption("read-only");
  522 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  523 |   await approval(page);
  524 |   await page
  525 |     .getByLabel("I reviewed this reporting adjustment and its source")
  526 |     .check();
  527 |   await expect(
  528 |     page.getByRole("button", { name: "Accept reporting action", exact: true }),
  529 |   ).toBeDisabled();
  530 |   await shot(page, "A62-read-only-approval-denied.png");
  531 |   await page
  532 |     .getByRole("button", { name: "Back to adjustment", exact: true })
  533 |     .click();
  534 |   await page.getByRole("link", { name: "Reports", exact: true }).click();
  535 |   for (const kind of ["Payroll", "Fuel"]) {
  536 |     await page.getByLabel("Report family", { exact: true }).selectOption(kind);
> 537 |     await expect(page.getByRole("alert")).toContainText(
      |                                           ^ Error: expect(locator).toContainText(expected) failed
  538 |       "cannot access this report family",
  539 |     );
  540 |     await expect(
  541 |       page.getByRole("button", { name: "Download filtered CSV", exact: true }),
  542 |     ).toHaveCount(0);
  543 |   }
  544 |   await shot(page, "A64-restricted-fuel-report.png");
  545 | });
  546 | test("failed approval save keeps pending proposal and retries the same reviewed mapping once", async ({
  547 |   page,
  548 | }) => {
  549 |   await load(page);
  550 |   await propose(page);
  551 |   await accept(page);
  552 |   await page.locator(".account-button").click();
  553 |   await page.getByLabel("Fail next mock save").check();
  554 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  555 |   await approval(page);
  556 |   await page
  557 |     .getByLabel("I reviewed this reporting adjustment and its source")
  558 |     .check();
  559 |   await page
  560 |     .getByRole("button", { name: "Accept reporting action", exact: true })
  561 |     .click();
  562 |   await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  563 |   expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("pending");
  564 |   await shot(page, "A62-failed-approval-no-partial-effect.png");
  565 |   await page
  566 |     .getByRole("button", { name: "Accept reporting action", exact: true })
  567 |     .click();
  568 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  569 |   expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("approve");
  570 | });
  571 | test("CSV text quoting and formula protection survive a real browser export of an arbitrary draft source", async ({
  572 |   page,
  573 | }) => {
  574 |   let s = reportingFixture();
  575 |   s = fixtureAction(s, {
  576 |     type: "purchasing",
  577 |     reviewed: true,
  578 |     change: {
  579 |       kind: "expense-create",
  580 |       record: {
  581 |         id: "CSV-TEXT-DRAFT",
  582 |         description: "Untrusted text export study",
  583 |         category: "Communication and software",
  584 |         amountPesewas: 123,
  585 |         sourceDate: "2027-02-19",
  586 |         recordedDate: "2027-02-19",
  587 |         supplierId: null,
  588 |         invoiceId: null,
  589 |         evidenceRef: '=SUM(1,2)\n"quoted"',
  590 |         vehicleId: null,
  591 |         employeeId: null,
  592 |         status: "Draft",
  593 |       },
  594 |       note: "Safe CSV source text, no incurred expense or payment",
  595 |     },
  596 |   });
  597 |   await load(page, s);
  598 |   await page.goto("/reports?kind=Operating+costs");
  599 |   await page.getByLabel("Report status", { exact: true }).selectOption("Draft");
  600 |   const wait = page.waitForEvent("download");
  601 |   await page
  602 |     .getByRole("button", { name: "Download filtered CSV", exact: true })
  603 |     .click();
  604 |   const download = await wait,
  605 |     target = path.join(output, "A64-safe-draft-text.csv");
  606 |   await download.saveAs(target);
  607 |   const csv = await fs.readFile(target, "utf8");
  608 |   expect(csv).toContain('"\u0027=SUM(1,2)\n""quoted"""');
  609 |   expect(csv).toContain("Draft, not incurred");
  610 |   expect(csv).not.toContain("EXP-REPAIR-DEMO-01");
  611 | });
  612 | test("all five primaries and compact source columns remain usable at1024 and390 without page overflow", async ({
  613 |   page,
  614 | }) => {
  615 |   await load(page);
  616 |   await propose(page);
  617 |   await accept(page);
  618 |   for (const width of [1024, 390]) {
  619 |     await page.setViewportSize({ width, height: 900 });
  620 |     for (const [route, id, title] of [
  621 |       ["/financial-overview", "A60", "Financial overview"],
  622 |       ["/income-ledger", "A61", "Income and earned-revenue ledger"],
  623 |       ["/financial-adjustments", "A62", "Financial adjustments"],
  624 |       ["/profit-loss", "A63", "Provisional profit and loss"],
  625 |       ["/reports?kind=Money+movements", "A64", "Reports and analytics"],
  626 |     ]) {
  627 |       await page.goto(route);
  628 |       await expect(
  629 |         page.getByRole("heading", { name: title, exact: true }),
  630 |       ).toBeVisible();
  631 |       expect(
  632 |         await page.evaluate(
  633 |           () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  634 |         ),
  635 |       ).toBe(true);
  636 |       await shot(page, id + "-" + width + ".png");
  637 |       if (width === 390 && id !== "A62") {
```