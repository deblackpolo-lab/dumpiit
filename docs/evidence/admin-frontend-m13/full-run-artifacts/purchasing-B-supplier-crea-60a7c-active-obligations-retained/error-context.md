# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: purchasing.spec.ts >> B: supplier creation, duplicate validation, contact identity and inactive obligations retained
- Location: e2e\purchasing.spec.ts:189:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Edit supplier profile', exact: true })
    - locator resolved to <button class="button secondary ">Edit supplier profile</button>

```

# Page snapshot

```yaml
- generic [ref=f3e3]:
  - link "Skip to content" [ref=f3e4] [cursor=pointer]:
    - /url: "#main"
  - complementary "Admin navigation" [ref=f3e5]:
    - generic [ref=f3e6]: Dumpiit
    - navigation [ref=f3e7]:
      - link "Dashboard" [ref=f3e8] [cursor=pointer]:
        - /url: /
      - generic [ref=f3e12]:
        - paragraph [ref=f3e13]: Operations
        - link "Bookings" [ref=f3e14] [cursor=pointer]:
          - /url: /bookings
        - link "Dispatch" [ref=f3e18] [cursor=pointer]:
          - /url: /dispatch
        - link "Routes & monitoring" [ref=f3e22] [cursor=pointer]:
          - /url: /routes
        - link "Attention" [ref=f3e26] [cursor=pointer]:
          - /url: /attention
        - link "Daily handover" [ref=f3e30] [cursor=pointer]:
          - /url: /handover
      - generic [ref=f3e34]:
        - paragraph [ref=f3e35]: Services
        - link "Areas & calendar" [ref=f3e36] [cursor=pointer]:
          - /url: /areas
        - link "Catalogue & pricing" [ref=f3e40] [cursor=pointer]:
          - /url: /catalogue
        - link "Subscriptions" [ref=f3e44] [cursor=pointer]:
          - /url: /subscriptions
      - generic [ref=f3e48]:
        - paragraph [ref=f3e49]: People & resources
        - link "Customers" [ref=f3e50] [cursor=pointer]:
          - /url: /customers
        - link "Employees" [ref=f3e54] [cursor=pointer]:
          - /url: /employees
        - link "Drivers & vehicles" [ref=f3e58] [cursor=pointer]:
          - /url: /drivers
        - link "Vehicles" [ref=f3e62] [cursor=pointer]:
          - /url: /vehicles
        - link "Bins & washing" [ref=f3e66] [cursor=pointer]:
          - /url: /bins
      - generic [ref=f3e70]:
        - paragraph [ref=f3e71]: Finance
        - link "Payments & reports" [ref=f3e72] [cursor=pointer]:
          - /url: /payments
        - link "Financial overview" [ref=f3e76] [cursor=pointer]:
          - /url: /financial-overview
        - link "Expenses & purchasing" [ref=f3e80] [cursor=pointer]:
          - /url: /expenses
        - link "Payroll & accounts" [ref=f3e84] [cursor=pointer]:
          - /url: /salary-periods
      - generic [ref=f3e88]:
        - paragraph [ref=f3e89]: Inventory & fuel
        - link "Stock & assets" [ref=f3e90] [cursor=pointer]:
          - /url: /stock
        - link "Office fuel" [ref=f3e94] [cursor=pointer]:
          - /url: /fuel
      - generic [ref=f3e98]:
        - paragraph [ref=f3e99]: Administration
        - generic "Support & settings — not implemented in this milestone" [ref=f3e100]:
          - button "Support & settings" [disabled] [ref=f3e101]:
            - generic [aria-hidden] [ref=f3e103]: —
    - generic [ref=f3e104]:
      - paragraph [ref=f3e105]: Other modules unavailable
      - button "Super Admin" [ref=f3e106] [cursor=pointer]
  - banner [ref=f3e108]:
    - search [ref=f3e109]:
      - generic [ref=f3e110]: Search bookings
      - textbox "Search bookings" [ref=f3e111]:
        - /placeholder: Search bookings…
      - generic [ref=f3e112]: Ctrl K
    - generic [ref=f3e113]: Mock workspace
    - button "Notifications" [ref=f3e114] [cursor=pointer]
    - button "Super Admin" [ref=f3e117] [cursor=pointer]
  - main [ref=f3e118]:
    - generic [ref=f3e120]:
      - heading "Supplier details and payables" [level=1] [ref=f3e121]
      - paragraph [ref=f3e122]: 17 Feb · Spintex / Baatsona · Updated 10:40
    - generic "Purchasing records" [ref=f3e123]:
      - link "Expenses" [ref=f3e124] [cursor=pointer]:
        - /url: /expenses
      - link "Suppliers" [ref=f3e125] [cursor=pointer]:
        - /url: /suppliers
      - link "Purchases" [ref=f3e126] [cursor=pointer]:
        - /url: /purchases
    - link "Back to suppliers" [ref=f3e127] [cursor=pointer]:
      - /url: /suppliers
    - generic [ref=f3e128]:
      - heading "Tema Container Works" [level=2] [ref=f3e129]
      - generic [ref=f3e130]:
        - generic [ref=f3e131]:
          - term [ref=f3e132]: Stable reference
          - definition [ref=f3e133]: TCW-DEMO
        - generic [ref=f3e134]:
          - term [ref=f3e135]: Status
          - definition [ref=f3e136]: Active
        - generic [ref=f3e137]:
          - term [ref=f3e138]: Contact
          - definition [ref=f3e139]: Akosua Mensimah
        - generic [ref=f3e140]:
          - term [ref=f3e141]: Email
          - definition [ref=f3e142]: orders@tema-containers.example
        - generic [ref=f3e143]:
          - term [ref=f3e144]: Location
          - definition [ref=f3e145]: Tema Industrial Area, Ghana
        - generic [ref=f3e146]:
          - term [ref=f3e147]: Category
          - definition [ref=f3e148]: Reusable company bins
      - button "Edit supplier profile" [ref=f3e149] [cursor=pointer]
      - link "Create purchase order" [ref=f3e150] [cursor=pointer]:
        - /url: /purchases/new?supplier=SUP-DEMO-01
    - generic [ref=f3e151]:
      - heading "Purchase and delivery history" [level=2] [ref=f3e152]
      - generic [ref=f3e153]:
        - link "PO-BIN-DEMO-01" [ref=f3e154] [cursor=pointer]:
          - /url: /purchases/PO-BIN-DEMO-01
        - generic [ref=f3e155]: Order value GH₵12,000.00 · Partially received
        - generic [ref=f3e156]: Accepted goods value GH₵7,200.00 · no inferred payment
      - generic [ref=f3e157]:
        - link "PO-BIN-DEMO-02" [ref=f3e158] [cursor=pointer]:
          - /url: /purchases/PO-BIN-DEMO-02
        - generic [ref=f3e159]: Order value GH₵12,000.00 · Draft
        - generic [ref=f3e160]: Accepted goods value GH₵0.00 · no inferred payment
    - generic [ref=f3e161]:
      - heading "INV-TCW-DEMO-01" [level=2] [ref=f3e162]
      - generic [ref=f3e163]:
        - generic [ref=f3e164]:
          - term [ref=f3e165]: Invoice reference
          - definition [ref=f3e166]: TCW-60-BINS-DEMO
        - generic [ref=f3e167]:
          - term [ref=f3e168]: Verified invoice amount
          - definition [ref=f3e169]: GH₵7,200.00
        - generic [ref=f3e170]:
          - term [ref=f3e171]: Confirmed paid
          - definition [ref=f3e172]: GH₵2,000.00
        - generic [ref=f3e173]:
          - term [ref=f3e174]: Outstanding payable
          - definition [ref=f3e175]: GH₵5,200.00
        - generic [ref=f3e176]:
          - term [ref=f3e177]: Pending / processing / uncertain reservations
          - definition [ref=f3e178]: GH₵1,000.00
        - generic [ref=f3e179]:
          - term [ref=f3e180]: Evidence
          - definition [ref=f3e181]: INVOICE-TCW-60-DEMO
        - generic [ref=f3e182]:
          - term [ref=f3e183]: Disputed
          - definition [ref=f3e184]: "No"
      - link "Open source purchase PO-BIN-DEMO-01" [ref=f3e185] [cursor=pointer]:
        - /url: /purchases/PO-BIN-DEMO-01
      - generic [ref=f3e186]:
        - strong [ref=f3e187]: SPAY-TCW-01 · Confirmed
        - generic [ref=f3e188]: SUPPLIER-PAY-TCW-2000 · GH₵2,000.00
        - generic [ref=f3e189]: Confirmed source CONFIRMED-TCW-2000-DEMO
        - generic [ref=f3e190]:
          - button "Simulate processing SPAY-TCW-01" [ref=f3e191] [cursor=pointer]
          - button "Record failed result SPAY-TCW-01" [ref=f3e192] [cursor=pointer]
          - button "Record uncertain result SPAY-TCW-01" [ref=f3e193] [cursor=pointer]
          - button "Review payment confirmation SPAY-TCW-01" [ref=f3e194] [cursor=pointer]
        - link "Open supplier cashbook source" [ref=f3e195] [cursor=pointer]:
          - /url: /money-accounts?source=SPAY-TCW-01
        - generic [ref=f3e196]:
          - heading "Purchasing activity history" [level=2] [ref=f3e197]
          - generic [ref=f3e198]:
            - strong [ref=f3e199]: Retained original B08 synthetic source
            - generic [ref=f3e200]: SPAY-TCW-01 · SUPPLIER-PAY-TCW-2000
            - generic [ref=f3e201]: Original source amount GH₵2,000.00
            - generic [ref=f3e202]: Imported payment state Confirmed
      - generic [ref=f3e203]:
        - strong [ref=f3e204]: SPAY-TCW-02 · Pending
        - generic [ref=f3e205]: SUPPLIER-PAY-TCW-1000 · GH₵1,000.00
        - generic [ref=f3e206]: No confirmed payment source
        - generic [ref=f3e207]:
          - button "Simulate processing SPAY-TCW-02" [ref=f3e208] [cursor=pointer]
          - button "Record failed result SPAY-TCW-02" [ref=f3e209] [cursor=pointer]
          - button "Record uncertain result SPAY-TCW-02" [ref=f3e210] [cursor=pointer]
          - button "Review payment confirmation SPAY-TCW-02" [ref=f3e211] [cursor=pointer]
        - link "Open supplier cashbook source" [ref=f3e212] [cursor=pointer]:
          - /url: /money-accounts?source=SPAY-TCW-02
        - generic [ref=f3e213]:
          - heading "Purchasing activity history" [level=2] [ref=f3e214]
          - generic [ref=f3e215]:
            - strong [ref=f3e216]: Retained original B08 synthetic source
            - generic [ref=f3e217]: SPAY-TCW-02 · SUPPLIER-PAY-TCW-1000
            - generic [ref=f3e218]: Original source amount GH₵1,000.00
            - generic [ref=f3e219]: Imported payment state Pending
      - generic [ref=f3e220]:
        - text: Payment review note INV-TCW-DEMO-01
        - textbox "Payment review note INV-TCW-DEMO-01" [ref=f3e221]
      - group [ref=f3e222]:
        - generic "New pending supplier payment" [ref=f3e223]
      - generic [ref=f3e224]:
        - heading "Purchasing activity history" [level=2] [ref=f3e225]
        - generic [ref=f3e226]:
          - strong [ref=f3e227]: Retained original B08 synthetic source
          - generic [ref=f3e228]: INV-TCW-DEMO-01 · TCW-60-BINS-DEMO
          - generic [ref=f3e229]: Original source amount GH₵7,200.00
    - generic [ref=f3e230]:
      - heading "Record supplier invoice" [level=2] [ref=f3e231]
      - generic [ref=f3e232]:
        - text: Invoice reference
        - textbox "Invoice reference" [ref=f3e233]
      - generic [ref=f3e234]:
        - text: Invoice amount GH₵
        - textbox "Invoice amount GH₵" [ref=f3e235]
      - generic [ref=f3e236]:
        - text: Invoice evidence
        - textbox "Invoice evidence" [ref=f3e237]
      - generic [ref=f3e238]:
        - text: Invoice reason
        - textbox "Invoice reason" [ref=f3e239]
      - button "Review unverified invoice" [ref=f3e240] [cursor=pointer]
      - paragraph [ref=f3e241]: New evidence remains unverified; no new payable approval policy is configured.
    - generic [ref=f3e242]:
      - heading "Purchasing activity history" [level=2] [ref=f3e243]
      - generic [ref=f3e244]:
        - strong [ref=f3e245]: Retained original B08 synthetic source
        - generic [ref=f3e246]: SUP-DEMO-01 · Tema Container Works
    - generic [ref=f3e247]:
      - heading "Investigation / proposed correction" [level=2] [ref=f3e248]
      - generic [ref=f3e249]:
        - text: Purchasing investigation note
        - textbox "Purchasing investigation note" [ref=f3e250]
      - button "Review investigation" [ref=f3e251] [cursor=pointer]
