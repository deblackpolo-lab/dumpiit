# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fuel.spec.ts >> Dashboard, Attention and Handover retain the unresolved fuel count after a recorded handover
- Location: e2e\fuel.spec.ts:818:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Record handover', exact: true })

```

# Page snapshot

```yaml
- generic [ref=f7e1]:
  - generic [ref=f7e3]:
    - link "Skip to content" [ref=f7e4] [cursor=pointer]:
      - /url: "#main"
    - complementary "Admin navigation" [ref=f7e5]:
      - generic [ref=f7e6]: Dumpiit
      - navigation [ref=f7e7]:
        - link "Dashboard" [ref=f7e8] [cursor=pointer]:
          - /url: /
        - generic [ref=f7e12]:
          - paragraph [ref=f7e13]: Operations
          - link "Bookings" [ref=f7e14] [cursor=pointer]:
            - /url: /bookings
          - link "Dispatch" [ref=f7e18] [cursor=pointer]:
            - /url: /dispatch
          - link "Routes & monitoring" [ref=f7e22] [cursor=pointer]:
            - /url: /routes
          - link "Attention" [ref=f7e26] [cursor=pointer]:
            - /url: /attention
          - link "Daily handover" [ref=f7e30] [cursor=pointer]:
            - /url: /handover
        - generic [ref=f7e34]:
          - paragraph [ref=f7e35]: Services
          - link "Areas & calendar" [ref=f7e36] [cursor=pointer]:
            - /url: /areas
          - link "Catalogue & pricing" [ref=f7e40] [cursor=pointer]:
            - /url: /catalogue
          - link "Subscriptions" [ref=f7e44] [cursor=pointer]:
            - /url: /subscriptions
        - generic [ref=f7e48]:
          - paragraph [ref=f7e49]: People & resources
          - link "Customers" [ref=f7e50] [cursor=pointer]:
            - /url: /customers
          - link "Employees" [ref=f7e54] [cursor=pointer]:
            - /url: /employees
          - link "Drivers & vehicles" [ref=f7e58] [cursor=pointer]:
            - /url: /drivers
          - link "Vehicles" [ref=f7e62] [cursor=pointer]:
            - /url: /vehicles
          - link "Bins & washing" [ref=f7e66] [cursor=pointer]:
            - /url: /bins
        - generic [ref=f7e70]:
          - paragraph [ref=f7e71]: Finance
          - link "Payments & reports" [ref=f7e72] [cursor=pointer]:
            - /url: /payments
          - link "Financial overview" [ref=f7e76] [cursor=pointer]:
            - /url: /financial-overview
          - link "Expenses & purchasing" [ref=f7e80] [cursor=pointer]:
            - /url: /expenses
          - link "Payroll & accounts" [ref=f7e84] [cursor=pointer]:
            - /url: /salary-periods
        - generic [ref=f7e88]:
          - paragraph [ref=f7e89]: Inventory & fuel
          - link "Stock & assets" [ref=f7e90] [cursor=pointer]:
            - /url: /stock
          - link "Office fuel" [ref=f7e94] [cursor=pointer]:
            - /url: /fuel
        - generic [ref=f7e98]:
          - paragraph [ref=f7e99]: Administration
          - generic "Support & settings — not implemented in this milestone" [ref=f7e100]:
            - button "Support & settings" [disabled] [ref=f7e101]:
              - generic [aria-hidden] [ref=f7e103]: —
      - generic [ref=f7e104]:
        - paragraph [ref=f7e105]: Other modules unavailable
        - button "Super Admin" [ref=f7e106] [cursor=pointer]
    - banner [ref=f7e108]:
      - search [ref=f7e109]:
        - generic [ref=f7e110]: Search bookings
        - textbox "Search bookings" [ref=f7e111]:
          - /placeholder: Search bookings…
        - generic [ref=f7e112]: Ctrl K
      - generic [ref=f7e113]: Mock workspace
      - button "Notifications" [ref=f7e114] [cursor=pointer]
      - button "Super Admin" [ref=f7e117] [cursor=pointer]
    - main [ref=f7e118]:
      - generic [ref=f7e119]:
        - generic [ref=f7e120]:
          - heading "Daily close and handover" [level=1] [ref=f7e121]
          - paragraph [ref=f7e122]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
        - generic [ref=f7e123]: 15 Feb · Spintex / Baatsona
      - generic [ref=f7e124]:
        - heading "Stock and property follow-up" [level=2] [ref=f7e125]
        - paragraph [ref=f7e126]: 3 inventory exceptions · no automatic financial loss or operational completion
        - link "Disposable work gloves · 0 pairs available · threshold 10" [ref=f7e128] [cursor=pointer]:
          - /url: /stock/PPE-002
        - link "Cleaning cloths · 3 packs available · threshold 5" [ref=f7e130] [cursor=pointer]:
          - /url: /stock/CLN-003
        - link "INC-TOOL-DEMO-01 · Equipment TOOL-004 · investigation remains open" [ref=f7e132] [cursor=pointer]:
          - /url: /incidents?incident=INC-TOOL-DEMO-01
        - link "Open stock and assets" [ref=f7e133] [cursor=pointer]:
          - /url: /stock
      - generic [ref=f7e134]:
        - heading "Office fuel follow-up" [level=2] [ref=f7e135]
        - paragraph [ref=f7e136]: 1 fuel exceptions · physical stock and consumption remain separate
        - link "FCOUNT-38 · -2 L discrepancy; ledger unchanged" [ref=f7e138] [cursor=pointer]:
          - /url: /fuel-counts
        - link "Open office fuel" [ref=f7e139] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=f7e140]:
        - link "Attention" [ref=f7e141] [cursor=pointer]:
          - /url: /attention
        - strong [ref=f7e142]: 5 scheduled
        - generic [ref=f7e143]: 2 completed collections
        - generic [ref=f7e144]: 3 outstanding collections
        - generic [ref=f7e145]: 2 eligible unassigned
      - generic [ref=f7e146]:
        - generic [ref=f7e147]:
          - heading "Outstanding work" [level=2] [ref=f7e148]
          - generic [ref=f7e149]:
            - strong [ref=f7e150]: Adjoa Asare · COL-B01-03
            - generic [ref=f7e151]: "Collection: Not started · Unassigned"
            - link "Open booking" [ref=f7e152] [cursor=pointer]:
              - /url: /bookings/COL-B01-03
          - generic [ref=f7e153]:
            - strong [ref=f7e154]: Kwesi Appiah · COL-B01-04
            - generic [ref=f7e155]: "Collection: In progress · Kwame Adu"
            - link "Open booking" [ref=f7e156] [cursor=pointer]:
              - /url: /bookings/COL-B01-04
          - generic [ref=f7e157]:
            - strong [ref=f7e158]: Abena Addo · COL-B01-05
            - generic [ref=f7e159]: "Collection: Not started · Unassigned"
            - link "Open booking" [ref=f7e160] [cursor=pointer]:
              - /url: /bookings/COL-B01-05
          - generic [ref=f7e161]:
            - strong [ref=f7e162]: Kofi Owusu · DMP-M02
            - generic [ref=f7e163]: Company depot · Washing · Original still owed · Unscheduled
            - link "Inspect return task WASH-KOFI" [ref=f7e164] [cursor=pointer]:
              - /url: /returns/WASH-KOFI
            - link "Inspect bin work" [ref=f7e165] [cursor=pointer]:
              - /url: /routes?view=bins
          - generic [ref=f7e166]:
            - strong [ref=f7e167]: Ama Mensah · DMP-M01
            - generic [ref=f7e168]: Ready at depot · return owed · Washed · Original still owed · 15 Feb · 09:00–12:00
            - generic [ref=f7e169]: TMP-M01 · Temporary retrieval owed · Included rubbish owed
            - link "Inspect return task RET-FEB-02" [ref=f7e170] [cursor=pointer]:
              - /url: /returns/RET-FEB-02
            - link "Inspect bin work" [ref=f7e171] [cursor=pointer]:
              - /url: /routes?view=bins
          - generic [ref=f7e172]:
            - strong [ref=f7e173]: DEL-M5-01 · Bin delivery
            - generic [ref=f7e174]: DMP-L01 · Planned · 12:00–15:00
          - link "Review exceptions and follow-up owners" [ref=f7e175] [cursor=pointer]:
            - /url: /attention
        - generic [ref=f7e176]:
          - heading "Handover review" [level=2] [ref=f7e177]
          - generic [ref=f7e178]:
            - generic [ref=f7e179]:
              - term [ref=f7e180]: Originals still owed
              - definition [ref=f7e181]: "2"
            - generic [ref=f7e182]:
              - term [ref=f7e183]: Temporary retrievals
              - definition [ref=f7e184]: "1"
            - generic [ref=f7e185]:
              - term [ref=f7e186]: Pending driver actions
              - definition [ref=f7e187]: "0"
            - generic [ref=f7e188]:
              - term [ref=f7e189]: Open critical exceptions
              - definition [ref=f7e190]: "2"
          - generic [ref=f7e191]:
            - generic [ref=f7e192]: Handover note (required)
            - textbox "Handover note (required)" [ref=f7e193]: Fuel40/38 variance remains open for source investigation
          - button "Review and record handover" [ref=f7e195] [cursor=pointer]
          - paragraph [ref=f7e196]: Reviewing the day leaves unfinished work open. This is a local mock operational review, not an accounting close.
  - dialog "Confirm handover review" [ref=f7e197]:
    - generic [ref=f7e198]:
      - heading "Confirm handover review" [level=2] [ref=f7e199]
      - button "Close dialog" [ref=f7e200] [cursor=pointer]
    - paragraph [ref=f7e203]: 3 incomplete collections · 2 original returns · 1 temporary retrievals · 2 critical exceptions · 0 pending actions
    - paragraph [ref=f7e204]: Fuel40/38 variance remains open for source investigation
    - generic [ref=f7e205]:
      - checkbox "I reviewed the listed unfinished work, follow-up actions and pending confirmations." [checked] [active] [ref=f7e206]
      - text: I reviewed the listed unfinished work, follow-up actions and pending confirmations.
    - paragraph [ref=f7e207]: No collection, physical obligation or pending action will be marked complete.
    - generic [ref=f7e208]:
      - button "Refresh review" [ref=f7e209] [cursor=pointer]
      - button "Record handover" [ref=f7e210] [cursor=pointer]
```

# Test source

```ts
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
  778 |         await page.evaluate(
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
> 848 |     .click();
      |      ^ Error: locator.click: Test timeout of 60000ms exceeded.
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
  879 |   await expect(
  880 |     page.getByRole("region", { name: "Fuel request table", exact: true }),
  881 |   ).toContainText("FI-B11-8");
  882 |   await expect(
  883 |     page.getByRole("region", { name: "Fuel request table", exact: true }),
  884 |   ).not.toContainText("FI-B11-12");
  885 |   await page
  886 |     .getByLabel("Fuel request status filter", { exact: true })
  887 |     .selectOption("pending");
  888 |   await expect(
  889 |     page.getByText("No matching fuel request.", { exact: true }),
  890 |   ).toBeVisible();
  891 |   expect(await state(page)).toEqual(before);
  892 | });
  893 | 
```