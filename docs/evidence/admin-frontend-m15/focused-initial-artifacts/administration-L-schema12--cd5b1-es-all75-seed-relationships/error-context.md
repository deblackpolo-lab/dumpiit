# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: administration.spec.ts >> L: schema12 rich sources hydrate without write, accepted configuration saves13 and confirmed reset restores all75 seed relationships
- Location: e2e\administration.spec.ts:875:1

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.click: Test timeout of 120000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Cancel', exact: true })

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
      - generic [ref=f1e123]:
        - generic [ref=f1e125]:
          - heading "Settings and policy configuration" [level=1] [ref=f1e126]
          - paragraph [ref=f1e127]: 19 Feb · Spintex / Baatsona · Updated 10:40
        - navigation "Administration navigation" [ref=f1e128]:
          - link "Access" [ref=f1e129] [cursor=pointer]:
            - /url: /roles
          - link "Audit" [ref=f1e130] [cursor=pointer]:
            - /url: /audit
          - link "Settings" [ref=f1e131] [cursor=pointer]:
            - /url: /settings
          - link "Imports" [ref=f1e132] [cursor=pointer]:
            - /url: /imports
          - link "Recovery" [ref=f1e133] [cursor=pointer]:
            - /url: /system-recovery
          - link "Media cleanup" [ref=f1e134] [cursor=pointer]:
            - /url: /media-cleanup
        - paragraph [ref=f1e135]: Synthetic administration fixtures · 19 February 2027. Client mock controls; server enforcement remains later work.
        - generic [ref=f1e136]:
          - heading "Business configuration" [level=2] [ref=f1e137]
          - generic [ref=f1e138]:
            - generic [ref=f1e139]:
              - term [ref=f1e140]: Business
              - definition [ref=f1e141]: Dumpiit · synthetic business record
            - generic [ref=f1e142]:
              - term [ref=f1e143]: Support email
              - definition [ref=f1e144]: support@example.test
            - generic [ref=f1e145]:
              - term [ref=f1e146]: Revision
              - definition [ref=f1e147]: "1"
            - generic [ref=f1e148]:
              - term [ref=f1e149]: Currency
              - definition [ref=f1e150]: Ghana cedi · GHS · unchanged
            - generic [ref=f1e151]:
              - term [ref=f1e152]: Timezone
              - definition [ref=f1e153]: Africa/Accra proposed; active app clock remains UTC
            - generic [ref=f1e154]:
              - term [ref=f1e155]: Service hierarchy
              - definition [ref=f1e156]: Spintex / Baatsona · existing canonical area
            - generic [ref=f1e157]:
              - term [ref=f1e158]: Notification preferences
              - definition [ref=f1e159]:
                - link "Open existing templates and communication controls" [ref=f1e160] [cursor=pointer]:
                  - /url: /notifications?tab=templates
          - button "Propose configuration change" [ref=f1e161] [cursor=pointer]
        - generic [ref=f1e162]:
          - link "Service areas" [ref=f1e163] [cursor=pointer]:
            - /url: /areas
          - link "Working calendars" [ref=f1e164] [cursor=pointer]:
            - /url: /calendar
          - link "Automatic pricing and packages" [ref=f1e165] [cursor=pointer]:
            - /url: /catalogue
          - link "Staff access" [ref=f1e166] [cursor=pointer]:
            - /url: /roles
        - generic [ref=f1e167]:
          - heading "Confirmed boundaries" [level=2] [ref=f1e168]
          - paragraph [ref=f1e169]: GHS; four monthly collections; internally assigned Drivers; company-owned bins; independent collection, washing, original return and temporary retrieval; included temporary-bin rubbish; completion-triggered pickup-media cleanup.
          - paragraph [ref=f1e170]: Existing paid prices, dates, entitlements, salaries, financial history and physical custody cannot be changed here. Area/calendar/pricing settings stay in their owning modules.
        - generic [ref=f1e171]:
          - heading "Unresolved policies" [level=2] [ref=f1e172]
          - generic [ref=f1e173]:
            - generic [ref=f1e174]:
              - term [ref=f1e175]: O1 Billing and entitlement attribution
              - definition [ref=f1e176]: Unresolved; proposals are not active company rules
            - generic [ref=f1e177]:
              - term [ref=f1e178]: O2 Bin/deposit/damage terms
              - definition [ref=f1e179]: Unresolved; proposals are not active company rules
            - generic [ref=f1e180]:
              - term [ref=f1e181]: O3 Recovery/cancellation/refund remedies
              - definition [ref=f1e182]: Unresolved; proposals are not active company rules
            - generic [ref=f1e183]:
              - term [ref=f1e184]: O4 Materials, vehicles, capacity/windows
              - definition [ref=f1e185]: Unresolved; proposals are not active company rules
            - generic [ref=f1e186]:
              - term [ref=f1e187]: O5 Washing and separate returns
              - definition [ref=f1e188]: Unresolved; proposals are not active company rules
            - generic [ref=f1e189]:
              - term [ref=f1e190]: O6 Payments/renewal authority
              - definition [ref=f1e191]: Unresolved; proposals are not active company rules
            - generic [ref=f1e192]:
              - term [ref=f1e193]: O7 Openings, recognition, costing/allocation
              - definition [ref=f1e194]: Unresolved; proposals are not active company rules
            - generic [ref=f1e195]:
              - term [ref=f1e196]: O8 Offline authority and cache finalisation
              - definition [ref=f1e197]: Unresolved; proposals are not active company rules
        - generic [ref=f1e198]:
          - heading "Configuration revision history" [level=2] [ref=f1e199]
          - paragraph [ref=f1e200]: v1 · support@example.test · retained synthetic baseline
          - generic [ref=f1e201]:
            - strong [ref=f1e202]: CFG-MIGRATION-UI · Support email · Proposed; not active
            - generic [ref=f1e203]: office.support@example.test · 2027-02-19T14:00:19.000Z · staff@example.test
            - paragraph [ref=f1e204]: Contact display only. Existing messages, dates, prices, permissions and obligations retained.
            - generic [ref=f1e205]:
              - button "Review acceptance CFG-MIGRATION-UI" [ref=f1e206] [cursor=pointer]
              - button "Review rejection CFG-MIGRATION-UI" [ref=f1e207] [cursor=pointer]
              - link "Original proposal audit" [ref=f1e208] [cursor=pointer]:
                - /url: /audit?event=497a5b3a-c7b8-4b89-984a-391267d83a8a
  - dialog "Restore synthetic seed?" [ref=f1e209]:
    - generic [ref=f1e210]:
      - heading "Restore synthetic seed?" [level=2] [ref=f1e211]
      - button "Close dialog" [active] [ref=f1e212] [cursor=pointer]
    - paragraph [ref=f1e215]: This replaces browser-saved synthetic assignments, progress, investigations, area/calendar configuration, handover reviews, catalogue, plans and pricing with the original seed. Unsaved drafts are cleared too.
    - generic [ref=f1e216]:
      - button "Keep local work" [ref=f1e217] [cursor=pointer]
      - button "Confirm Reset Demo Data" [ref=f1e218] [cursor=pointer]
