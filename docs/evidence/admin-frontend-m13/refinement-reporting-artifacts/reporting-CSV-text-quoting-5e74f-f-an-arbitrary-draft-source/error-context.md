# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: reporting.spec.ts >> CSV text quoting and formula protection survive a real browser export of an arbitrary draft source
- Location: e2e\reporting.spec.ts:571:1

# Error details

```
Error: expect(received).not.toContain(expected) // indexOf

Expected substring: not "EXP-REPAIR-DEMO-01"
Received string:        "﻿\"report\",\"period_start\",\"period_end\",\"source_id\",\"cohort\",\"source_date\",\"date_basis\",\"source_period_start\",\"source_period_end\",\"category\",\"status\",\"amount_pesewas\",\"amount_state\",\"quantity\",\"quantity_unit\",\"customer_id\",\"employee_id\",\"driver_id\",\"vehicle_id\",\"supplier_id\",\"area_id\",\"route_id\",\"service\",\"source_link\",\"evidence\",\"detail\"
\"Operating costs\",\"2027-02-01\",\"2027-02-28\",\"EXP-REPAIR-DEMO-01\",\"B08 purchasing source\",\"2027-02-17\",\"Original expense source date; O7 recognition provisional\",\"\",\"\",\"Vehicle maintenance\",\"Accepted provisional\",45000,\"Provisional source cost\",,\"\",\"\",\"\",\"\",\"\",\"SUP-DEMO-02\",\"\",\"\",\"\",\"/expenses/EXP-REPAIR-DEMO-01\",\"repair-receipt-demo.pdf\",\"Original 45000; current 45000; paid 15000 pesewas. Invoice INV-REPAIR-DEMO-01; payment is not another cost.\"
\"Operating costs\",\"2027-02-01\",\"2027-02-28\",\"EXP-NET-DEMO-01\",\"B08 purchasing source\",\"2027-02-16\",\"Original expense source date; O7 recognition provisional\",\"\",\"\",\"Communication and software\",\"Accepted provisional\",18000,\"Provisional source cost\",,\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"/expenses/EXP-NET-DEMO-01\",\"internet-receipt-demo.pdf\",\"Original 20000; current 18000; paid 18000 pesewas. Invoice none; payment is not another cost.\"
\"Operating costs\",\"2027-02-01\",\"2027-02-28\",\"EXP-DISPOSAL-DEMO-01\",\"B08 purchasing source\",\"2027-02-17\",\"Original expense source date; O7 recognition provisional\",\"\",\"\",\"Waste disposal\",\"Disputed\",20000,\"Disputed\",,\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"/expenses/EXP-DISPOSAL-DEMO-01\",\"Disputed source; receipt not supplied\",\"Original 20000; current 20000; paid 0 pesewas. Invoice none; payment is not another cost.\"
\"Operating costs\",\"2027-02-01\",\"2027-02-28\",\"EXP-FLOAT-120\",\"B09 supported expenditure source\",\"2027-02-17\",\"Original expense source date; O7 recognition provisional\",\"\",\"\",\"Waste disposal\",\"Accepted provisional\",12000,\"Provisional source cost\",,\"\",\"\",\"EMP-007\",\"\",\"\",\"\",\"\",\"\",\"\",\"/expenses/EXP-FLOAT-120\",\"B09-SPEND-120\",\"Original 12000; current 12000; paid 0 pesewas. Invoice none; payment is not another cost.\"
\"Operating costs\",\"2027-02-01\",\"2027-02-28\",\"CSV-TEXT-DRAFT\",\"B08 purchasing source\",\"2027-02-19\",\"Original expense source date; O7 recognition provisional\",\"\",\"\",\"Communication and software\",\"Draft\",123,\"Draft, not incurred\",,\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"\",\"/expenses/CSV-TEXT-DRAFT\",\"'=SUM(1,2)
\"\"quoted\"\"\",\"Original 123; current 123; paid 0 pesewas. Invoice none; payment is not another cost.\"
"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - link "Skip to content" [ref=e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=e5]:
    - generic [ref=e6]: Dumpiit
    - navigation [ref=e7]:
      - link "Dashboard" [ref=e8] [cursor=pointer]:
        - /url: /
      - generic [ref=e12]:
        - paragraph [ref=e13]: Operations
        - link "Bookings" [ref=e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=e34]:
        - paragraph [ref=e35]: Services
        - link "Areas & calendar" [ref=e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=e48]:
        - paragraph [ref=e49]: People & resources
        - link "Customers" [ref=e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=e70]:
        - paragraph [ref=e71]: Finance
        - link "Payments & reports" [ref=e72] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=e76] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=e80] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=e84] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=e88]:
        - paragraph [ref=e89]: Inventory & fuel
        - link "Stock & assets" [ref=e90] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=e94] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=e98]:
        - paragraph [ref=e99]: Administration
        - generic "Support & settings — not implemented in this milestone" [ref=e100]:
          - button "Support & settings" [disabled] [ref=e101]:
            - generic [aria-hidden] [ref=e103]: —
    - generic [ref=e104]:
      - paragraph [ref=e105]: Other modules unavailable
      - button "Super Admin" [ref=e106] [cursor=pointer]
  - banner [ref=e108]:
    - search [ref=e109]:
      - generic [ref=e110]: Search bookings
      - textbox "Search bookings" [ref=e111]:
        - /placeholder: Search bookings…
      - generic [ref=e112]: Ctrl K
    - generic [ref=e113]: Mock workspace
    - button "Notifications" [ref=e114] [cursor=pointer]
    - button "Super Admin" [ref=e117] [cursor=pointer]
  - main [ref=e118]:
    - generic [ref=e119]:
      - generic [ref=e121]:
        - heading "Reports and analytics" [level=1] [ref=e122]
        - paragraph [ref=e123]: 28 Feb · Spintex / Baatsona · Updated 10:40
      - navigation "Financial reporting navigation" [ref=e124]:
        - link "Overview" [ref=e125] [cursor=pointer]:
          - /url: /financial-overview?kind=Operating+costs&status=Draft
        - link "Income" [ref=e126] [cursor=pointer]:
          - /url: /income-ledger?kind=Operating+costs&status=Draft
        - link "Adjustments" [ref=e127] [cursor=pointer]:
          - /url: /financial-adjustments?kind=Operating+costs&status=Draft
        - link "Profit & loss" [ref=e128] [cursor=pointer]:
          - /url: /profit-loss?kind=Operating+costs&status=Draft
        - link "Reports" [ref=e129] [cursor=pointer]:
          - /url: /reports?kind=Operating+costs&status=Draft
      - paragraph [ref=e130]: Synthetic sources · 2027-02-01 to 2027-02-28 · Recorded/provisional basis · O7 unresolved
      - paragraph [ref=e131]: "Active scope: status Draft"
      - generic [ref=e132]:
        - heading "Reporting period" [level=2] [ref=e133]
        - generic [ref=e134]:
          - generic [ref=e135]:
            - text: Reporting period preset
            - combobox "Reporting period preset" [ref=e136] [cursor=pointer]:
              - option "Custom" [selected]
              - option "Today"
              - option "This week"
              - option "This month"
              - option "This year"
              - option "Selected fixture day"
          - generic [ref=e137]:
            - text: Fixture day
            - textbox "Fixture day" [ref=e138]: 2027-02-19
          - generic [ref=e139]:
            - text: Report start date
            - textbox "Report start date" [ref=e140]: 2027-02-01
          - generic [ref=e141]:
            - text: Report end date
            - textbox "Report end date" [ref=e142]: 2027-02-28
        - generic [ref=e143]:
          - checkbox "Include undated source snapshots separately" [ref=e144]
          - text: Include undated source snapshots separately
        - paragraph [ref=e145]: Today/week/month/year use the current clock. Future 2027 fixtures retain their actual dates. Undated snapshots are not attributed to a transaction period.
      - generic [ref=e146]:
        - text: Report family
        - combobox "Report family" [ref=e147] [cursor=pointer]:
          - option "Customer receipts"
          - option "Refunds"
          - option "Settlements"
          - option "Operating costs" [selected]
          - option "Supplier payables"
          - option "Payroll"
          - option "Staff funds"
          - option "Money movements"
          - option "Purchases"
          - option "Stock movements"
          - option "Stock counts"
          - option "Assets and incidents"
          - option "Fuel"
          - option "Bin obligations"
          - option "Collections"
      - generic [ref=e148]:
        - heading "Operating costs filters" [level=2] [ref=e149]
        - generic [ref=e150]:
          - generic [ref=e151]:
            - text: Report source cohort
            - combobox "Report source cohort" [ref=e152] [cursor=pointer]:
              - option "All" [selected]
              - option "B08 purchasing source"
              - option "B09 supported expenditure source"
          - generic [ref=e153]:
            - text: Report status
            - combobox "Report status" [ref=e154] [cursor=pointer]:
              - option "All"
              - option "Accepted provisional"
              - option "Disputed"
              - option "Draft" [selected]
          - generic [ref=e155]:
            - text: Report employee
            - combobox "Report employee" [ref=e156] [cursor=pointer]:
              - option "All" [selected]
              - option "EMP-007"
          - generic [ref=e157]:
            - text: Report supplier
            - combobox "Report supplier" [ref=e158] [cursor=pointer]:
              - option "All" [selected]
              - option "SUP-DEMO-02"
          - button "Clear report filters" [ref=e159] [cursor=pointer]
      - generic [ref=e160]:
        - heading "Report coverage" [level=2] [ref=e161]
        - paragraph [ref=e162]: 1 permitted source records · 0 undated sources excluded. Reporting basis is recorded/provisional; current obligations and snapshots are labelled by their source date basis.
        - generic [ref=e163]:
          - button "Download filtered CSV" [active] [ref=e164] [cursor=pointer]
          - generic [ref=e165]: PDF and XLSX unavailable.
        - status [ref=e166]: CSV download generated for 5 filtered source records.
      - generic [ref=e167]:
        - heading "Known recorded amounts by source category" [level=2] [ref=e168]
        - paragraph [ref=e169]: GHS · same filtered rows as the table · no earned-revenue or profitability claim. Missing amounts are not plotted as zero.
        - generic [ref=e170]:
          - generic [ref=e171]: B08 purchasing source · Communication and software · Draft · GH₵1.23
          - img "B08 purchasing source / Communication and software / 123 pesewas" [ref=e172]
      - paragraph [ref=e174]: Scroll horizontally for more columns.
      - region "Report result table" [ref=e175]:
        - table [ref=e176]:
          - rowgroup [ref=e177]:
            - row [ref=e178]:
              - columnheader "Source / cohort" [ref=e179]
              - columnheader "Date / basis" [ref=e180]
              - columnheader "Category / status" [ref=e181]
              - columnheader "Recorded amount / unit" [ref=e182]
              - columnheader "Source evidence" [ref=e183]
          - rowgroup [ref=e184]:
            - row [ref=e185]:
              - cell [ref=e186]:
                - link "CSV-TEXT-DRAFT" [ref=e187] [cursor=pointer]:
                  - /url: /expenses/CSV-TEXT-DRAFT
                - paragraph [ref=e188]: B08 purchasing source
              - cell [ref=e189]:
                - text: 2027-02-19
                - paragraph [ref=e190]: Original expense source date; O7 recognition provisional
              - cell [ref=e191]:
                - text: Communication and software
                - paragraph [ref=e192]: Draft
              - cell [ref=e193]:
                - text: GH₵1.23
                - paragraph [ref=e194]: Draft, not incurred
              - cell [ref=e195]:
                - group [ref=e196]:
                  - generic "Source details" [ref=e197]
```

