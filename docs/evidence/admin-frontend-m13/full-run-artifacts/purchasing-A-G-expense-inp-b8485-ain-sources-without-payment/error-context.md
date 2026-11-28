# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: purchasing.spec.ts >> A/G: expense input validation, saved draft, vehicle/employee connection and refresh retain sources without payment
- Location: e2e\purchasing.spec.ts:129:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Draft', { exact: true })
Expected: visible
Error: strict mode violation: getByText('Draft', { exact: true }) resolved to 2 elements:
    1) <option value="Draft">Draft</option> aka getByLabel('Record status')
    2) <small>Draft</small> aka getByRole('region', { name: 'Expenses table' }).getByText('Draft')

Call log:
  - Expect "toBeVisible" getByText('Draft', { exact: true }) with timeout 5000ms
  - waiting for getByText('Draft', { exact: true })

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
    - generic [ref=e120]:
      - heading "Expense details" [level=1] [ref=e121]
      - paragraph [ref=e122]: 17 Feb · Spintex / Baatsona · Updated 10:40
    - generic "Purchasing records" [ref=e123]:
      - link "Expenses" [ref=e124] [cursor=pointer]:
        - /url: /expenses
      - link "Suppliers" [ref=e125] [cursor=pointer]:
        - /url: /suppliers
      - link "Purchases" [ref=e126] [cursor=pointer]:
        - /url: /purchases
    - link "Back to expenses" [ref=e127] [cursor=pointer]:
      - /url: /expenses
    - generic [ref=e128]:
      - heading "EXP-05c60f82-431c-40c1-81fc-a678fee2a714" [level=2] [ref=e129]
      - generic [ref=e130]:
        - generic [ref=e131]:
          - term [ref=e132]: Description
          - definition [ref=e133]: Synthetic workshop diagnostic
        - generic [ref=e134]:
          - term [ref=e135]: Category
          - definition [ref=e136]: Vehicle maintenance
        - generic [ref=e137]:
          - term [ref=e138]: Classification
          - definition [ref=e139]: Pending O7 · provisional source cost
        - generic [ref=e140]:
          - term [ref=e141]: Original amount
          - definition [ref=e142]: GH₵12.34
        - generic [ref=e143]:
          - term [ref=e144]: Current source cost
          - definition [ref=e145]: GH₵12.34
        - generic [ref=e146]:
          - term [ref=e147]: Confirmed payment
          - definition [ref=e148]: GH₵0.00
        - generic [ref=e149]:
          - term [ref=e150]: Invoice outstanding
          - definition [ref=e151]: No invoice balance recorded
        - generic [ref=e152]:
          - term [ref=e153]: Source date
          - definition [ref=e154]: 2027-02-17
        - generic [ref=e155]:
          - term [ref=e156]: Recorded date
          - definition [ref=e157]: 2027-02-17
        - generic [ref=e158]:
          - term [ref=e159]: Review status
          - definition [ref=e160]: Draft
        - generic [ref=e161]:
          - term [ref=e162]: Supporting evidence
          - definition [ref=e163]: WORKSHOP-NEW-EVIDENCE
        - generic [ref=e164]:
          - term [ref=e165]: Supplier
          - definition [ref=e166]:
            - link "Spintex Auto Workshop" [ref=e167] [cursor=pointer]:
              - /url: /suppliers/SUP-DEMO-02
        - generic [ref=e168]:
          - term [ref=e169]: Source invoice
          - definition [ref=e170]: No invoice linked
      - generic [ref=e171]:
        - link "Open cashbook relationship" [ref=e172] [cursor=pointer]:
          - /url: /money-accounts?source=EXP-05c60f82-431c-40c1-81fc-a678fee2a714
        - link "Open vehicle GA-2418-24" [ref=e173] [cursor=pointer]:
          - /url: /vehicles/GA-2418-24
        - link "Open employee EMP-007" [ref=e174] [cursor=pointer]:
          - /url: /employees/EMP-007
    - button "Review supporting source" [ref=e175] [cursor=pointer]
    - generic [ref=e176]:
      - heading "Reporting classification" [level=2] [ref=e177]
      - generic [ref=e178]:
        - generic [ref=e179]:
          - term [ref=e180]: Original expense category
          - definition [ref=e181]: Vehicle maintenance
        - generic [ref=e182]:
          - term [ref=e183]: Current report mapping
          - definition [ref=e184]: Vehicle maintenance
      - link "Inspect linked reporting adjustments" [ref=e185] [cursor=pointer]:
        - /url: /financial-adjustments?source=EXP-05c60f82-431c-40c1-81fc-a678fee2a714
    - generic [ref=e186]:
      - heading "Propose source correction" [level=2] [ref=e187]
      - paragraph [ref=e188]: Original evidence remains retained. Corrected cost does not change the invoice or record a payment.
      - generic [ref=e189]:
        - text: Corrected expense amount GH₵
        - textbox "Corrected expense amount GH₵" [ref=e190]: "430.00"
      - generic [ref=e191]:
        - text: Expense correction case
        - combobox "Expense correction case" [ref=e192] [cursor=pointer]:
          - option "No configured authority"
          - option "Test repair source corrected to 430.00" [selected]
          - option "Test disputed disposal source reversed to zero"
      - generic [ref=e193]:
        - text: Correction reason
        - textbox "Correction reason" [ref=e194]
      - button "Review expense correction" [ref=e195] [cursor=pointer]
    - generic [ref=e196]:
      - heading "Purchasing activity history" [level=2] [ref=e197]
      - generic [ref=e198]:
        - strong [ref=e199]: expense create
        - generic [ref=e200]: 2027-02-17T10:40:00.000Z · staff@example.test
        - generic [ref=e201]: Synthetic diagnostic source; classification remains pending
        - generic [ref=e202]: GH₵12.34
    - generic [ref=e203]:
      - heading "Investigation / proposed correction" [level=2] [ref=e204]
      - generic [ref=e205]:
        - text: Purchasing investigation note
        - textbox "Purchasing investigation note" [ref=e206]
      - button "Review investigation" [ref=e207] [cursor=pointer]
