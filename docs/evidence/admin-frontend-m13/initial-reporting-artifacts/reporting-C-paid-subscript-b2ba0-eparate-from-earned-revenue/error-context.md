# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: reporting.spec.ts >> C: paid subscription unknown amount, four entitlements and two fulfilled services remain separate from earned revenue
- Location: e2e\reporting.spec.ts:193:1

# Error details

```
Error: locator.check: Clicking the checkbox did not change its state
Call log:
  - waiting for getByLabel('Include undated source snapshots separately')
    - locator resolved to <input type="checkbox"/>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action
    - click action done
    - waiting for scheduled navigations to finish
    - navigations have finished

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
        - heading "Income and earned-revenue ledger" [level=1] [ref=e122]
        - paragraph [ref=e123]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
      - navigation "Financial reporting navigation" [ref=e124]:
        - link "Overview" [ref=e125] [cursor=pointer]:
          - /url: /financial-overview?includeUndated=true
        - link "Income" [ref=e126] [cursor=pointer]:
          - /url: /income-ledger?includeUndated=true
        - link "Adjustments" [ref=e127] [cursor=pointer]:
          - /url: /financial-adjustments?includeUndated=true
        - link "Profit & loss" [ref=e128] [cursor=pointer]:
          - /url: /profit-loss?includeUndated=true
        - link "Reports" [ref=e129] [cursor=pointer]:
          - /url: /reports?includeUndated=true
      - paragraph [ref=e130]: Synthetic sources · 2027-02-01 to 2027-02-28 · Recorded/provisional basis · O7 unresolved
      - generic [ref=e131]:
        - heading "Reporting period" [level=2] [ref=e132]
        - generic [ref=e133]:
          - generic [ref=e134]:
            - text: Reporting period preset
            - combobox "Reporting period preset" [ref=e135] [cursor=pointer]:
              - option "Custom" [selected]
              - option "Today"
              - option "This week"
              - option "This month"
              - option "This year"
              - option "Selected fixture day"
          - generic [ref=e136]:
            - text: Fixture day
            - textbox "Fixture day" [ref=e137]: 2027-02-19
          - generic [ref=e138]:
            - text: Report start date
            - textbox "Report start date" [ref=e139]: 2027-02-01
          - generic [ref=e140]:
            - text: Report end date
            - textbox "Report end date" [ref=e141]: 2027-02-28
        - generic [ref=e142]:
          - checkbox "Include undated source snapshots separately" [checked] [active] [ref=e143]
          - text: Include undated source snapshots separately
        - paragraph [ref=e144]: Today/week/month/year use the current clock. Future2027 fixtures retain their actual dates. Undated snapshots are not attributed to a transaction period.
      - generic [ref=e145]:
        - generic [ref=e146]:
          - text: Income source cohort
          - combobox "Income source cohort" [ref=e147] [cursor=pointer]:
            - option "All separately labelled cohorts" [selected]
            - option "Operational source"
            - option "B07 financial study"
        - generic [ref=e148]:
          - text: Income customer
          - combobox "Income customer" [ref=e149] [cursor=pointer]:
            - option "All customers" [selected]
            - option "Kofi Owusu"
            - option "Baatsona Clinic"
            - option "Adjoa Asare"
            - option "Kwesi Appiah"
            - option "Abena Addo"
            - option "Kojo Addy"
            - option "Ama Mensah"
            - option "Mensah Stores"
            - option "Esi Addo"
      - generic [ref=e150]:
        - heading "Receipt and recognition status" [level=2] [ref=e151]
        - paragraph [ref=e152]: Rows use their accepted receipt/initiation dates. Retained receipt snapshots and subscription coverage do not establish earned revenue. Missing amounts and dates remain explicit.
        - generic [ref=e153]:
          - generic [ref=e154]:
            - term [ref=e155]: Operational source · Customer cash receipt · Verified / paid
            - definition [ref=e156]:
              - generic [ref=e157]: GH₵40.00 known subtotal · 1 amounts unavailable · 3 source records
          - generic [ref=e158]:
            - term [ref=e159]: Operational source · Customer cash receipt · Partially refunded
            - definition [ref=e160]:
              - generic [ref=e161]: GH₵42.00 known subtotal · 1 source records
          - generic [ref=e162]:
            - term [ref=e163]: Operational source · Subscription cash receipt · Verified / paid
            - definition [ref=e164]:
              - generic [ref=e165]: Not calculated · 1 amounts unavailable · 1 source records
          - generic [ref=e166]:
            - term [ref=e167]: Operational source · Subscription cash receipt · Pending verification
            - definition [ref=e168]:
              - generic [ref=e169]: Not calculated · 1 amounts unavailable · 1 source records
          - generic [ref=e170]:
            - term [ref=e171]: B07 financial study · Customer cash receipt · Verified / paid
            - definition [ref=e172]:
              - generic [ref=e173]: GH₵100.00 known subtotal · 1 source records
          - generic [ref=e174]:
            - term [ref=e175]: B07 financial study · Customer cash receipt · Pending verification
            - definition [ref=e176]:
              - generic [ref=e177]: Not calculated · 2 amounts unavailable · 2 source records
          - generic [ref=e178]:
            - term [ref=e179]: B07 financial study · Customer cash receipt · Initiated
            - definition [ref=e180]:
              - generic [ref=e181]: Not calculated · 1 amounts unavailable · 1 source records
          - generic [ref=e182]:
            - term [ref=e183]: B07 financial study · Customer cash receipt · Failed
            - definition [ref=e184]:
              - generic [ref=e185]: Not calculated · 1 amounts unavailable · 1 source records
          - generic [ref=e186]:
            - term [ref=e187]: B07 financial study · Customer cash receipt · Verification unresolved
            - definition [ref=e188]:
              - generic [ref=e189]: Not calculated · 1 amounts unavailable · 1 source records
      - paragraph [ref=e190]: Scroll horizontally for more columns.
      - region "Income source ledger" [ref=e191]:
        - table [ref=e192]:
          - rowgroup [ref=e193]:
            - row [ref=e194]:
              - columnheader "Source / cohort" [ref=e195]
              - columnheader "Date / basis" [ref=e196]
              - columnheader "Category / status" [ref=e197]
              - columnheader "Recorded amount / unit" [ref=e198]
              - columnheader "Source evidence" [ref=e199]
          - rowgroup [ref=e200]:
            - row [ref=e201]:
              - cell [ref=e202]:
                - link "HISTORICAL-COL-M5-01" [ref=e203] [cursor=pointer]:
                  - /url: /payments/HISTORICAL-COL-M5-01
                - paragraph [ref=e204]: Operational source
                - text: CUS-B01-1
              - cell [ref=e205]:
                - text: Date not loaded
                - paragraph [ref=e206]: Accepted verification source time
              - cell [ref=e207]:
                - text: Customer cash receipt
                - paragraph [ref=e208]: Verified / paid
              - cell "Missing accepted amount" [ref=e209]:
                - text: Missing accepted amount
                - paragraph
              - cell [ref=e210]:
                - group [ref=e211]:
                  - generic "Source details" [ref=e212]
                - button "Inspect HISTORICAL-COL-M5-01" [ref=e213] [cursor=pointer]
            - row [ref=e214]:
              - cell [ref=e215]:
                - link "PAY-B01-03" [ref=e216] [cursor=pointer]:
                  - /url: /payments/PAY-B01-03
                - paragraph [ref=e217]: Operational source
                - text: CUS-B01-3
              - cell [ref=e218]:
                - text: 2027-02-15
                - paragraph [ref=e219]: Accepted verification source time
              - cell [ref=e220]:
                - text: Customer cash receipt
                - paragraph [ref=e221]: Partially refunded
              - cell [ref=e222]:
                - text: GH₵42.00
                - paragraph [ref=e223]: Confirmed
              - cell [ref=e224]:
                - group [ref=e225]:
                  - generic "Source details" [ref=e226]
                - button "Inspect PAY-B01-03" [ref=e227] [cursor=pointer]
            - row [ref=e228]:
              - cell [ref=e229]:
                - link "PAY-B01-04" [ref=e230] [cursor=pointer]:
                  - /url: /payments/PAY-B01-04
                - paragraph [ref=e231]: Operational source
                - text: CUS-B01-4
              - cell [ref=e232]:
                - text: 2027-02-15
                - paragraph [ref=e233]: Accepted verification source time
              - cell [ref=e234]:
                - text: Customer cash receipt
                - paragraph [ref=e235]: Verified / paid
              - cell [ref=e236]:
                - text: GH₵20.00
                - paragraph [ref=e237]: Confirmed
              - cell [ref=e238]:
                - group [ref=e239]:
                  - generic "Source details" [ref=e240]
                - button "Inspect PAY-B01-04" [ref=e241] [cursor=pointer]
            - row [ref=e242]:
              - cell [ref=e243]:
                - link "PAY-B01-06" [ref=e244] [cursor=pointer]:
                  - /url: /payments/PAY-B01-06
                - paragraph [ref=e245]: Operational source
                - text: CUS-B01-6
              - cell [ref=e246]:
                - text: 2027-02-15
                - paragraph [ref=e247]: Accepted verification source time
              - cell [ref=e248]:
                - text: Customer cash receipt
                - paragraph [ref=e249]: Verified / paid
              - cell [ref=e250]:
                - text: GH₵20.00
                - paragraph [ref=e251]: Confirmed
              - cell [ref=e252]:
                - group [ref=e253]:
                  - generic "Source details" [ref=e254]
                - button "Inspect PAY-B01-06" [ref=e255] [cursor=pointer]
            - row [ref=e256]:
              - cell [ref=e257]:
                - link "PAY-SUB-AMA01" [ref=e258] [cursor=pointer]:
                  - /url: /payments/PAY-SUB-AMA01
                - paragraph [ref=e259]: Operational source
                - text: CUS-AMA
              - cell [ref=e260]:
                - text: Date not loaded
                - paragraph [ref=e261]: Accepted verification source time
              - cell [ref=e262]:
                - text: Subscription cash receipt
                - paragraph [ref=e263]: Verified / paid
              - cell "Missing accepted amount" [ref=e264]:
                - text: Missing accepted amount
                - paragraph
              - cell [ref=e265]:
                - group [ref=e266]:
                  - generic "Source details" [ref=e267]
                - button "Inspect PAY-SUB-AMA01" [ref=e268] [cursor=pointer]
            - row [ref=e269]:
              - cell [ref=e270]:
                - link "PAY-REN-AMA01" [ref=e271] [cursor=pointer]:
                  - /url: /payments/PAY-REN-AMA01
                - paragraph [ref=e272]: Operational source
                - text: CUS-AMA
              - cell [ref=e273]:
                - text: Date not loaded
                - paragraph [ref=e274]: Payment initiation time; not confirmed receipt
              - cell [ref=e275]:
                - text: Subscription cash receipt
                - paragraph [ref=e276]: Pending verification
              - cell "Pending / unconfirmed" [ref=e277]:
                - text: Pending / unconfirmed
                - paragraph
              - cell [ref=e278]:
                - group [ref=e279]:
                  - generic "Source details" [ref=e280]
                - button "Inspect PAY-REN-AMA01" [ref=e281] [cursor=pointer]
            - row [ref=e282]:
              - cell [ref=e283]:
                - link "PAY-DEMO-FULL-07" [ref=e284] [cursor=pointer]:
                  - /url: /payments/PAY-DEMO-FULL-07
                - paragraph [ref=e285]: B07 financial study
                - text: CUS-MENSAH
              - cell [ref=e286]:
                - text: 2027-02-15
                - paragraph [ref=e287]: Accepted verification source time
              - cell [ref=e288]:
                - text: Customer cash receipt
                - paragraph [ref=e289]: Verified / paid
              - cell [ref=e290]:
                - text: GH₵100.00
                - paragraph [ref=e291]: Confirmed
              - cell [ref=e292]:
                - group [ref=e293]:
                  - generic "Source details" [ref=e294]
                - button "Inspect PAY-DEMO-FULL-07" [ref=e295] [cursor=pointer]
            - row [ref=e296]:
              - cell [ref=e297]:
                - link "PAY-PEND-07" [ref=e298] [cursor=pointer]:
                  - /url: /payments/PAY-PEND-07
                - paragraph [ref=e299]: B07 financial study
                - text: CUS-B01-3
              - cell [ref=e300]:
                - text: 2027-02-16
                - paragraph [ref=e301]: Payment initiation time; not confirmed receipt
              - cell [ref=e302]:
                - text: Customer cash receipt
                - paragraph [ref=e303]: Pending verification
              - cell "Pending / unconfirmed" [ref=e304]:
                - text: Pending / unconfirmed
                - paragraph
              - cell [ref=e305]:
                - group [ref=e306]:
                  - generic "Source details" [ref=e307]
                - button "Inspect PAY-PEND-07" [ref=e308] [cursor=pointer]
            - row [ref=e309]:
              - cell [ref=e310]:
                - link "PAY-INIT-07" [ref=e311] [cursor=pointer]:
                  - /url: /payments/PAY-INIT-07
                - paragraph [ref=e312]: B07 financial study
                - text: CUS-B01-3
              - cell [ref=e313]:
                - text: 2027-02-16
                - paragraph [ref=e314]: Payment initiation time; not confirmed receipt
              - cell [ref=e315]:
                - text: Customer cash receipt
                - paragraph [ref=e316]: Initiated
              - cell "Pending / unconfirmed" [ref=e317]:
                - text: Pending / unconfirmed
                - paragraph
              - cell [ref=e318]:
                - group [ref=e319]:
                  - generic "Source details" [ref=e320]
                - button "Inspect PAY-INIT-07" [ref=e321] [cursor=pointer]
            - row [ref=e322]:
              - cell [ref=e323]:
                - link "PAY-FAIL-07" [ref=e324] [cursor=pointer]:
                  - /url: /payments/PAY-FAIL-07
                - paragraph [ref=e325]: B07 financial study
                - text: CUS-B01-3
              - cell [ref=e326]:
                - text: 2027-02-16
                - paragraph [ref=e327]: Payment initiation time; not confirmed receipt
              - cell [ref=e328]:
                - text: Customer cash receipt
                - paragraph [ref=e329]: Failed
              - cell "Pending / unconfirmed" [ref=e330]:
                - text: Pending / unconfirmed
                - paragraph
              - cell [ref=e331]:
                - group [ref=e332]:
                  - generic "Source details" [ref=e333]
                - button "Inspect PAY-FAIL-07" [ref=e334] [cursor=pointer]
            - row [ref=e335]:
              - cell [ref=e336]:
                - link "PAY-VERIFY-07" [ref=e337] [cursor=pointer]:
                  - /url: /payments/PAY-VERIFY-07
                - paragraph [ref=e338]: B07 financial study
                - text: CUS-B01-3
              - cell [ref=e339]:
                - text: 2027-02-16
                - paragraph [ref=e340]: Payment initiation time; not confirmed receipt
              - cell [ref=e341]:
                - text: Customer cash receipt
                - paragraph [ref=e342]: Pending verification
              - cell "Pending / unconfirmed" [ref=e343]:
                - text: Pending / unconfirmed
                - paragraph
              - cell [ref=e344]:
                - group [ref=e345]:
                  - generic "Source details" [ref=e346]
                - button "Inspect PAY-VERIFY-07" [ref=e347] [cursor=pointer]
            - row [ref=e348]:
              - cell [ref=e349]:
                - link "PAY-UNRESOLVED-07" [ref=e350] [cursor=pointer]:
                  - /url: /payments/PAY-UNRESOLVED-07
                - paragraph [ref=e351]: B07 financial study
                - text: CUS-B01-3
              - cell [ref=e352]:
                - text: 2027-02-16
                - paragraph [ref=e353]: Payment initiation time; not confirmed receipt
              - cell [ref=e354]:
                - text: Customer cash receipt
                - paragraph [ref=e355]: Verification unresolved
              - cell "Pending / unconfirmed" [ref=e356]:
                - text: Pending / unconfirmed
                - paragraph
              - cell [ref=e357]:
                - group [ref=e358]:
                  - generic "Source details" [ref=e359]
                - button "Inspect PAY-UNRESOLVED-07" [ref=e360] [cursor=pointer]
```