# Test source

```ts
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
  537 |     await expect(page.getByRole("alert")).toContainText(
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
> 610 |   expect(csv).not.toContain("EXP-REPAIR-DEMO-01");
      |                   ^ Error: expect(received).not.toContain(expected) // indexOf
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
  638 |         const region = page.getByRole("region", {
  639 |           name:
  640 |             id === "A60"
  641 |               ? "Settlement summary table"
  642 |               : id === "A61"
  643 |                 ? "Income source ledger"
  644 |                 : id === "A63"
  645 |                   ? "Provisional cost source table"
  646 |                   : "Report result table",
  647 |           exact: true,
  648 |         });
  649 |         await region.focus();
  650 |         await region.press("ArrowRight");
  651 |         await expect
  652 |           .poll(() => region.evaluate((e) => e.scrollLeft))
  653 |           .toBeGreaterThan(0);
  654 |         await region.evaluate((e) => {
  655 |           e.scrollLeft = e.scrollWidth;
  656 |         });
  657 |         const bounds = await region.evaluate((e) => ({
  658 |           r: e.getBoundingClientRect().right,
  659 |           c:
  660 |             e
  661 |               .querySelector("tr:last-child td:last-child")
  662 |               ?.getBoundingClientRect().right ?? 0,
  663 |         }));
  664 |         expect(bounds.c).toBeLessThanOrEqual(bounds.r + 1);
  665 |         await page.screenshot({
  666 |           path: path.join(output, id + "-390-scrolled.png"),
  667 |         });
  668 |       }
  669 |     }
  670 |   }
  671 | });
  672 | 
```