```

# Test source

```ts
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
  147 |   await expect(page.getByText("Draft", { exact: true })).toBeVisible();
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
> 237 |     .click();
      |      ^ Error: locator.click: Test timeout of 60000ms exceeded.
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
  248 |     .getByRole("button", { name: "Review supplier profile", exact: true })
  249 |     .click();
  250 |   await accept(page);
  251 |   await expect(page.getByText("GH₵5,200.00", { exact: true })).toBeVisible();
  252 |   expect((await state(page)).purchasingBase.invoices[0].supplierId).toBe(
  253 |     "SUP-DEMO-01",
  254 |   );
  255 |   await shot(page, "A43-inactive-obligation-retained.png");
  256 |   await page.goto(url);
  257 |   await expect(
  258 |     page.getByRole("heading", { name: "Tema Synthetic Supplies", exact: true }),
  259 |   ).toBeVisible();
  260 | });
  261 | test("C: multi-line draft calculates 237.50, submits without invented approval or expense", async ({
  262 |   page,
  263 | }) => {
  264 |   await page.goto("/purchases/new");
  265 |   await page.getByLabel("Order reference", { exact: true }).fill("PO-NEW-TEST");
  266 |   await page
  267 |     .getByLabel("Order supplier", { exact: true })
  268 |     .selectOption("SUP-DEMO-03");
  269 |   await page
  270 |     .getByLabel("Item description 1", { exact: true })
  271 |     .fill("Washing brushes");
  272 |   await page
  273 |     .getByLabel("Item class 1", { exact: true })
  274 |     .selectOption("Consumable");
  275 |   await page.getByLabel("Quantity 1", { exact: true }).fill("3");
  276 |   await page.getByLabel("Unit price GH₵ 1", { exact: true }).fill("12.50");
  277 |   await page
  278 |     .getByRole("button", { name: "Add order line", exact: true })
  279 |     .click();
  280 |   await page
  281 |     .getByLabel("Item description 2", { exact: true })
  282 |     .fill("Reusable office equipment");
  283 |   await page
  284 |     .getByLabel("Item class 2", { exact: true })
  285 |     .selectOption("Reusable asset");
  286 |   await page.getByLabel("Quantity 2", { exact: true }).fill("2");
  287 |   await page.getByLabel("Unit price GH₵ 2", { exact: true }).fill("100.00");
  288 |   await expect(
  289 |     page.getByText("Order total GH₵237.50", { exact: true }),
  290 |   ).toBeVisible();
  291 |   await page
  292 |     .getByLabel("Order review note", { exact: true })
  293 |     .fill("Two-line synthetic order");
  294 |   await page
  295 |     .getByRole("button", { name: "Review order draft", exact: true })
  296 |     .click();
  297 |   await accept(page);
  298 |   const before = await state(page);
  299 |   expect(before.purchasingBase.receipts).toEqual(
  300 |     seedBusiness().purchasingBase.receipts,
  301 |   );
  302 |   await page
  303 |     .getByLabel("Order action reason", { exact: true })
  304 |     .fill("Submit; authority unresolved");
  305 |   await page
  306 |     .getByRole("button", { name: "Review submission", exact: true })
  307 |     .click();
  308 |   await accept(page);
  309 |   await expect(page.getByText("Submitted", { exact: true })).toBeVisible();
  310 |   await page
  311 |     .getByRole("button", { name: "Review test-only approval", exact: true })
  312 |     .click();
  313 |   await expect(page.getByRole("alert")).toContainText("case-specific");
  314 |   await expect(
  315 |     page.getByRole("button", { name: "Accept mock change" }),
  316 |   ).toBeDisabled();
  317 |   await back(page);
  318 |   await shot(page, "A45-multiline-submitted.png");
  319 |   await page.reload();
  320 |   await expect(page.getByText("Submitted", { exact: true })).toBeVisible();
  321 | });
  322 | test("D: inspected partial receipt is 60 delivered,5 rejected,55 accepted,40 undelivered; duplicate and overreceipt rejected", async ({
  323 |   page,
  324 | }) => {
  325 |   await approveOrder(page);
  326 |   const old = await state(page);
  327 |   await receiptForm(page);
  328 |   await page
  329 |     .getByRole("button", { name: "Review goods receipt", exact: true })
  330 |     .click();
  331 |   await expect(
  332 |     page.getByText(/60 bins delivered − 5 rejected = 55 accepted/),
  333 |   ).toBeVisible();
  334 |   await accept(page);
  335 |   const row = page
  336 |     .getByRole("region", { name: "Purchase quantities" })
  337 |     .locator("tbody tr");
```