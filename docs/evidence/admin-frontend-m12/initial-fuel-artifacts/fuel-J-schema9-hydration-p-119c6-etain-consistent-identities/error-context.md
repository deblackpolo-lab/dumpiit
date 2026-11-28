# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fuel.spec.ts >> J: schema9 hydration preserves raw data, accepted fuel saves10, refresh/reset retain consistent identities
- Location: e2e\fuel.spec.ts:663:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Cancel', exact: true })

```

# Page snapshot

```yaml
- generic [ref=f4e1]:
  - generic [ref=f4e3]:
    - link "Skip to content" [ref=f4e4] [cursor=pointer]:
      - /url: "#main"
    - complementary "Admin navigation" [ref=f4e5]:
      - generic [ref=f4e6]: Dumpiit
      - navigation [ref=f4e7]:
        - link "Dashboard" [ref=f4e8] [cursor=pointer]:
          - /url: /
        - generic [ref=f4e12]:
          - paragraph [ref=f4e13]: Operations
          - link "Bookings" [ref=f4e14] [cursor=pointer]:
            - /url: /bookings
          - link "Dispatch" [ref=f4e18] [cursor=pointer]:
            - /url: /dispatch
          - link "Routes & monitoring" [ref=f4e22] [cursor=pointer]:
            - /url: /routes
          - link "Attention" [ref=f4e26] [cursor=pointer]:
            - /url: /attention
          - link "Daily handover" [ref=f4e30] [cursor=pointer]:
            - /url: /handover
        - generic [ref=f4e34]:
          - paragraph [ref=f4e35]: Services
          - link "Areas & calendar" [ref=f4e36] [cursor=pointer]:
            - /url: /areas
          - link "Catalogue & pricing" [ref=f4e40] [cursor=pointer]:
            - /url: /catalogue
          - link "Subscriptions" [ref=f4e44] [cursor=pointer]:
            - /url: /subscriptions
        - generic [ref=f4e48]:
          - paragraph [ref=f4e49]: People & resources
          - link "Customers" [ref=f4e50] [cursor=pointer]:
            - /url: /customers
          - link "Employees" [ref=f4e54] [cursor=pointer]:
            - /url: /employees
          - link "Drivers & vehicles" [ref=f4e58] [cursor=pointer]:
            - /url: /drivers
          - link "Vehicles" [ref=f4e62] [cursor=pointer]:
            - /url: /vehicles
          - link "Bins & washing" [ref=f4e66] [cursor=pointer]:
            - /url: /bins
        - generic [ref=f4e70]:
          - paragraph [ref=f4e71]: Finance
          - link "Payments & reports" [ref=f4e72] [cursor=pointer]:
            - /url: /payments
          - link "Expenses & purchasing" [ref=f4e76] [cursor=pointer]:
            - /url: /expenses
          - link "Payroll & accounts" [ref=f4e80] [cursor=pointer]:
            - /url: /salary-periods
        - generic [ref=f4e84]:
          - paragraph [ref=f4e85]: Inventory & fuel
          - link "Stock & assets" [ref=f4e86] [cursor=pointer]:
            - /url: /stock
          - link "Office fuel" [ref=f4e90] [cursor=pointer]:
            - /url: /fuel
        - generic [ref=f4e94]:
          - paragraph [ref=f4e95]: Administration
          - generic "Support & settings — not implemented in this milestone" [ref=f4e96]:
            - button "Support & settings" [disabled] [ref=f4e97]:
              - generic [aria-hidden] [ref=f4e99]: —
      - generic [ref=f4e100]:
        - paragraph [ref=f4e101]: Other modules unavailable
        - button "Super Admin" [ref=f4e102] [cursor=pointer]
    - banner [ref=f4e104]:
      - search [ref=f4e105]:
        - generic [ref=f4e106]: Search bookings
        - textbox "Search bookings" [ref=f4e107]:
          - /placeholder: Search bookings…
        - generic [ref=f4e108]: Ctrl K
      - generic [ref=f4e109]: Mock workspace
      - button "Notifications" [ref=f4e110] [cursor=pointer]
      - button "Super Admin" [ref=f4e113] [cursor=pointer]
    - main [ref=f4e114]:
      - generic [ref=f4e115]:
        - generic [ref=f4e117]:
          - heading "Fuel issues to vehicles" [level=1] [ref=f4e118]
          - paragraph [ref=f4e119]: 19 Feb · Spintex / Baatsona · Updated 10:40
        - navigation "Office fuel navigation" [ref=f4e120]:
          - link "Balances" [ref=f4e121] [cursor=pointer]:
            - /url: /fuel
          - link "Purchases & receipts" [ref=f4e122] [cursor=pointer]:
            - /url: /fuel-purchases
          - link "Vehicle issues" [ref=f4e123] [cursor=pointer]:
            - /url: /fuel-issues
          - link "Count & variances" [ref=f4e124] [cursor=pointer]:
            - /url: /fuel-counts
        - paragraph [ref=f4e125]: Isolated B11 study · test-only containers and compatibility. Actual office openings, vehicle fuel eligibility and O7 costing remain unresolved.
        - generic [ref=f4e126]:
          - button "Record fuel issue" [ref=f4e127] [cursor=pointer]
          - button "Record fuel return" [ref=f4e128] [cursor=pointer]
          - button "Record fuel transfer" [ref=f4e129] [cursor=pointer]
        - generic [ref=f4e130]:
          - heading "Fuel issues, returns and transfers" [level=2] [ref=f4e131]
          - generic [ref=f4e132]:
            - generic [ref=f4e133]:
              - text: Find fuel request or vehicle
              - textbox "Find fuel request or vehicle" [ref=f4e134]
            - generic [ref=f4e135]:
              - text: Fuel request date filter
              - textbox "Fuel request date filter" [ref=f4e136]
            - generic [ref=f4e137]:
              - text: Fuel request status filter
              - combobox "Fuel request status filter" [ref=f4e138] [cursor=pointer]:
                - option "All statuses" [selected]
                - option "Pending"
                - option "Confirmed"
                - option "Failed"
                - option "Uncertain"
                - option "Rejected"
                - option "Pending retry"
          - paragraph [ref=f4e139]: Scroll horizontally for more columns.
          - region "Fuel request table" [ref=f4e140]:
            - table [ref=f4e141]:
              - rowgroup [ref=f4e142]:
                - row [ref=f4e143]:
                  - columnheader "Reference / date" [ref=f4e144]
                  - columnheader "Fuel / measured quantity" [ref=f4e145]
                  - columnheader "Storage / vehicle / employee" [ref=f4e146]
                  - columnheader "Status / outcome" [ref=f4e147]
              - rowgroup [ref=f4e148]:
                - row [ref=f4e149]:
                  - cell [ref=f4e150]:
                    - strong [ref=f4e151]: FI-B11-12
                    - paragraph [ref=f4e152]: 2027-02-19 · Issue
                    - group [ref=f4e153]:
                      - generic "Request evidence" [ref=f4e154]
                  - cell [ref=f4e155]:
                    - text: DIESEL
                    - paragraph [ref=f4e156]: 12 L
                  - cell [ref=f4e157]:
                    - text: FC-DEMO-01 → FUEL-TEST-A
                    - paragraph [ref=f4e158]: EMP-007 / DRV-007
                    - link "Open vehicle fuel history" [ref=f4e159] [cursor=pointer]:
                      - /url: /vehicles/FUEL-TEST-A
                  - cell [ref=f4e160]:
                    - strong [ref=f4e161]: confirm
                    - paragraph [ref=f4e162]: Consumption not measured
                    - paragraph [ref=f4e163]: Test-only Diesel compatibility
                    - generic [ref=f4e164]:
                      - button "Confirm physical movement FI-B11-12" [ref=f4e165] [cursor=pointer]
                      - button "Record failed movement FI-B11-12" [ref=f4e166] [cursor=pointer]
                      - button "Reject movement FI-B11-12" [ref=f4e167] [cursor=pointer]
                      - button "Record uncertain outcome FI-B11-12" [ref=f4e168] [cursor=pointer]
                      - button "Review failed retry FI-B11-12" [ref=f4e169] [cursor=pointer]
          - generic [ref=f4e170]:
            - text: Fuel outcome evidence
            - textbox "Fuel outcome evidence" [ref=f4e171]
          - generic [ref=f4e172]:
            - text: Fuel outcome reason
            - textbox "Fuel outcome reason" [ref=f4e173]
        - generic [ref=f4e174]:
          - heading "Consumption" [level=2] [ref=f4e175]
          - paragraph [ref=f4e176]: Issued litres are physical vehicle handover records. Actual consumption, mileage, efficiency and route-cost allocation remain unmeasured.
        - generic [ref=f4e177]:
          - heading "Accepted fuel movements" [level=2] [ref=f4e178]
          - generic [ref=f4e179]:
            - text: Find accepted fuel movement
            - textbox "Find accepted fuel movement" [ref=f4e180]
          - paragraph [ref=f4e181]: Scroll horizontally for more columns.
          - region "Accepted fuel movement table" [ref=f4e182]:
            - table [ref=f4e183]:
              - rowgroup [ref=f4e184]:
                - row [ref=f4e185]:
                  - columnheader "Source / movement" [ref=f4e186]
                  - columnheader "Fuel / litres" [ref=f4e187]
                  - columnheader "From / to" [ref=f4e188]
                  - columnheader "Vehicle / employee" [ref=f4e189]
                  - columnheader "Actor / time" [ref=f4e190]
              - rowgroup [ref=f4e191]:
                - row [ref=f4e192]:
                  - cell [ref=f4e193]:
                    - strong [ref=f4e194]: FR-B11-60
                    - paragraph [ref=f4e195]: Receipt · a96b1bb9-c8b4-4e0f-a04f-7c6ea2abc7a9
                    - group [ref=f4e196]:
                      - generic "Fuel source details" [ref=f4e197]
                  - cell [ref=f4e198]:
                    - text: DIESEL
                    - paragraph [ref=f4e199]: 60 L
                  - cell "Supplier → FC-DEMO-01" [ref=f4e200]
                  - cell [ref=f4e201]:
                    - text: Not applicable
                    - paragraph [ref=f4e202]: EMP-DEMO-011
                    - text: Test-only
                  - cell [ref=f4e203]:
                    - text: staff@example.test
                    - paragraph [ref=f4e204]: 2027-02-19T10:40:02.000Z
                - row [ref=f4e205]:
                  - cell [ref=f4e206]:
                    - strong [ref=f4e207]: FI-B11-12
                    - paragraph [ref=f4e208]: Issue · 24f67a5b-5e8c-4348-8a0d-da11aaf79843
                    - group [ref=f4e209]:
                      - generic "Fuel source details" [ref=f4e210]
                  - cell [ref=f4e211]:
                    - text: DIESEL
                    - paragraph [ref=f4e212]: 12 L
                  - cell "FC-DEMO-01 → Vehicle" [ref=f4e213]
                  - cell [ref=f4e214]:
                    - link "FUEL-TEST-A" [ref=f4e215] [cursor=pointer]:
                      - /url: /vehicles/FUEL-TEST-A
                    - paragraph [ref=f4e216]: EMP-007
                    - text: Test-only
                  - cell [ref=f4e217]:
                    - text: staff@example.test
                    - paragraph [ref=f4e218]: 2027-02-19T10:40:04.000Z
  - dialog "Restore synthetic seed?" [ref=f4e219]:
    - generic [ref=f4e220]:
      - heading "Restore synthetic seed?" [level=2] [ref=f4e221]
      - button "Close dialog" [active] [ref=f4e222] [cursor=pointer]
    - paragraph [ref=f4e225]: This replaces browser-saved synthetic assignments, progress, investigations, area/calendar configuration, handover reviews, catalogue, plans and pricing with the original seed. Unsaved drafts are cleared too.
    - generic [ref=f4e226]:
      - button "Keep local work" [ref=f4e227] [cursor=pointer]
      - button "Confirm Reset Demo Data" [ref=f4e228] [cursor=pointer]
