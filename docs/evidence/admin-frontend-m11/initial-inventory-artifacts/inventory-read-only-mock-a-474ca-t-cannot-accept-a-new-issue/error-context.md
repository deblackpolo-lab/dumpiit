# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: inventory.spec.ts >> read-only mock access can inspect inventory but cannot accept a new issue
- Location: e2e\inventory.spec.ts:599:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByLabel('Mock permission profile')
    - locator resolved to <select id="mock-profile">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    82 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms
    - waiting for element to be visible and enabled
  - element was detached from the DOM, retrying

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
        - link "Expenses & purchasing" [ref=e76] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=e80] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=e84]:
        - paragraph [ref=e85]: Inventory & fuel
        - link "Stock & assets" [ref=e86] [cursor=pointer]:
          - /url: /stock
        - generic "Office fuel — not implemented in this milestone" [ref=e90]:
          - button "Office fuel" [disabled] [ref=e91]:
            - generic [aria-hidden] [ref=e93]: —
      - generic [ref=e94]:
        - paragraph [ref=e95]: Administration
        - generic "Support & settings — not implemented in this milestone" [ref=e96]:
          - button "Support & settings" [disabled] [ref=e97]:
            - generic [aria-hidden] [ref=e99]: —
    - generic [ref=e100]:
      - paragraph [ref=e101]: Other modules unavailable
      - button "Super Admin" [ref=e102] [cursor=pointer]
  - banner [ref=e104]:
    - search [ref=e105]:
      - generic [ref=e106]: Search bookings
      - textbox "Search bookings" [ref=e107]:
        - /placeholder: Search bookings…
      - generic [ref=e108]: Ctrl K
    - generic [ref=e109]: Mock workspace
    - button "Notifications" [ref=e110] [cursor=pointer]
    - button "Super Admin" [ref=e113] [cursor=pointer]
  - main [ref=e114]:
    - generic [ref=e116]:
      - heading "Stock movement ledger" [level=1] [ref=e117]
      - paragraph [ref=e118]: 18 Feb · Spintex / Baatsona · Updated 10:40
    - navigation "Inventory navigation" [ref=e119]:
      - link "Stock" [ref=e120] [cursor=pointer]:
        - /url: /stock
      - link "Movements" [ref=e121] [cursor=pointer]:
        - /url: /stock-movements
      - link "Stock count" [ref=e122] [cursor=pointer]:
        - /url: /stock-counts
      - link "Assets" [ref=e123] [cursor=pointer]:
        - /url: /assets
      - link "Losses & damage" [ref=e124] [cursor=pointer]:
        - /url: /incidents
    - generic [ref=e125]:
      - generic [ref=e126]:
        - text: Find movement or source
        - textbox "Find movement or source" [ref=e127]
      - generic [ref=e128]:
        - text: Ledger movement filter
        - combobox "Ledger movement filter" [ref=e129] [cursor=pointer]:
          - option "All types" [selected]
          - option "Opening"
          - option "Receipt"
          - option "Issue"
          - option "Return"
          - option "Transfer"
          - option "Correction"
          - option "Historical write-off"
    - button "New stock movement" [ref=e130] [cursor=pointer]
    - generic [ref=e131]:
      - heading "Stock movement draft" [level=2] [ref=e132]
      - generic [ref=e133]:
        - text: Movement reference
        - textbox "Movement reference" [ref=e134]: MOVE-4688778b-c9a1-4d88-ae3d-ae1365c752f1
      - generic [ref=e135]:
        - text: Movement type
        - combobox "Movement type" [ref=e136] [cursor=pointer]:
          - option "Issue" [selected]
          - option "Return"
          - option "Transfer"
      - generic [ref=e137]:
        - text: Movement item
        - combobox "Movement item" [ref=e138] [cursor=pointer]:
          - option "Washing detergent · DET-001" [selected]
          - option "Bin liners · LIN-001"
          - option "Disposable work gloves · PPE-002"
          - option "Cleaning cloths · CLN-003"
      - generic [ref=e139]:
        - text: Movement quantity (whole units)
        - textbox "Movement quantity (whole units)" [ref=e140]: "4"
      - generic [ref=e141]:
        - text: Movement unit
        - combobox "Movement unit" [ref=e142] [cursor=pointer]:
          - option "containers" [selected]
          - option "rolls"
          - option "pairs"
          - option "packs"
          - option "pieces"
          - option "bins"
      - generic [ref=e143]:
        - text: Movement source location
        - combobox "Movement source location" [ref=e144] [cursor=pointer]:
          - option "Office stores" [selected]
          - option "Wash depot"
          - option "Company-bin identity intake"
      - generic [ref=e145]:
        - text: Movement employee
        - combobox "Movement employee" [ref=e146] [cursor=pointer]:
          - option "Select canonical employee"
          - option "EMP-007 · Yaw Owusu"
          - option "EMP-008 · Kwame Adu"
          - option "EMP-DEMO-011 · Abena Ofori" [selected]
          - option "EMP-DEMO-012 · Kwesi Asare"
          - option "EMP-DEMO-013 · Esi Boateng"
          - option "EMP-DEMO-014 · Akosua Nyarko Mensah-Adjei"
          - option "EMP-DEMO-015 · Kojo Opoku"
      - generic [ref=e147]:
        - text: Operational work source
        - combobox "Operational work source" [ref=e148] [cursor=pointer]:
          - option "COL-M5-01"
          - option "COL-M5-04"
          - option "COL-B01-03" [selected]
          - option "COL-B01-04"
          - option "COL-B01-05"
          - option "PAY-B01-06"
          - option "COL-SUB-AMA01"
          - option "COL-SUB-AMA02"
          - option "COL-SUB-AMA03"
      - generic [ref=e149]:
        - text: Returned or issued condition
        - combobox "Returned or issued condition" [ref=e150] [cursor=pointer]:
          - option "Usable" [selected]
          - option "Unverified"
          - option "Damaged"
      - generic [ref=e151]:
        - text: Movement supporting evidence
        - textbox "Movement supporting evidence" [ref=e152]
      - generic [ref=e153]:
        - text: Movement reason
        - textbox "Movement reason" [ref=e154]
      - button "Review pending movement" [ref=e155] [cursor=pointer]
      - paragraph [ref=e156]: Pending movements have no quantity effect. An issue records employee custody, not measured consumption.
    - group [ref=e157]:
      - generic "Associate an existing accepted receipt" [ref=e158]
      - option "Select a received line" [selected]
      - option "PO-BIN-DEMO-01 · Medium reusable bins · bins"
      - option "DET-001 · containers" [selected]
      - option "LIN-001 · rolls"
      - option "PPE-002 · pairs"
      - option "CLN-003 · packs"
      - option "BIN-INTAKE · bins"
      - option "Office stores" [selected]
      - option "Wash depot"
      - option "Company-bin identity intake"
    - paragraph [ref=e159]: Scroll horizontally for more columns.
    - region "Accepted stock movements" [ref=e160]:
      - table [ref=e161]:
        - rowgroup [ref=e162]:
          - row [ref=e163]:
            - columnheader "Movement / item" [ref=e164]
            - columnheader "Type / source" [ref=e165]
            - columnheader "From → to" [ref=e166]
            - columnheader "Quantity / unit" [ref=e167]
            - columnheader "Actor / time" [ref=e168]
        - rowgroup [ref=e169]:
          - row [ref=e170]:
            - cell [ref=e171]:
              - text: OPEN-B10-DET-01
              - paragraph [ref=e172]:
                - link "DET-001" [ref=e173] [cursor=pointer]:
                  - /url: /stock/DET-001
            - cell [ref=e174]:
              - text: Opening
              - paragraph [ref=e175]: Configured B10 opening12
              - paragraph [ref=e176]: Original physical-unit study; no new financial posting
            - cell "Source receipt / opening → ST-OF" [ref=e177]
            - cell "12 containers" [ref=e178]
            - cell [ref=e179]:
              - text: B10 retained synthetic source
              - paragraph [ref=e180]: 2027-02-17T09:00:00Z
          - row [ref=e181]:
            - cell [ref=e182]:
              - text: GRN-DET-HIST-01
              - paragraph [ref=e183]:
                - link "DET-001" [ref=e184] [cursor=pointer]:
                  - /url: /stock/DET-001
            - cell [ref=e185]:
              - text: Receipt
              - paragraph [ref=e186]: PO-DET-DEMO-01 · retained B10 reference, not an A45 order
              - paragraph [ref=e187]: Original physical-unit study; no new financial posting
            - cell "Source receipt / opening → ST-OF" [ref=e188]
            - cell "8 containers" [ref=e189]
            - cell [ref=e190]:
              - text: B10 retained synthetic source
              - paragraph [ref=e191]: 2027-02-17T09:00:00Z
          - row [ref=e192]:
            - cell [ref=e193]:
              - text: OPEN-LIN-OFFICE
              - paragraph [ref=e194]:
                - link "LIN-001" [ref=e195] [cursor=pointer]:
                  - /url: /stock/LIN-001
            - cell [ref=e196]:
              - text: Opening
              - paragraph [ref=e197]: B10 count-study split; company total120
              - paragraph [ref=e198]: Original physical-unit study; no new financial posting
            - cell "Source receipt / opening → ST-OF" [ref=e199]
            - cell "40 rolls" [ref=e200]
            - cell [ref=e201]:
              - text: B10 retained synthetic source
              - paragraph [ref=e202]: 2027-02-17T09:00:00Z
          - row [ref=e203]:
            - cell [ref=e204]:
              - text: OPEN-LIN-DEPOT
              - paragraph [ref=e205]:
                - link "LIN-001" [ref=e206] [cursor=pointer]:
                  - /url: /stock/LIN-001
            - cell [ref=e207]:
              - text: Opening
              - paragraph [ref=e208]: B10 company total120; depot portion80
              - paragraph [ref=e209]: Original physical-unit study; no new financial posting
            - cell "Source receipt / opening → ST-DEP" [ref=e210]
            - cell "80 rolls" [ref=e211]
            - cell [ref=e212]:
              - text: B10 retained synthetic source
              - paragraph [ref=e213]: 2027-02-17T09:00:00Z
          - row [ref=e214]:
            - cell [ref=e215]:
              - text: GRN-PPE-HIST-01
              - paragraph [ref=e216]:
                - link "PPE-002" [ref=e217] [cursor=pointer]:
                  - /url: /stock/PPE-002
            - cell [ref=e218]:
              - text: Receipt
              - paragraph [ref=e219]: B10 retained received10
              - paragraph [ref=e220]: Original physical-unit study; no new financial posting
            - cell "Source receipt / opening → ST-OF" [ref=e221]
            - cell "10 pairs" [ref=e222]
            - cell [ref=e223]:
              - text: B10 retained synthetic source
              - paragraph [ref=e224]: 2027-02-17T09:00:00Z
          - row [ref=e225]:
            - cell [ref=e226]:
              - text: ISS-PPE-HIST-01
              - paragraph [ref=e227]:
                - link "PPE-002" [ref=e228] [cursor=pointer]:
                  - /url: /stock/PPE-002
            - cell [ref=e229]:
              - text: Issue
              - paragraph [ref=e230]: B10 retained issue8
              - paragraph [ref=e231]: Original physical-unit study; no new financial posting
            - cell "ST-OF → Issued / physical correction" [ref=e232]
            - cell "8 pairs" [ref=e233]
            - cell [ref=e234]:
              - text: B10 retained synthetic source
              - paragraph [ref=e235]: 2027-02-17T09:00:00Z
          - row [ref=e236]:
            - cell [ref=e237]:
              - text: WO-PPE-HIST-01
              - paragraph [ref=e238]:
                - link "PPE-002" [ref=e239] [cursor=pointer]:
                  - /url: /stock/PPE-002
            - cell [ref=e240]:
              - text: Historical write-off
              - paragraph [ref=e241]: Existing B10 authorised physical write-off; no new financial recognition
              - paragraph [ref=e242]: Original physical-unit study; no new financial posting
            - cell "ST-OF → Issued / physical correction" [ref=e243]
            - cell "2 pairs" [ref=e244]
            - cell [ref=e245]:
              - text: B10 retained synthetic source
              - paragraph [ref=e246]: 2027-02-17T09:00:00Z
          - row [ref=e247]:
            - cell [ref=e248]:
              - text: OPEN-CLN-003
              - paragraph [ref=e249]:
                - link "CLN-003" [ref=e250] [cursor=pointer]:
                  - /url: /stock/CLN-003
            - cell [ref=e251]:
              - text: Opening
              - paragraph [ref=e252]: Configured B10 opening3
              - paragraph [ref=e253]: Original physical-unit study; no new financial posting
            - cell "Source receipt / opening → ST-DEP" [ref=e254]
            - cell "3 packs" [ref=e255]
            - cell [ref=e256]:
              - text: B10 retained synthetic source
              - paragraph [ref=e257]: 2027-02-17T09:00:00Z
          - row [ref=e258]:
            - cell [ref=e259]:
              - text: A45:GR-BIN-DEMO-01:BIN-01
              - paragraph [ref=e260]:
                - link "BIN-INTAKE" [ref=e261] [cursor=pointer]:
                  - /url: /stock/BIN-INTAKE
            - cell [ref=e262]:
              - text: Receipt
              - paragraph [ref=e263]: GR-BIN-DEMO-01 · PO-BIN-DEMO-01 · DELIVERY-BIN-01
              - paragraph [ref=e264]: "Historical B08 inspected receipt: 60 accepted; future inventory availability not assessed"
            - cell "Source receipt / opening → ST-BIN" [ref=e265]
            - cell "60 bins" [ref=e266]
            - cell [ref=e267]:
              - text: Retained A45 source
              - paragraph [ref=e268]: Historical accepted receipt · time unverified
    - heading "Inventory source history" [level=2] [ref=e270]
