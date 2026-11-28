# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fuel.spec.ts >> four primary screens and compact data tables render with contained keyboard horizontal scrolling
- Location: e2e\fuel.spec.ts:760:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.evaluate: Test timeout of 60000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f8e3]:
  - link "Skip to content" [ref=f8e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=f8e5]:
    - generic [aria-hidden] [ref=f8e7]: D
    - navigation [ref=f8e8]:
      - link "Dashboard" [ref=f8e9] [cursor=pointer]:
        - /url: /
      - generic [ref=f8e12]:
        - link "Bookings" [ref=f8e13] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=f8e16] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=f8e19] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=f8e22] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=f8e25] [cursor=pointer]:
          - /url: /handover
      - generic [ref=f8e28]:
        - link "Areas & calendar" [ref=f8e29] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=f8e32] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=f8e35] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=f8e38]:
        - link "Customers" [ref=f8e39] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=f8e42] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=f8e45] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=f8e48] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=f8e51] [cursor=pointer]:
          - /url: /bins
      - generic [ref=f8e54]:
        - link "Payments & reports" [ref=f8e55] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=f8e58] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=f8e61] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=f8e64] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=f8e67]:
        - link "Stock & assets" [ref=f8e68] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=f8e71] [cursor=pointer]:
          - /url: /fuel
      - generic "Support & settings — not implemented in this milestone" [ref=f8e75]:
        - button [disabled] [ref=f8e76]
    - button "SA" [ref=f8e81] [cursor=pointer]
  - banner [ref=f8e83]:
    - search [ref=f8e84]:
      - generic [ref=f8e85]: Search bookings
      - textbox "Search bookings" [ref=f8e86]:
        - /placeholder: Search bookings…
      - generic [ref=f8e87]: Ctrl K
    - button "Notifications" [ref=f8e88] [cursor=pointer]
    - button "Super Admin" [ref=f8e91] [cursor=pointer]
  - main [ref=f8e92]:
    - generic [ref=f8e93]:
      - generic [ref=f8e95]:
        - heading "Fuel count and variances" [level=1] [ref=f8e96]
        - paragraph [ref=f8e97]: 19 Feb · Spintex / Baatsona · Updated 10:40
      - navigation "Office fuel navigation" [ref=f8e98]:
        - link "Balances" [ref=f8e99] [cursor=pointer]:
          - /url: /fuel
        - link "Purchases & receipts" [ref=f8e100] [cursor=pointer]:
          - /url: /fuel-purchases
        - link "Vehicle issues" [ref=f8e101] [cursor=pointer]:
          - /url: /fuel-issues
        - link "Count & variances" [ref=f8e102] [cursor=pointer]:
          - /url: /fuel-counts
      - paragraph [ref=f8e103]: Isolated B11 study · test-only containers and compatibility. Actual office openings, vehicle fuel eligibility and O7 costing remain unresolved.
      - generic [ref=f8e104]:
        - heading "Physical measurement" [level=2] [ref=f8e105]
        - generic [ref=f8e106]:
          - generic [ref=f8e107]:
            - text: Fuel count reference
            - textbox "Fuel count reference" [ref=f8e108]: FCOUNT-c9905481-26eb-45e5-a68e-04500fe58b45
          - generic [ref=f8e109]:
            - text: Fuel count date
            - textbox "Fuel count date" [ref=f8e110]: 2027-02-19
          - generic [ref=f8e111]:
            - text: Count fuel container
            - combobox "Count fuel container" [ref=f8e112] [cursor=pointer]:
              - option "FC-DEMO-01 · DIESEL" [selected]
              - option "FC-DEMO-02 · DIESEL"
              - option "FC-UNCONFIGURED · Unconfigured"
        - button "Capture fuel ledger snapshot" [ref=f8e113] [cursor=pointer]
      - generic [ref=f8e114]:
        - text: Fuel count review reason
        - textbox "Fuel count review reason" [ref=f8e115]
      - generic [ref=f8e116]:
        - text: Fuel correction authority
        - textbox "Fuel correction authority" [ref=f8e117]
      - generic [ref=f8e118]:
        - text: Fuel correction evidence
        - textbox "Fuel correction evidence" [ref=f8e119]
      - paragraph [ref=f8e120]: "B11 40/38 L study only: APP-FUEL-40-38 / FUEL-COUNT-40-38-EVIDENCE. Other correction authority and O7 financial treatment remain unresolved."
      - generic [ref=f8e121]:
        - heading "FCOUNT-38" [level=2] [ref=f8e122]
        - generic [ref=f8e123]:
          - generic [ref=f8e124]:
            - term [ref=f8e125]: Fuel / container
            - definition [ref=f8e126]: DIESEL / FC-DEMO-01
          - generic [ref=f8e127]:
            - term [ref=f8e128]: As of / employee
            - definition [ref=f8e129]: 2027-02-19 / EMP-DEMO-011
          - generic [ref=f8e130]:
            - term [ref=f8e131]: Method / evidence
            - definition [ref=f8e132]: Calibrated litre measure · synthetic / MEASURED-FCOUNT-38
          - generic [ref=f8e133]:
            - term [ref=f8e134]: Recorded at capture
            - definition [ref=f8e135]: 40 L
          - generic [ref=f8e136]:
            - term [ref=f8e137]: Physically measured
            - definition [ref=f8e138]: 38 L
          - generic [ref=f8e139]:
            - term [ref=f8e140]: Variance
            - definition [ref=f8e141]: "-2 L"
          - generic [ref=f8e142]:
            - term [ref=f8e143]: Current ledger
            - definition [ref=f8e144]: 40 L
          - generic [ref=f8e145]:
            - term [ref=f8e146]: Review state
            - definition [ref=f8e147]: Submitted — not applied
          - generic [ref=f8e148]:
            - term [ref=f8e149]: Financial loss
            - definition [ref=f8e150]: Not recognised; investigation and quantity correction are separate
        - generic [ref=f8e151]:
          - button "Submit fuel count FCOUNT-38" [ref=f8e152] [cursor=pointer]
          - button "Reject fuel count FCOUNT-38" [ref=f8e153] [cursor=pointer]
          - button "Review fuel correction FCOUNT-38" [ref=f8e154] [cursor=pointer]
        - generic [ref=f8e155]:
          - heading "Fuel activity history" [level=2] [ref=f8e156]
          - generic [ref=f8e157]:
            - strong [ref=f8e158]: count-save · FCOUNT-38
            - paragraph [ref=f8e159]: 2027-02-19T10:40:07.000Z · staff@example.test
            - paragraph [ref=f8e160]: Investigate missing2 L, no automatic accounting loss
          - generic [ref=f8e161]:
            - strong [ref=f8e162]: count-submit · FCOUNT-38
            - paragraph [ref=f8e163]: 2027-02-19T10:40:08.000Z · staff@example.test
            - paragraph [ref=f8e164]: Submit measured difference for investigation
      - generic [ref=f8e165]:
        - heading "Office fuel follow-up" [level=2] [ref=f8e166]
        - paragraph [ref=f8e167]: 1 fuel exceptions · physical stock and consumption remain separate
        - link "FCOUNT-38 · -2 L discrepancy; ledger unchanged" [ref=f8e169] [cursor=pointer]:
          - /url: /fuel-counts
        - link "Open office fuel" [ref=f8e170] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=f8e171]:
        - heading "Accepted fuel movements" [level=2] [ref=f8e172]
        - generic [ref=f8e173]:
          - text: Find accepted fuel movement
          - textbox "Find accepted fuel movement" [ref=f8e174]
        - paragraph [ref=f8e175]: Scroll horizontally for more columns.
        - region "Accepted fuel movement table" [ref=f8e176]:
          - table [ref=f8e177]:
            - rowgroup [ref=f8e178]:
              - row [ref=f8e179]:
                - columnheader "Source / movement" [ref=f8e180]
                - columnheader "Fuel / litres" [ref=f8e181]
                - columnheader "From / to" [ref=f8e182]
                - columnheader "Vehicle / employee" [ref=f8e183]
                - columnheader "Actor / time" [ref=f8e184]
            - rowgroup [ref=f8e185]:
              - row [ref=f8e186]:
                - cell [ref=f8e187]:
                  - strong [ref=f8e188]: FR-B11-60
                  - paragraph [ref=f8e189]: Receipt · 9ad54f59-6d8e-4a59-8ba9-ac6745a0c820
                  - group [ref=f8e190]:
                    - generic "Fuel source details" [ref=f8e191]
                - cell [ref=f8e192]:
                  - text: DIESEL
                  - paragraph [ref=f8e193]: 60 L
                - cell "Supplier → FC-DEMO-01" [ref=f8e194]
                - cell [ref=f8e195]:
                  - text: Not applicable
                  - paragraph [ref=f8e196]: EMP-DEMO-011
                  - text: Test-only
                - cell [ref=f8e197]:
                  - text: staff@example.test
                  - paragraph [ref=f8e198]: 2027-02-19T10:40:02.000Z
              - row [ref=f8e199]:
                - cell [ref=f8e200]:
                  - strong [ref=f8e201]: FI-B11-12
                  - paragraph [ref=f8e202]: Issue · 45780674-7e7f-4440-95bd-2828c0349fc5
                  - group [ref=f8e203]:
                    - generic "Fuel source details" [ref=f8e204]
                - cell [ref=f8e205]:
                  - text: DIESEL
                  - paragraph [ref=f8e206]: 12 L
                - cell "FC-DEMO-01 → Vehicle" [ref=f8e207]
                - cell [ref=f8e208]:
                  - link "FUEL-TEST-A" [ref=f8e209] [cursor=pointer]:
                    - /url: /vehicles/FUEL-TEST-A
                  - paragraph [ref=f8e210]: EMP-007
                  - text: Test-only
                - cell [ref=f8e211]:
                  - text: staff@example.test
                  - paragraph [ref=f8e212]: 2027-02-19T10:40:04.000Z
              - row [ref=f8e213]:
                - cell [ref=f8e214]:
                  - strong [ref=f8e215]: FI-B11-8
                  - paragraph [ref=f8e216]: Issue · 20fb50a6-e231-414e-956f-9c825fd8661c
                  - group [ref=f8e217]:
                    - generic "Fuel source details" [ref=f8e218]
                - cell [ref=f8e219]:
                  - text: DIESEL
                  - paragraph [ref=f8e220]: 8 L
                - cell "FC-DEMO-01 → Vehicle" [ref=f8e221]
                - cell [ref=f8e222]:
                  - link "FUEL-TEST-B" [ref=f8e223] [cursor=pointer]:
                    - /url: /vehicles/FUEL-TEST-B
                  - paragraph [ref=f8e224]: EMP-008
                  - text: Test-only
                - cell [ref=f8e225]:
                  - text: staff@example.test
                  - paragraph [ref=f8e226]: 2027-02-19T10:40:06.000Z
