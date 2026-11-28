# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fuel.spec.ts >> existing accepted A45 physical source associates once without recreating a receipt
- Location: e2e\fuel.spec.ts:562:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Associate accepted A45 receipt GR-A45-60', exact: true })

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
    - alert [ref=e119]:
      - generic [ref=e120]:
        - strong [ref=e121]: Demo storage needs recovery
        - paragraph [ref=e122]: Unexpected legacy reporting records; originals retained. Stored data has not been replaced. Reload after fixing storage, or explicitly Reset Demo Data.
        - paragraph [ref=e123]: Showing a read-only snapshot. No stored record has been replaced. Use Super Admin → Reset Demo Data only if you want to discard the saved demo.
      - button "Reload stored demo" [ref=e124] [cursor=pointer]
    - generic [ref=e125]:
      - generic [ref=e127]:
        - heading "Fuel purchases and receipts" [level=1] [ref=e128]
        - paragraph [ref=e129]: 19 Feb · Spintex / Baatsona · Updated 10:40
      - navigation "Office fuel navigation" [ref=e130]:
        - link "Balances" [ref=e131] [cursor=pointer]:
          - /url: /fuel
        - link "Purchases & receipts" [ref=e132] [cursor=pointer]:
          - /url: /fuel-purchases
        - link "Vehicle issues" [ref=e133] [cursor=pointer]:
          - /url: /fuel-issues
        - link "Count & variances" [ref=e134] [cursor=pointer]:
          - /url: /fuel-counts
      - generic [ref=e135]:
        - heading "B11 review study" [level=2] [ref=e136]
        - paragraph [ref=e137]: Office opening measurements and real vehicle compatibility are unconfigured. Load the separate test study to exercise 60 L received − 12 L issued − 8 L issued = 40 L. These are synthetic records.
        - button "Load B11 fuel study" [ref=e138] [cursor=pointer]
      - generic [ref=e139]:
        - text: Find fuel purchase or supplier
        - textbox "Find fuel purchase or supplier" [ref=e140]
      - button "Record measured receipt" [ref=e141] [cursor=pointer]
      - paragraph [ref=e142]: Scroll horizontally for more columns.
      - region "Fuel purchase table" [ref=e143]:
        - table [ref=e144]:
          - rowgroup [ref=e145]:
            - row [ref=e146]:
              - columnheader "Purchase / supplier" [ref=e147]
              - columnheader "Original order / measured receipt" [ref=e148]
              - columnheader "Invoice / confirmed payment / payable" [ref=e149]
              - columnheader "Receipt / financial source" [ref=e150]
          - rowgroup [ref=e151]:
            - row [ref=e152]:
              - cell [ref=e153]:
                - link "PO-FUEL-DEMO-01" [ref=e154] [cursor=pointer]:
                  - /url: /purchases/PO-FUEL-DEMO-01
                - paragraph [ref=e155]:
                  - link "Office Fuel Supply" [ref=e156] [cursor=pointer]:
                    - /url: /suppliers/SUP-DEMO-04
                - paragraph [ref=e157]: Draft
              - cell [ref=e158]:
                - generic [ref=e159]:
                  - strong [ref=e160]: 40 litres ordered
                  - paragraph [ref=e161]: 0 L delivered / 0 L rejected
                  - paragraph [ref=e162]: 0 L accepted / 40 L undelivered
                  - paragraph [ref=e163]: GH₵15.00 per ordered unit · sample
              - cell [ref=e164]:
                - text: No verified invoice or finance access
                - paragraph [ref=e165]: Payment does not prove physical receipt.
              - cell [ref=e166]:
                - link "Open cashbook source" [ref=e167] [cursor=pointer]:
                  - /url: /money-accounts?q=PO-FUEL-DEMO-01
      - generic [ref=e168]:
        - heading "Fuel receipt requests" [level=2] [ref=e169]
        - generic [ref=e170]:
          - generic [ref=e171]:
            - text: Find fuel request or vehicle
            - textbox "Find fuel request or vehicle" [ref=e172]
          - generic [ref=e173]:
            - text: Fuel request date filter
            - textbox "Fuel request date filter" [ref=e174]
          - generic [ref=e175]:
            - text: Fuel request status filter
            - combobox "Fuel request status filter" [ref=e176] [cursor=pointer]:
              - option "All statuses" [selected]
              - option "Pending"
              - option "Confirmed"
              - option "Failed"
              - option "Uncertain"
              - option "Rejected"
              - option "Pending retry"
        - paragraph [ref=e177]: Scroll horizontally for more columns.
        - region "Fuel request table" [ref=e178]:
          - table [ref=e179]:
            - rowgroup [ref=e180]:
              - row [ref=e181]:
                - columnheader "Reference / date" [ref=e182]
                - columnheader "Fuel / measured quantity" [ref=e183]
                - columnheader "Storage / vehicle / employee" [ref=e184]
                - columnheader "Status / outcome" [ref=e185]
            - rowgroup
        - paragraph [ref=e186]: No matching fuel request.
        - generic [ref=e187]:
          - text: Fuel outcome evidence
          - textbox "Fuel outcome evidence" [ref=e188]
        - generic [ref=e189]:
          - text: Fuel outcome reason
          - textbox "Fuel outcome reason" [ref=e190]
      - generic [ref=e191]:
        - heading "Accepted fuel movements" [level=2] [ref=e192]
        - generic [ref=e193]:
          - text: Find accepted fuel movement
          - textbox "Find accepted fuel movement" [ref=e194]
        - paragraph [ref=e195]: Scroll horizontally for more columns.
        - region "Accepted fuel movement table" [ref=e196]:
          - table [ref=e197]:
            - rowgroup [ref=e198]:
              - row [ref=e199]:
                - columnheader "Source / movement" [ref=e200]
                - columnheader "Fuel / litres" [ref=e201]
                - columnheader "From / to" [ref=e202]
                - columnheader "Vehicle / employee" [ref=e203]
                - columnheader "Actor / time" [ref=e204]
            - rowgroup
        - paragraph [ref=e205]: No matching accepted fuel movement.