```

# Test source

```ts
  504 |   await accept(page);
  505 |   expect(stockBalance(await state(page), "NEW-OFFICE-ITEM").recorded).toBe(0);
  506 |   await page.getByLabel("Stock item identity", { exact: true }).fill("det001");
  507 |   await page
  508 |     .getByRole("button", { name: "Review item changes", exact: true })
  509 |     .click();
  510 |   await expect(page.getByRole("alert")).toContainText(
  511 |     "Duplicate item identity",
  512 |   );
  513 |   await shot(page, "A50-duplicate-item-rejected.png");
  514 |   await back(page);
  515 |   await page.goto("/stock/DET-001");
  516 |   await page
  517 |     .getByRole("button", { name: "Stock settings", exact: true })
  518 |     .click();
  519 |   await page
  520 |     .getByLabel("Low-stock threshold (blank means unset)", { exact: true })
  521 |     .fill("5");
  522 |   await page
  523 |     .getByLabel("Item change reason", { exact: true })
  524 |     .fill("Specific synthetic low-stock threshold");
  525 |   await page
  526 |     .getByRole("button", { name: "Review item changes", exact: true })
  527 |     .click();
  528 |   await accept(page);
  529 |   await page.reload();
  530 |   expect(
  531 |     inventoryRecords(await state(page)).items.find((i) => i.id === "DET-001")!
  532 |       .threshold,
  533 |   ).toBe(5);
  534 | });
  535 | test("equipment draft cannot duplicate a canonical bin, infer receipt or become available from a purchase reference", async ({
  536 |   page,
  537 | }) => {
  538 |   await page.goto("/assets");
  539 |   await page
  540 |     .getByRole("button", { name: "Register equipment draft", exact: true })
  541 |     .click();
  542 |   await page.getByLabel("Equipment identity", { exact: true }).fill("DMP-M01");
  543 |   await page
  544 |     .getByLabel("Equipment name", { exact: true })
  545 |     .fill("Synthetic equipment draft");
  546 |   await page
  547 |     .getByLabel("Equipment acquisition source", { exact: true })
  548 |     .fill("Proposed purchase only");
  549 |   await page
  550 |     .getByLabel("Equipment draft reason", { exact: true })
  551 |     .fill("No receipt or assignment inferred");
  552 |   await page
  553 |     .getByRole("button", { name: "Review equipment draft", exact: true })
  554 |     .click();
  555 |   await expect(page.getByRole("alert")).toContainText(
  556 |     "unique equipment identity",
  557 |   );
  558 |   await back(page);
  559 |   await page
  560 |     .getByLabel("Equipment identity", { exact: true })
  561 |     .fill("EQ-NEW-01");
  562 |   await page
  563 |     .getByRole("button", { name: "Review equipment draft", exact: true })
  564 |     .click();
  565 |   await accept(page);
  566 |   expect(
  567 |     companyAssets(await state(page)).find((a) => a.id === "EQ-NEW-01")!
  568 |       .available,
  569 |   ).toBe(false);
  570 |   await page.goto("/assets?asset=EQ-NEW-01");
  571 |   await shot(page, "A54-equipment-draft-not-received.png");
  572 | });
  573 | test("failed save leaves source stock untouched; same reviewed movement retries once", async ({
  574 |   page,
  575 | }) => {
  576 |   await proposal(page, "FAILED-ISS");
  577 |   await accept(page);
  578 |   await page.locator(".account-button").click();
  579 |   await page.getByLabel("Fail next mock save").check();
  580 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  581 |   await outcome(page, "FAILED-ISS");
  582 |   await page
  583 |     .getByLabel(
  584 |       "I reviewed this synthetic inventory action and its separate effects",
  585 |     )
  586 |     .check();
  587 |   await page
  588 |     .getByRole("button", { name: "Accept inventory change", exact: true })
  589 |     .click();
  590 |   await expect(page.getByRole("alert")).toContainText("save failed");
  591 |   expect(stockBalance(await state(page), "DET-001").recorded).toBe(20);
  592 |   await shot(page, "A52-failed-save-retains-stock20.png");
  593 |   await page
  594 |     .getByRole("button", { name: "Accept inventory change", exact: true })
  595 |     .click();
  596 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  597 |   expect(stockBalance(await state(page), "DET-001").recorded).toBe(16);
  598 | });
  599 | test("read-only mock access can inspect inventory but cannot accept a new issue", async ({
  600 |   page,
  601 | }) => {
  602 |   await page.goto("/stock-movements?new=Issue");
  603 |   await page.locator(".account-button").click();
> 604 |   await page.getByLabel("Mock permission profile").selectOption("readonly");
      |                                                    ^ Error: locator.selectOption: Test timeout of 60000ms exceeded.
  605 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  606 |   await page
  607 |     .getByLabel("Movement reference", { exact: true })
  608 |     .fill("READONLY-ISS");
  609 |   await page
  610 |     .getByLabel("Movement supporting evidence", { exact: true })
  611 |     .fill("READONLY-SOURCE");
  612 |   await page
  613 |     .getByLabel("Movement reason", { exact: true })
  614 |     .fill("Permission-aware operation");
  615 |   await page
  616 |     .getByRole("button", { name: "Review pending movement", exact: true })
  617 |     .click();
  618 |   await expect(page.getByRole("alert")).toContainText("Restricted action");
  619 |   await expect(
  620 |     page.getByRole("button", { name: "Accept inventory change", exact: true }),
  621 |   ).toBeDisabled();
  622 |   expect(stockBalance(await state(page), "DET-001").recorded).toBe(20);
  623 |   await shot(page, "A52-read-only-movement-denied.png");
  624 | });
  625 | test("J: schema8 hydration writes nothing, action saves9, refresh retains shared stock and confirmed reset restores all fixtures", async ({
  626 |   page,
  627 | }) => {
  628 |   const old = legacySnapshot(seedBusiness(), 8),
  629 |     raw = JSON.stringify({
  630 |       version: 8,
  631 |       dataset: "dumpiit-synthetic-demo",
  632 |       business: old,
  633 |     });
  634 |   await page.addInitScript(
  635 |     ({ key, raw }) => {
  636 |       if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  637 |     },
  638 |     { key, raw },
  639 |   );
  640 |   await page.goto("/stock");
  641 |   expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(raw);
  642 |   await issue(page, "PERSISTED-ISS");
  643 |   const s = await state(page);
  644 |   for (const k of [
  645 |     "bookings",
  646 |     "financialEvents",
  647 |     "purchasingEvents",
  648 |     "treasuryEvents",
  649 |     "binMovements",
  650 |     "vehicles",
  651 |     "entitlements",
  652 |   ] as const)
  653 |     expect(s[k]).toEqual(old[k]);
  654 |   expect(
  655 |     await page.evaluate(
  656 |       (k) => JSON.parse(localStorage.getItem(k)!).version,
  657 |       key,
  658 |     ),
  659 |   ).toBe(9);
  660 |   await page.reload();
  661 |   expect(stockBalance(await state(page), "DET-001").recorded).toBe(16);
  662 |   const saved = await page.evaluate((k) => localStorage.getItem(k), key);
  663 |   await page.locator(".account-button").click();
  664 |   await page
  665 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  666 |     .click();
  667 |   await page
  668 |     .getByRole("button", { name: "Keep local work", exact: true })
  669 |     .click();
  670 |   expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(saved);
  671 |   await page.locator(".account-button").click();
  672 |   await page
  673 |     .getByRole("button", { name: "Reset Demo Data", exact: true })
  674 |     .click();
  675 |   await page
  676 |     .getByRole("button", { name: "Confirm Reset Demo Data", exact: true })
  677 |     .click();
  678 |   expect(await state(page)).toEqual(seedBusiness());
  679 | });
  680 | test("filters use item/category/location and actual movement type; empty states are honest", async ({
  681 |   page,
  682 | }) => {
  683 |   await page.goto("/stock");
  684 |   await page
  685 |     .getByLabel("Stock category filter", { exact: true })
  686 |     .selectOption("Washing supplies");
  687 |   await expect(page.locator("tbody tr")).toHaveCount(1);
  688 |   await page
  689 |     .getByLabel("Stock location filter", { exact: true })
  690 |     .selectOption("ST-DEP");
  691 |   await expect(page.locator("tbody tr").locator("td").nth(2)).toHaveText("0");
  692 |   await page
  693 |     .getByLabel("Find stock item", { exact: true })
  694 |     .fill("No such stock");
  695 |   await expect(
  696 |     page.getByText("No matching stock items.", { exact: true }),
  697 |   ).toBeVisible();
  698 |   await page.goto("/stock-movements");
  699 |   await page
  700 |     .getByLabel("Ledger movement filter", { exact: true })
  701 |     .selectOption("Historical write-off");
  702 |   await expect(
  703 |     page
  704 |       .getByRole("region", { name: "Accepted stock movements", exact: true })
```