# Test source

```ts
  98  | async function approval(
  99  |   page: Page,
  100 |   id = "ADJ-B12-NET",
  101 |   action = "Review approval",
  102 |   reverse = false,
  103 | ) {
  104 |   await page
  105 |     .getByLabel("Adjustment approval authority", { exact: true })
  106 |     .fill(reverse ? "APP-B12-NET-REVERSAL" : "APP-B12-NET-CATEGORY");
  107 |   await page
  108 |     .getByLabel("Adjustment outcome evidence", { exact: true })
  109 |     .fill(reverse ? "B12-NET-REVERSAL-EVIDENCE" : "B12-NET-CATEGORY-EVIDENCE");
  110 |   await page
  111 |     .getByLabel("Adjustment review reason", { exact: true })
  112 |     .fill(
  113 |       "Separately reviewed source mapping, no money, salary, stock or service effect",
  114 |     );
  115 |   await page
  116 |     .getByRole("button", { name: action + " " + id, exact: true })
  117 |     .click();
  118 | }
  119 | function card(page: Page, title: string) {
  120 |   return page
  121 |     .locator(".card")
  122 |     .filter({ has: page.getByRole("heading", { name: title, exact: true }) });
  123 | }
  124 | test("A: source-derived overview and three owning-module drill-downs preserve custom reporting dates", async ({
  125 |   page,
  126 | }) => {
  127 |   await load(page);
  128 |   const url =
  129 |     "/financial-overview?start=2027-02-15&end=2027-02-19&preset=custom";
  130 |   await page.goto(url);
  131 |   const s = await state(page),
  132 |     metric = receiptReportMetrics(s, reportActor, {
  133 |       ...defaultReportFilters(),
  134 |       start: "2027-02-15",
  135 |       end: "2027-02-19",
  136 |     });
  137 |   expect(metric.find((r) => r.cohort === "Operational source")).toMatchObject({
  138 |     knownConfirmed: 8200,
  139 |     confirmedRefunds: 700,
  140 |     knownNetRetained: 7500,
  141 |   });
  142 |   await expect(
  143 |     card(page, "Customer receipt flows by source cohort"),
  144 |   ).toContainText("GH₵82.00");
  145 |   await expect(
  146 |     card(page, "Customer receipt flows by source cohort"),
  147 |   ).toContainText("GH₵75.00");
  148 |   await shot(page, "A60-source-overview.png");
  149 |   for (const [label, route] of [
  150 |     ["SET-DEMO-01", "/settlements/SET-DEMO-01"],
  151 |     ["Open salary periods", "/salary-periods"],
  152 |     ["Open business accounts", "/money-accounts"],
  153 |   ]) {
  154 |     await page.getByRole("link", { name: label, exact: true }).click();
  155 |     await expect(page).toHaveURL(new RegExp(route.replaceAll("/", "\/")));
  156 |     await page
  157 |       .getByRole("link", { name: "Return to financial report", exact: true })
  158 |       .click();
  159 |     await expect(
  160 |       page.getByLabel("Report start date", { exact: true }),
  161 |     ).toHaveValue("2027-02-15");
  162 |     await expect(
  163 |       page.getByLabel("Report end date", { exact: true }),
  164 |     ).toHaveValue("2027-02-19");
  165 |   }
  166 |   expect(await state(page)).toEqual(s);
  167 | });
  168 | test("B:142 gross/3fee/139 settlement stays one transfer and does not create a second sale", async ({
  169 |   page,
  170 | }) => {
  171 |   await load(page);
  172 |   await page.goto("/financial-overview");
  173 |   const row = page
  174 |     .getByRole("region", { name: "Settlement summary table", exact: true })
  175 |     .getByRole("row")
  176 |     .filter({
  177 |       has: page.getByRole("link", { name: "SET-DEMO-01", exact: true }),
  178 |     });
  179 |   await expect(row).toContainText("GH₵142.00 gross");
  180 |   await expect(row).toContainText("GH₵3.00 recorded fee");
  181 |   await expect(row).toContainText("GH₵139.00 transfer");
  182 |   await shot(page, "A60-settlement142-fee3-transfer139.png");
  183 |   await page.getByRole("link", { name: "Income", exact: true }).click();
  184 |   await expect(
  185 |     page.getByRole("region", { name: "Income source ledger", exact: true }),
  186 |   ).not.toContainText("SET-DEMO-01");
  187 |   expect(
  188 |     reportRows(await state(page), "Customer receipts", reportActor).some(
  189 |       (r) => r.sourceId === "SET-DEMO-01",
  190 |     ),
  191 |   ).toBe(false);
  192 | });
  193 | test("C: paid subscription unknown amount, four entitlements and two fulfilled services remain separate from earned revenue", async ({
  194 |   page,
  195 | }) => {
  196 |   await load(page);
  197 |   await page.goto("/income-ledger");
> 198 |   await page.getByLabel("Include undated source snapshots separately").check();
      |                                                                        ^ Error: locator.check: Clicking the checkbox did not change its state
  199 |   await page
  200 |     .getByLabel("Income customer", { exact: true })
  201 |     .selectOption("CUS-AMA");
  202 |   await page
  203 |     .getByRole("button", { name: "Inspect PAY-SUB-AMA01", exact: true })
  204 |     .click();
  205 |   await expect(page.getByRole("dialog")).toContainText(
  206 |     "Exactly four monthly collection slots",
  207 |   );
  208 |   await expect(page.getByRole("dialog")).toContainText("2 fulfilled of 4");
  209 |   await expect(page.getByRole("dialog")).toContainText("Not calculated");
  210 |   await expect(page.getByRole("dialog")).not.toContainText("GH₵0.00");
  211 |   await shot(page, "A61-subscription-four-slots-recognition-unresolved.png");
  212 |   await page
  213 |     .getByRole("link", {
  214 |       name: "Open subscription entitlement ledger",
  215 |       exact: true,
  216 |     })
  217 |     .click();
  218 |   await expect(page).toHaveURL(/subscriptions\/SUB-AMA01/);
  219 |   await page
  220 |     .getByRole("link", { name: "Return to financial report", exact: true })
  221 |     .click();
  222 |   await expect(
  223 |     page.getByLabel("Include undated source snapshots separately"),
  224 |   ).toBeChecked();
  225 | });
  226 | test("D: salary2850 terms/1700paid/1150outstanding and supplier sources are not duplicate expenses", async ({
  227 |   page,
  228 | }) => {
  229 |   await load(page);
  230 |   await page.goto("/financial-overview");
  231 |   expect(
  232 |     salaryReportMetrics(await state(page), reportActor, defaultReportFilters()),
  233 |   ).toMatchObject({
  234 |     obligations: 285000,
  235 |     paidCurrent: 170000,
  236 |     outstandingCurrent: 115000,
  237 |   });
  238 |   const salary = card(page, "Salary obligations and settlements");
  239 |   await expect(salary).toContainText("GH₵2,850.00");
  240 |   await expect(salary).toContainText("GH₵1,700.00");
  241 |   await expect(salary).toContainText("GH₵1,150.00");
  242 |   await page.goto("/profit-loss");
  243 |   const costRows = page.getByRole("region", {
  244 |     name: "Provisional cost source table",
  245 |     exact: true,
  246 |   });
  247 |   await expect(costRows).not.toContainText("SALPAY-YAW-500");
  248 |   await expect(costRows).not.toContainText("SPAY-TCW-01");
  249 |   await shot(page, "A63-obligation-costs-not-payments.png");
  250 |   await page.goto("/suppliers/SUP-DEMO-01");
  251 |   await expect(
  252 |     page.getByText("GH₵5,200.00", { exact: true }).first(),
  253 |   ).toBeVisible();
  254 | });
  255 | test("E: fuel20L issued is not consumption and minus2L variance has no recognised financial loss", async ({
  256 |   page,
  257 | }) => {
  258 |   await load(page);
  259 |   await page.goto("/reports?kind=Fuel");
  260 |   const rows = page.getByRole("region", {
  261 |     name: "Report result table",
  262 |     exact: true,
  263 |   });
  264 |   await expect(rows).toContainText("REPORT-FI-12");
  265 |   await expect(rows).toContainText("12 L");
  266 |   await expect(rows).toContainText("8 L");
  267 |   await expect(rows).toContainText("-2 L");
  268 |   await expect(rows).toContainText("Consumption / costing unmeasured");
  269 |   await expect(rows).not.toContainText("GH₵0.00");
  270 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(40000);
  271 |   await shot(page, "A64-fuel-issues-and-unvalued-variance.png");
  272 |   await page.goto("/profit-loss");
  273 |   await expect(card(page, "Provisional basis — incomplete")).toContainText(
  274 |     "Not measured",
  275 |   );
  276 |   await expect(card(page, "Provisional basis — incomplete")).toContainText(
  277 |     "Not calculated",
  278 |   );
  279 | });
  280 | test("F: actual pending adjustment, accepted mapping once, preserved original180 amount and traceable reversal", async ({
  281 |   page,
  282 | }) => {
  283 |   await load(page);
  284 |   const initial = reportingFixture();
  285 |   await propose(page);
  286 |   await accept(page);
  287 |   expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("pending");
  288 |   expect(
  289 |     reportingExpenseCategory(
  290 |       await state(page),
  291 |       "EXP-NET-DEMO-01",
  292 |       "Communication and software",
  293 |     ),
  294 |   ).toBe("Communication and software");
  295 |   await shot(page, "A62-pending-mapping-no-financial-effect.png");
  296 |   const before = companyMoney(await state(page));
  297 |   await approval(page);
  298 |   await accept(page);
```