```

# Test source

```ts
  540 |   await expect(
  541 |     page.getByRole("button", { name: "Accept fuel action", exact: true }),
  542 |   ).toBeDisabled();
  543 |   expect(await state(page)).toEqual(s);
  544 | });
  545 | test("fractional partial delivery30.125/rejected0.125 accepts30 without changing supplier money", async ({
  546 |   page,
  547 | }) => {
  548 |   await study(page);
  549 |   const cash = companyMoney(await state(page));
  550 |   await proposeReceipt(page, "PARTIAL-30", "30.125", "0.125");
  551 |   await accept(page);
  552 |   await outcome(page, "PARTIAL-30");
  553 |   await accept(page);
  554 |   const s = await state(page);
  555 |   expect(fuelBalance(s, "FC-DEMO-01").recordedML).toBe(30000);
  556 |   expect(
  557 |     projectPurchasing(s).receipts.find((r) => r.id === "PARTIAL-30")?.lines[0],
  558 |   ).toMatchObject({ delivered: 30.125, rejected: 0.125 });
  559 |   expect(companyMoney(s)).toEqual(cash);
  560 |   await shot(page, "A57-partial30-125-rejected0-125.png");
  561 | });
  562 | test("existing accepted A45 physical source associates once without recreating a receipt", async ({
  563 |   page,
  564 | }) => {
  565 |   let s = seedBusiness();
  566 |   const actor: Actor = {
  567 |     id: "staff@example.test",
  568 |     active: true,
  569 |     permissions: [
  570 |       "read",
  571 |       "fuel-read",
  572 |       "fuel-write",
  573 |       "purchasing-write",
  574 |       "finance-read",
  575 |     ],
  576 |   };
  577 |   s = reduceBusiness(
  578 |     s,
  579 |     {
  580 |       type: "fuel",
  581 |       id: "B11-OPEN",
  582 |       expectedRevision: s.revision,
  583 |       time: "2027-02-19T08:00:00Z",
  584 |       reviewed: true,
  585 |       change: { kind: "study-start", note: "Isolated B11 initial source" },
  586 |     },
  587 |     actor,
  588 |   ).state;
  589 |   s = reduceBusiness(
  590 |     s,
  591 |     {
  592 |       type: "purchasing",
  593 |       id: "A45-RECEIPT",
  594 |       expectedRevision: s.revision,
  595 |       time: "2027-02-19T09:00:00Z",
  596 |       reviewed: true,
  597 |       change: {
  598 |         kind: "goods-receive",
  599 |         record: {
  600 |           id: "GR-A45-60",
  601 |           orderId: FUEL_STUDY_ORDER,
  602 |           supplierId: "SUP-DEMO-04",
  603 |           evidenceRef: "A45-MEASURED-60",
  604 |           inspection: "Measured Diesel accepted",
  605 |           lines: [
  606 |             {
  607 |               lineId: "FUEL-B11-60",
  608 |               unit: "litres",
  609 |               delivered: 60,
  610 |               rejected: 0,
  611 |             },
  612 |           ],
  613 |         },
  614 |         note: "Existing A45 accepted physical source",
  615 |       },
  616 |     },
  617 |     actor,
  618 |   ).state;
  619 |   await page.addInitScript(
  620 |     ({ key, s }) => {
  621 |       if (!localStorage.getItem(key))
  622 |         localStorage.setItem(
  623 |           key,
  624 |           JSON.stringify({
  625 |             version: 10,
  626 |             dataset: "dumpiit-synthetic-demo",
  627 |             business: s,
  628 |           }),
  629 |         );
  630 |     },
  631 |     { key, s },
  632 |   );
  633 |   await page.goto("/fuel-purchases");
  634 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(0);
  635 |   await page
  636 |     .getByRole("button", {
  637 |       name: "Associate accepted A45 receipt GR-A45-60",
  638 |       exact: true,
  639 |     })
> 640 |     .click();
      |      ^ Error: locator.click: Test timeout of 60000ms exceeded.
  641 |   await page
  642 |     .getByLabel("Fuel movement reference", { exact: true })
  643 |     .fill("ASSOCIATE-A45");
  644 |   await page
  645 |     .getByLabel("Fuel movement reason", { exact: true })
  646 |     .fill(
  647 |       "Accept matching type/container association to original physical source",
  648 |     );
  649 |   await page
  650 |     .getByRole("button", { name: "Review fuel request", exact: true })
  651 |     .click();
  652 |   await accept(page);
  653 |   await outcome(page, "ASSOCIATE-A45");
  654 |   await accept(page);
  655 |   expect(
  656 |     projectPurchasing(await state(page)).receipts.filter(
  657 |       (r) => r.orderId === FUEL_STUDY_ORDER,
  658 |     ),
  659 |   ).toHaveLength(1);
  660 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(60000);
  661 |   await shot(page, "A57-associated-A45-same60.png");
  662 | });
  663 | test("failed browser save retains pending source and read-only profile cannot accept fuel action", async ({
  664 |   page,
  665 | }) => {
  666 |   await received(page);
  667 |   await proposeIssue(page, "SAVE-FAIL");
  668 |   await back(page);
  669 |   await page.locator(".account-button").click();
  670 |   await page.getByLabel("Fail next mock save").check();
  671 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  672 |   await page
  673 |     .getByRole("button", { name: "Review fuel request", exact: true })
  674 |     .click();
  675 |   await page
  676 |     .getByLabel("I reviewed this synthetic fuel action and its source evidence")
  677 |     .check();
  678 |   await page
  679 |     .getByRole("button", { name: "Accept fuel action", exact: true })
  680 |     .click();
  681 |   await expect(page.getByRole("alert").last()).toContainText(
  682 |     "Simulated save failed",
  683 |   );
  684 |   expect(
  685 |     fuelRecords(await state(page)).requests.some((r) => r.id === "SAVE-FAIL"),
  686 |   ).toBe(false);
  687 |   await shot(page, "A58-failed-save-keeps60.png");
  688 |   await page
  689 |     .getByRole("button", { name: "Accept fuel action", exact: true })
  690 |     .click();
  691 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  692 |   await page.locator(".account-button").click();
  693 |   await page.getByLabel("Mock permission profile").selectOption("read-only");
  694 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  695 |   await expect(page.getByRole("alert")).toContainText("Restricted fuel view");
  696 |   await expect(
  697 |     page.getByRole("button", { name: "Accept fuel action", exact: true }),
  698 |   ).toHaveCount(0);
  699 |   expect(fuelRequestState(await state(page), "SAVE-FAIL")).toBe("pending");
  700 |   await shot(page, "A58-read-only-confirm-denied.png");
  701 | });
  702 | test("J: schema9 hydration preserves raw data, accepted fuel saves10, refresh/reset retain consistent identities", async ({
  703 |   page,
  704 | }) => {
  705 |   const old = legacySnapshot(seedBusiness(), 9),
  706 |     raw = JSON.stringify({
  707 |       version: 9,
  708 |       dataset: "dumpiit-synthetic-demo",
  709 |       business: old,
  710 |     });
  711 |   await page.addInitScript(
  712 |     ({ key, raw }) => {
  713 |       if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  714 |     },
  715 |     { key, raw },
  716 |   );
  717 |   await page.goto("/fuel");
  718 |   expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  719 |   await received(page);
  720 |   await issue(page);
  721 |   const s = await state(page);
  722 |   for (const k of [
  723 |     "bookings",
  724 |     "financialEvents",
  725 |     "purchasingEvents",
  726 |     "treasuryEvents",
  727 |     "inventoryEvents",
  728 |     "binMovements",
  729 |     "assignments",
  730 |     "entitlements",
  731 |   ] as const)
  732 |     expect(s[k]).toEqual(old[k]);
  733 |   expect(
  734 |     await page.evaluate(
  735 |       (k) => JSON.parse(localStorage.getItem(k)!).version,
  736 |       key,
  737 |     ),
  738 |   ).toBe(11);
  739 |   await page.reload();
  740 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(48000);
```