```

# Test source

```ts
  808 |   await accept(page);
  809 |   await expect(page).toHaveURL(/TEST-ALL-ACKS/);
  810 |   await startCleanup(page);
  811 |   for (const target of [
  812 |     "Original storage",
  813 |     "Derivative copies",
  814 |     "Device cache",
  815 |   ])
  816 |     await ackCleanup(page, target);
  817 |   expect(mediaTasks(await state(page)).find((t) => t.study)?.state).toBe(
  818 |     "Completed with evidence",
  819 |   );
  820 |   expect(
  821 |     mediaTasks(await state(page)).find((t) => t.id === "CLEANUP:COL-M5-01")
  822 |       ?.state,
  823 |   ).toBe("Queued");
  824 |   await shot(page, "A75-isolated-all-acknowledgements-complete.png");
  825 |   await page.getByLabel("Late media reference only").fill("LATE-UI-REJECTED");
  826 |   await page
  827 |     .getByRole("button", { name: "Review synthetic late upload", exact: true })
  828 |     .click();
  829 |   await accept(page);
  830 |   await page.getByLabel("Late media reference only").fill("LATE-UI-QUARANTINE");
  831 |   await page.getByLabel("Late upload disposition").selectOption("Quarantined");
  832 |   await page
  833 |     .getByRole("button", { name: "Review synthetic late upload", exact: true })
  834 |     .click();
  835 |   await accept(page);
  836 |   expect(mediaTasks(await state(page)).find((t) => t.study)?.state).toBe(
  837 |     "Conflict requiring review",
  838 |   );
  839 |   await shot(page, "A75-late-upload-quarantine-no-visible-asset.png");
  840 |   await page
  841 |     .getByLabel("Cleanup acknowledgement evidence")
  842 |     .fill("TEST-CLEANUP:UI-QUARANTINE");
  843 |   await page
  844 |     .getByRole("button", {
  845 |       name: "Review quarantine cleanup LATE-UI-QUARANTINE",
  846 |       exact: true,
  847 |     })
  848 |     .click();
  849 |   await accept(page);
  850 |   await expect(
  851 |     page.locator("main img,main video,main audio,main a[download]"),
  852 |   ).toHaveCount(0);
  853 |   expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  854 | });
  855 | test("K: read-only cleanup can inspect metadata but cannot start, retry, acknowledge or load successful fixtures", async ({
  856 |   page,
  857 | }) => {
  858 |   await load(page);
  859 |   await page.goto("/media-cleanup");
  860 |   const before = await state(page);
  861 |   await profile(page, "read-only");
  862 |   await page.reload();
  863 |   for (const name of [
  864 |     "Review start cleanup",
  865 |     "Review cleanup retry",
  866 |     "Review Acknowledged acknowledgement",
  867 |     "Load isolated all-acknowledgements study",
  868 |   ])
  869 |     await expect(
  870 |       page.getByRole("button", { name, exact: true }),
  871 |     ).toBeDisabled();
  872 |   expect(await state(page)).toEqual(before);
  873 |   await shot(page, "A75-read-only-sensitive-cleanup-disabled.png");
  874 | });
  875 | test("L: schema12 rich sources hydrate without write, accepted configuration saves13 and confirmed reset restores all75 seed relationships", async ({
  876 |   page,
  877 | }) => {
  878 |   const fixture = supportMigrationFixture(),
  879 |     old = legacySnapshot(fixture, 12),
  880 |     raw = JSON.stringify({
  881 |       version: 12,
  882 |       dataset: "dumpiit-synthetic-demo",
  883 |       business: old,
  884 |     });
  885 |   await rawLoad(page, raw);
  886 |   await page.goto("/settings");
  887 |   expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  888 |   await contactProposal(page, "CFG-MIGRATION-UI");
  889 |   await accept(page);
  890 |   const saved = await state(page);
  891 |   for (const k of Object.keys(old) as (keyof BusinessState)[])
  892 |     if (!["revision", "acceptedIds", "activity"].includes(k))
  893 |       expect(saved[k], k).toEqual(old[k]);
  894 |   expect(
  895 |     await page.evaluate(
  896 |       (k) => JSON.parse(localStorage.getItem(k)!).version,
  897 |       key,
  898 |     ),
  899 |   ).toBe(13);
  900 |   await page.reload();
  901 |   await expect(card(page, "Configuration revision history")).toContainText(
  902 |     "CFG-MIGRATION-UI",
  903 |   );
  904 |   await page.locator(".account-button").click();
  905 |   await page
  906 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  907 |     .click();
> 908 |   await page.getByRole("button", { name: "Cancel", exact: true }).click();
      |                                                                   ^ Error: locator.click: Test timeout of 120000ms exceeded.
  909 |   expect(await state(page)).toEqual(saved);
  910 |   await page.locator(".account-button").click();
  911 |   await page
  912 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  913 |     .click();
  914 |   await page
  915 |     .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
  916 |     .click();
  917 |   expect(await state(page)).toEqual(seedBusiness());
  918 |   await shot(page, "A72-schema12-migration-and-confirmed-reset.png");
  919 | });
  920 | test("stale cross-tab administration review cannot overwrite an accepted contact source", async ({
  921 |   page,
  922 |   context,
  923 | }) => {
  924 |   await load(page);
  925 |   await page.goto("/settings");
  926 |   await contactProposal(page, "CFG-STALE-UI");
  927 |   const other = await context.newPage();
  928 |   await other.goto("/settings");
  929 |   await contactProposal(other, "CFG-OTHER-UI");
  930 |   await accept(other);
  931 |   const accepted = await state(other);
  932 |   await review(page).getByRole("checkbox").check();
  933 |   await review(page)
  934 |     .getByRole("button", { name: "Accept administration action", exact: true })
  935 |     .click();
  936 |   await expect(review(page).getByRole("alert")).toContainText(
  937 |     "save unavailable",
  938 |   );
  939 |   expect(await state(page)).toEqual(accepted);
  940 |   await shot(page, "A72-concurrent-review-no-overwrite.png");
  941 |   await other.close();
  942 | });
  943 | test("six final primaries at1024/390 keep actions readable and contain/scroll every wide source table", async ({
  944 |   page,
  945 | }) => {
  946 |   await load(page);
  947 |   for (const width of [1024, 390]) {
  948 |     await page.setViewportSize({ width, height: 900 });
  949 |     for (const [route, id, title, table] of [
  950 |       ["/roles", "A70", "Roles and permissions", "Staff access table"],
  951 |       ["/audit", "A71", "Audit history", "Audit events table"],
  952 |       ["/settings", "A72", "Settings and policy configuration", ""],
  953 |       ["/imports", "A73", "Imports and opening balances", ""],
  954 |       [
  955 |         "/system-recovery",
  956 |         "A74",
  957 |         "System recovery and background jobs",
  958 |         "Background jobs table",
  959 |       ],
  960 |       [
  961 |         "/media-cleanup",
  962 |         "A75",
  963 |         "Pickup-media deletion monitor",
  964 |         "Pickup cleanup table",
  965 |       ],
  966 |     ]) {
  967 |       await page.goto(route);
  968 |       await expect(
  969 |         page.getByRole("heading", { name: title, exact: true }),
  970 |       ).toBeVisible();
  971 |       expect(
  972 |         await page.evaluate(
  973 |           () => document.documentElement.scrollWidth <= innerWidth + 1,
  974 |         ),
  975 |       ).toBe(true);
  976 |       await shot(page, id + "-" + width + ".png");
  977 |       if (width === 390 && table) {
  978 |         const region = page.getByRole("region", { name: table, exact: true });
  979 |         await region.focus();
  980 |         await region.press("ArrowRight");
  981 |         await expect
  982 |           .poll(() => region.evaluate((e) => e.scrollLeft))
  983 |           .toBeGreaterThan(0);
  984 |         await region.evaluate((e) => (e.scrollLeft = e.scrollWidth));
  985 |         const box = await region.evaluate((e) => ({
  986 |           right: e.getBoundingClientRect().right,
  987 |           last: e
  988 |             .querySelector("tr:last-child td:last-child")!
  989 |             .getBoundingClientRect().right,
  990 |         }));
  991 |         expect(box.last).toBeLessThanOrEqual(box.right + 1);
  992 |         await page.screenshot({
  993 |           path: path.join(out, id + "-390-scrolled.png"),
  994 |         });
  995 |       }
  996 |     }
  997 |   }
  998 | });
  999 | 
```