```

# Test source

```ts
  606 |   await page
  607 |     .getByLabel("Fuel movement reason", { exact: true })
  608 |     .fill(
  609 |       "Accept matching type/container association to original physical source",
  610 |     );
  611 |   await page
  612 |     .getByRole("button", { name: "Review fuel request", exact: true })
  613 |     .click();
  614 |   await accept(page);
  615 |   await outcome(page, "ASSOCIATE-A45");
  616 |   await accept(page);
  617 |   expect(
  618 |     projectPurchasing(await state(page)).receipts.filter(
  619 |       (r) => r.orderId === FUEL_STUDY_ORDER,
  620 |     ),
  621 |   ).toHaveLength(1);
  622 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(60000);
  623 |   await shot(page, "A57-associated-A45-same60.png");
  624 | });
  625 | test("failed browser save retains pending source and read-only profile cannot accept fuel action", async ({
  626 |   page,
  627 | }) => {
  628 |   await received(page);
  629 |   await proposeIssue(page, "SAVE-FAIL");
  630 |   await page.locator(".account-button").click();
  631 |   await page.getByLabel("Next accepted write").selectOption("fail");
  632 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  633 |   await page
  634 |     .getByLabel("I reviewed this synthetic fuel action and its source evidence")
  635 |     .check();
  636 |   await page
  637 |     .getByRole("button", { name: "Accept fuel action", exact: true })
  638 |     .click();
  639 |   await expect(page.getByRole("status").last()).toContainText(
  640 |     "Simulated save failed",
  641 |   );
  642 |   expect(
  643 |     fuelRecords(await state(page)).requests.some((r) => r.id === "SAVE-FAIL"),
  644 |   ).toBe(false);
  645 |   await shot(page, "A58-failed-save-keeps60.png");
  646 |   await page
  647 |     .getByRole("button", { name: "Accept fuel action", exact: true })
  648 |     .click();
  649 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  650 |   await page.locator(".account-button").click();
  651 |   await page.getByLabel("Mock staff scope").selectOption("read-only");
  652 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  653 |   await outcome(page, "SAVE-FAIL");
  654 |   await page
  655 |     .getByLabel("I reviewed this synthetic fuel action and its source evidence")
  656 |     .check();
  657 |   await expect(
  658 |     page.getByRole("button", { name: "Accept fuel action", exact: true }),
  659 |   ).toBeDisabled();
  660 |   expect(fuelRequestState(await state(page), "SAVE-FAIL")).toBe("pending");
  661 |   await shot(page, "A58-read-only-confirm-denied.png");
  662 | });
  663 | test("J: schema9 hydration preserves raw data, accepted fuel saves10, refresh/reset retain consistent identities", async ({
  664 |   page,
  665 | }) => {
  666 |   const old = legacySnapshot(seedBusiness(), 9),
  667 |     raw = JSON.stringify({
  668 |       version: 9,
  669 |       dataset: "dumpiit-synthetic-demo",
  670 |       business: old,
  671 |     });
  672 |   await page.addInitScript(
  673 |     ({ key, raw }) => {
  674 |       if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  675 |     },
  676 |     { key, raw },
  677 |   );
  678 |   await page.goto("/fuel");
  679 |   expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  680 |   await received(page);
  681 |   await issue(page);
  682 |   const s = await state(page);
  683 |   for (const k of [
  684 |     "bookings",
  685 |     "financialEvents",
  686 |     "purchasingEvents",
  687 |     "treasuryEvents",
  688 |     "inventoryEvents",
  689 |     "binMovements",
  690 |     "assignments",
  691 |     "entitlements",
  692 |   ] as const)
  693 |     expect(s[k]).toEqual(old[k]);
  694 |   expect(
  695 |     await page.evaluate(
  696 |       (k) => JSON.parse(localStorage.getItem(k)!).version,
  697 |       key,
  698 |     ),
  699 |   ).toBe(10);
  700 |   await page.reload();
  701 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(48000);
  702 |   await page.locator(".account-button").click();
  703 |   await page
  704 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  705 |     .click();
> 706 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
      |                                                                   ^ Error: locator.click: Test timeout of 60000ms exceeded.
  707 |   expect(await state(page)).toEqual(s);
  708 |   await page.locator(".account-button").click();
  709 |   await page
  710 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  711 |     .click();
  712 |   await page
  713 |     .getByLabel("I understand that all saved demo actions will be discarded")
  714 |     .check();
  715 |   await page
  716 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  717 |     .click();
  718 |   expect(await state(page)).toEqual(seedBusiness());
  719 |   await page.reload();
  720 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBeNull();
  721 | });
  722 | test("four primary screens and compact data tables render with contained keyboard horizontal scrolling", async ({
  723 |   page,
  724 | }) => {
  725 |   await forty(page);
  726 |   await saveCount(page);
  727 |   for (const width of [1024, 390]) {
  728 |     await page.setViewportSize({ width, height: 900 });
  729 |     for (const [route, id, title] of [
  730 |       ["/fuel", "A56", "Office fuel balances"],
  731 |       ["/fuel-purchases", "A57", "Fuel purchases and receipts"],
  732 |       ["/fuel-issues", "A58", "Fuel issues to vehicles"],
  733 |       ["/fuel-counts", "A59", "Fuel count and variances"],
  734 |     ]) {
  735 |       await page.goto(route);
  736 |       await expect(
  737 |         page.getByRole("heading", { name: title, exact: true }),
  738 |       ).toBeVisible();
  739 |       expect(
  740 |         await page.evaluate(
  741 |           () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  742 |         ),
  743 |       ).toBe(true);
  744 |       await shot(page, id + "-" + width + ".png");
  745 |       const region = page.getByRole("region", {
  746 |         name:
  747 |           route === "/fuel"
  748 |             ? "Office fuel balance table"
  749 |             : route === "/fuel-purchases"
  750 |               ? "Fuel purchase table"
  751 |               : route === "/fuel-issues"
  752 |                 ? "Fuel request table"
  753 |                 : "Accepted fuel movement table",
  754 |         exact: true,
  755 |       });
  756 |       if (width === 390) {
  757 |         await region.focus();
  758 |         await region.press("ArrowRight");
  759 |         await expect
  760 |           .poll(() => region.evaluate((e) => e.scrollLeft))
  761 |           .toBeGreaterThan(0);
  762 |         await region.evaluate((e) => {
  763 |           e.scrollLeft = e.scrollWidth;
  764 |         });
  765 |         const bounds = await region.evaluate((e) => ({
  766 |           r: e.getBoundingClientRect().right,
  767 |           c:
  768 |             e
  769 |               .querySelector("tr:last-child td:last-child")
  770 |               ?.getBoundingClientRect().right ?? 0,
  771 |         }));
  772 |         expect(bounds.c).toBeLessThanOrEqual(bounds.r + 1);
  773 |         await page.screenshot({
  774 |           path: path.join(output, id + "-390-scrolled.png"),
  775 |         });
  776 |       }
  777 |     }
  778 |   }
  779 | });
  780 | test("fuel filters and source disclosure operate without changing accepted records", async ({
  781 |   page,
  782 | }) => {
  783 |   await forty(page);
  784 |   const before = await state(page);
  785 |   await page.goto("/fuel");
  786 |   await page
  787 |     .getByLabel("Fuel product filter", { exact: true })
  788 |     .selectOption("PETROL");
  789 |   await expect(
  790 |     page.getByText("No matching fuel container.", { exact: true }),
  791 |   ).toBeVisible();
  792 |   await page
  793 |     .getByLabel("Fuel product filter", { exact: true })
  794 |     .selectOption("DIESEL");
  795 |   await page
  796 |     .getByLabel("Fuel container filter", { exact: true })
  797 |     .selectOption("FC-DEMO-02");
  798 |   await expect(page.getByTestId("fuel-recorded-FC-DEMO-02")).toHaveText("0 L");
  799 |   await expect(page.getByTestId("fuel-recorded-FC-DEMO-01")).toHaveCount(0);
  800 |   await page.goto("/fuel-issues");
  801 |   await page
  802 |     .getByLabel("Find fuel request or vehicle", { exact: true })
  803 |     .fill("FUEL-TEST-B");
  804 |   await expect(
  805 |     page.getByRole("region", { name: "Fuel request table", exact: true }),
  806 |   ).toContainText("FI-B11-8");
```