```

# Test source

```ts
  47  |     .check();
  48  |   await page
  49  |     .getByRole("button", { name: "Accept mock change", exact: true })
  50  |     .click();
  51  |   await expect(page.getByRole("dialog")).toHaveCount(0);
  52  | }
  53  | async function back(page: Page) {
  54  |   await page
  55  |     .getByRole("button", { name: "Back to record", exact: true })
  56  |     .click();
  57  | }
  58  | async function expenseForm(page: Page) {
  59  |   await page.goto("/expenses");
  60  |   await page.getByRole("button", { name: "Add expense", exact: true }).click();
  61  |   await page
  62  |     .getByLabel("Expense description", { exact: true })
  63  |     .fill("Synthetic workshop diagnostic");
  64  |   await page.getByLabel("Expense amount GH₵", { exact: true }).fill("12.34");
  65  |   await page
  66  |     .getByLabel("Expense category", { exact: true })
  67  |     .selectOption("Vehicle maintenance");
  68  |   await page
  69  |     .getByLabel("Expense supplier", { exact: true })
  70  |     .selectOption("SUP-DEMO-02");
  71  |   await page
  72  |     .getByLabel("Expense supporting evidence", { exact: true })
  73  |     .fill("WORKSHOP-NEW-EVIDENCE");
  74  |   await page
  75  |     .getByLabel("Related vehicle", { exact: true })
  76  |     .selectOption("GA-2418-24");
  77  |   await page
  78  |     .getByLabel("Related employee", { exact: true })
  79  |     .selectOption("EMP-007");
  80  |   await page
  81  |     .getByLabel("Expense review reason", { exact: true })
  82  |     .fill("Synthetic diagnostic source; classification remains pending");
  83  | }
  84  | async function approveOrder(page: Page, id = "PO-BIN-DEMO-02") {
  85  |   await page.goto("/purchases/" + id);
  86  |   await page
  87  |     .getByLabel("Order action reason", { exact: true })
  88  |     .fill("B08 specific test-only approval; no operating policy");
  89  |   await page
  90  |     .getByRole("button", { name: "Review submission", exact: true })
  91  |     .click();
  92  |   await accept(page);
  93  |   await page
  94  |     .getByRole("button", { name: "Review test-only approval", exact: true })
  95  |     .click();
  96  |   await accept(page);
  97  | }
  98  | async function receiptForm(
  99  |   page: Page,
  100 |   delivered = "60",
  101 |   rejected = "5",
  102 |   evidence = "DELIVERY-60-5",
  103 | ) {
  104 |   await page
  105 |     .getByRole("button", { name: "Record goods receipt", exact: true })
  106 |     .click();
  107 |   await page.getByLabel("Delivered BIN-02", { exact: true }).fill(delivered);
  108 |   await page.getByLabel("Rejected BIN-02", { exact: true }).fill(rejected);
  109 |   await page
  110 |     .getByLabel("Goods receipt evidence", { exact: true })
  111 |     .fill(evidence);
  112 |   await page
  113 |     .getByLabel("Inspection findings", { exact: true })
  114 |     .fill("Inspected count; rejected damage retained independently");
  115 |   await page
  116 |     .getByLabel("Receipt review note", { exact: true })
  117 |     .fill("Physical receipt study; no cost/payment/inventory posting");
  118 | }
  119 | async function paymentNote(page: Page) {
  120 |   await page
  121 |     .getByLabel("Payment review note INV-TCW-DEMO-01", { exact: true })
  122 |     .fill("B08 synthetic case; separate confirmation evidence required");
  123 | }
  124 | async function profile(page: Page, value: string) {
  125 |   await page.locator(".account-button").click();
  126 |   await page.getByLabel("Mock permission profile").selectOption(value);
  127 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  128 | }
  129 | test("A/G: expense input validation, saved draft, vehicle/employee connection and refresh retain sources without payment", async ({
  130 |   page,
  131 | }) => {
  132 |   await expenseForm(page);
  133 |   await page.getByLabel("Expense amount GH₵", { exact: true }).fill("-1");
  134 |   await page
  135 |     .getByRole("button", { name: "Review expense draft", exact: true })
  136 |     .click();
  137 |   await expect(
  138 |     page.getByRole("button", { name: "Accept mock change" }),
  139 |   ).toBeDisabled();
  140 |   await expect(page.getByRole("alert")).toContainText("positive");
  141 |   await back(page);
  142 |   await page.getByLabel("Expense amount GH₵", { exact: true }).fill("12.34");
  143 |   await page
  144 |     .getByRole("button", { name: "Review expense draft", exact: true })
  145 |     .click();
  146 |   await accept(page);
> 147 |   await expect(page.getByText("Draft", { exact: true })).toBeVisible();
      |                                                          ^ Error: expect(locator).toBeVisible() failed
  148 |   const url = page.url(),
  149 |     s = await state(page),
  150 |     event = s.purchasingEvents.at(-1);
  151 |   expect(event.change.record.amountPesewas).toBe(1234);
  152 |   expect(s.purchasingBase.payments).toEqual(
  153 |     seedBusiness().purchasingBase.payments,
  154 |   );
  155 |   await shot(page, "A41-created-draft.png");
  156 |   await page
  157 |     .getByRole("button", { name: "Review supporting source", exact: true })
  158 |     .click();
  159 |   await expect(page.getByRole("dialog")).toContainText("WORKSHOP-NEW-EVIDENCE");
  160 |   await shot(page, "A41-supporting-source.png");
  161 |   await page
  162 |     .getByRole("button", { name: "Close source preview", exact: true })
  163 |     .click();
  164 |   await page.reload();
  165 |   await expect(
  166 |     page.getByText("Synthetic workshop diagnostic", { exact: true }),
  167 |   ).toBeVisible();
  168 |   await page
  169 |     .getByRole("link", { name: "Open vehicle GA-2418-24", exact: true })
  170 |     .click();
  171 |   await expect(
  172 |     page.getByRole("heading", { name: "Related expense sources" }),
  173 |   ).toBeVisible();
  174 |   await page
  175 |     .getByRole("link", {
  176 |       name: event.change.record.id + " · Synthetic workshop diagnostic",
  177 |       exact: true,
  178 |     })
  179 |     .click();
  180 |   await page
  181 |     .getByRole("link", { name: "Open employee EMP-007", exact: true })
  182 |     .click();
  183 |   await expect(
  184 |     page.getByRole("heading", { name: "Related expense sources" }),
  185 |   ).toBeVisible();
  186 |   await page.goto(url);
  187 |   await expect(page.getByText("Draft", { exact: true })).toBeVisible();
  188 | });
  189 | test("B: supplier creation, duplicate validation, contact identity and inactive obligations retained", async ({
  190 |   page,
  191 | }) => {
  192 |   await page.goto("/suppliers");
  193 |   await page.getByRole("button", { name: "Add supplier", exact: true }).click();
  194 |   for (const [label, value] of [
  195 |     ["reference", "TEMA-NEW"],
  196 |     ["name", "Tema Synthetic Supplies"],
  197 |     ["contact", "Esi Test"],
  198 |     ["email", "esi@supplies.example"],
  199 |     ["location", "Tema, Ghana"],
  200 |     ["category", "Consumables"],
  201 |   ])
  202 |     await page.getByLabel("Supplier " + label, { exact: true }).fill(value);
  203 |   await page
  204 |     .getByLabel("Supplier change reason", { exact: true })
  205 |     .fill("Create synthetic supplier");
  206 |   await page
  207 |     .getByRole("button", { name: "Review supplier profile", exact: true })
  208 |     .click();
  209 |   await accept(page);
  210 |   const url = page.url();
  211 |   await page.reload();
  212 |   await expect(
  213 |     page.getByRole("heading", { name: "Tema Synthetic Supplies", exact: true }),
  214 |   ).toBeVisible();
  215 |   await page.goto("/suppliers");
  216 |   await page.getByRole("button", { name: "Add supplier", exact: true }).click();
  217 |   for (const [label, value] of [
  218 |     ["reference", " tema-new "],
  219 |     ["name", "Different Name"],
  220 |     ["contact", "Test"],
  221 |     ["email", "test@other.example"],
  222 |     ["location", "Tema"],
  223 |     ["category", "Supplies"],
  224 |   ])
  225 |     await page.getByLabel("Supplier " + label, { exact: true }).fill(value);
  226 |   await page
  227 |     .getByLabel("Supplier change reason", { exact: true })
  228 |     .fill("Duplicate study");
  229 |   await page
  230 |     .getByRole("button", { name: "Review supplier profile", exact: true })
  231 |     .click();
  232 |   await expect(page.getByRole("alert")).toContainText("Duplicate supplier");
  233 |   await back(page);
  234 |   await page.goto("/suppliers/SUP-DEMO-01");
  235 |   await page
  236 |     .getByRole("button", { name: "Edit supplier profile", exact: true })
  237 |     .click();
  238 |   await page
  239 |     .getByLabel("Supplier name", { exact: true })
  240 |     .fill("Tema Container Works revised");
  241 |   await page
  242 |     .getByLabel("Supplier status", { exact: true })
  243 |     .selectOption("Inactive");
  244 |   await page
  245 |     .getByLabel("Supplier change reason", { exact: true })
  246 |     .fill("Retain unpaid obligation after status change");
  247 |   await page
```