```

# Test source

```ts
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
  741 |   await page.locator(".account-button").click();
  742 |   await page
  743 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  744 |     .click();
  745 |   await page
  746 |     .getByRole("button", { name: "Keep local work", exact: true })
  747 |     .click();
  748 |   expect(await state(page)).toEqual(s);
  749 |   await page.locator(".account-button").click();
  750 |   await page
  751 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  752 |     .click();
  753 |   await page
  754 |     .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
  755 |     .click();
  756 |   expect(await state(page)).toEqual(seedBusiness());
  757 |   await page.reload();
  758 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBeNull();
  759 | });
  760 | test("four primary screens and compact data tables render with contained keyboard horizontal scrolling", async ({
  761 |   page,
  762 | }) => {
  763 |   await forty(page);
  764 |   await saveCount(page);
  765 |   for (const width of [1024, 390]) {
  766 |     await page.setViewportSize({ width, height: 900 });
  767 |     for (const [route, id, title] of [
  768 |       ["/fuel", "A56", "Office fuel balances"],
  769 |       ["/fuel-purchases", "A57", "Fuel purchases and receipts"],
  770 |       ["/fuel-issues", "A58", "Fuel issues to vehicles"],
  771 |       ["/fuel-counts", "A59", "Fuel count and variances"],
  772 |     ]) {
  773 |       await page.goto(route);
  774 |       await expect(
  775 |         page.getByRole("heading", { name: title, exact: true }),
  776 |       ).toBeVisible();
  777 |       expect(
> 778 |         await page.evaluate(
      |                    ^ Error: page.evaluate: Test timeout of 60000ms exceeded.
  779 |           () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  780 |         ),
  781 |       ).toBe(true);
  782 |       await shot(page, id + "-" + width + ".png");
  783 |       const region = page.getByRole("region", {
  784 |         name:
  785 |           route === "/fuel"
  786 |             ? "Office fuel balance table"
  787 |             : route === "/fuel-purchases"
  788 |               ? "Fuel purchase table"
  789 |               : route === "/fuel-issues"
  790 |                 ? "Fuel request table"
  791 |                 : "Accepted fuel movement table",
  792 |         exact: true,
  793 |       });
  794 |       if (width === 390) {
  795 |         await region.focus();
  796 |         await region.press("ArrowRight");
  797 |         await expect
  798 |           .poll(() => region.evaluate((e) => e.scrollLeft))
  799 |           .toBeGreaterThan(0);
  800 |         await region.evaluate((e) => {
  801 |           e.scrollLeft = e.scrollWidth;
  802 |         });
  803 |         const bounds = await region.evaluate((e) => ({
  804 |           r: e.getBoundingClientRect().right,
  805 |           c:
  806 |             e
  807 |               .querySelector("tr:last-child td:last-child")
  808 |               ?.getBoundingClientRect().right ?? 0,
  809 |         }));
  810 |         expect(bounds.c).toBeLessThanOrEqual(bounds.r + 1);
  811 |         await page.screenshot({
  812 |           path: path.join(output, id + "-390-scrolled.png"),
  813 |         });
  814 |       }
  815 |     }
  816 |   }
  817 | });
  818 | test("Dashboard, Attention and Handover retain the unresolved fuel count after a recorded handover", async ({
  819 |   page,
  820 | }) => {
  821 |   await forty(page);
  822 |   await saveCount(page);
  823 |   const before = await state(page);
  824 |   for (const route of ["/", "/attention", "/handover"]) {
  825 |     await page.goto(route);
  826 |     const follow = page.locator(".card").filter({
  827 |       has: page.getByRole("heading", {
  828 |         name: "Office fuel follow-up",
  829 |         exact: true,
  830 |       }),
  831 |     });
  832 |     await expect(follow).toContainText("FCOUNT-38");
  833 |     await expect(follow).toContainText("-2 L discrepancy");
  834 |   }
  835 |   await page
  836 |     .getByLabel("Handover note (required)")
  837 |     .fill("Fuel40/38 variance remains open for source investigation");
  838 |   await page
  839 |     .getByRole("button", { name: "Review and record handover", exact: true })
  840 |     .click();
  841 |   await page
  842 |     .getByLabel(
  843 |       "I reviewed the listed unfinished work, follow-up actions and pending confirmations.",
  844 |     )
  845 |     .check();
  846 |   await page
  847 |     .getByRole("button", { name: "Record handover", exact: true })
  848 |     .click();
  849 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  850 |   expect((await state(page)).fuelEvents).toEqual(before.fuelEvents);
  851 |   expect(fuelCountState(await state(page), "FCOUNT-38")).toBe("submit");
  852 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(40000);
  853 |   await shot(page, "A59-handover-retains-open-variance.png");
  854 | });
  855 | test("fuel filters and source disclosure operate without changing accepted records", async ({
  856 |   page,
  857 | }) => {
  858 |   await forty(page);
  859 |   const before = await state(page);
  860 |   await page.goto("/fuel");
  861 |   await page
  862 |     .getByLabel("Fuel product filter", { exact: true })
  863 |     .selectOption("PETROL");
  864 |   await expect(
  865 |     page.getByText("No matching fuel container.", { exact: true }),
  866 |   ).toBeVisible();
  867 |   await page
  868 |     .getByLabel("Fuel product filter", { exact: true })
  869 |     .selectOption("DIESEL");
  870 |   await page
  871 |     .getByLabel("Fuel container filter", { exact: true })
  872 |     .selectOption("FC-DEMO-02");
  873 |   await expect(page.getByTestId("fuel-recorded-FC-DEMO-02")).toHaveText("0 L");
  874 |   await expect(page.getByTestId("fuel-recorded-FC-DEMO-01")).toHaveCount(0);
  875 |   await page.goto("/fuel-issues");
  876 |   await page
  877 |     .getByLabel("Find fuel request or vehicle", { exact: true })
  878 |     .fill("FUEL-TEST-B");
```