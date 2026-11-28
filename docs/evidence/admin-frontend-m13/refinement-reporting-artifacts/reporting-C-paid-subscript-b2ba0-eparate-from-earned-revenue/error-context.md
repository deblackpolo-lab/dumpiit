# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: reporting.spec.ts >> C: paid subscription unknown amount, four entitlements and two fulfilled services remain separate from earned revenue
- Location: e2e\reporting.spec.ts:192:1

# Error details

```
Error: expect(locator).toBeChecked() failed

Locator:  getByLabel('Include undated source snapshots separately')
Expected: checked
Received: unchecked
Timeout:  5000ms

Call log:
  - Expect "toBeChecked" getByLabel('Include undated source snapshots separately') with timeout 5000ms
  - waiting for getByLabel('Include undated source snapshots separately')
    11 × locator resolved to <input type="checkbox"/>
       - unexpected value "unchecked"

```

```yaml
- checkbox "Include undated source snapshots separately"
```

# Test source

```ts
  123 | test("A: source-derived overview and three owning-module drill-downs preserve custom reporting dates", async ({
  124 |   page,
  125 | }) => {
  126 |   await load(page);
  127 |   const url =
  128 |     "/financial-overview?start=2027-02-15&end=2027-02-19&preset=custom";
  129 |   await page.goto(url);
  130 |   const s = await state(page),
  131 |     metric = receiptReportMetrics(s, reportActor, {
  132 |       ...defaultReportFilters(),
  133 |       start: "2027-02-15",
  134 |       end: "2027-02-19",
  135 |     });
  136 |   expect(metric.find((r) => r.cohort === "Operational source")).toMatchObject({
  137 |     knownConfirmed: 8200,
  138 |     confirmedRefunds: 700,
  139 |     knownNetRetained: 7500,
  140 |   });
  141 |   await expect(
  142 |     card(page, "Customer receipt flows by source cohort"),
  143 |   ).toContainText("GH₵82.00");
  144 |   await expect(
  145 |     card(page, "Customer receipt flows by source cohort"),
  146 |   ).toContainText("GH₵75.00");
  147 |   await shot(page, "A60-source-overview.png");
  148 |   for (const [label, route] of [
  149 |     ["SET-DEMO-01", "/settlements/SET-DEMO-01"],
  150 |     ["Open salary periods", "/salary-periods"],
  151 |     ["Open business accounts", "/money-accounts"],
  152 |   ]) {
  153 |     await page.getByRole("link", { name: label, exact: true }).click();
  154 |     await expect(page).toHaveURL(new RegExp(route.replaceAll("/", "\/")));
  155 |     await page
  156 |       .getByRole("link", { name: "Return to financial report", exact: true })
  157 |       .click();
  158 |     await expect(
  159 |       page.getByLabel("Report start date", { exact: true }),
  160 |     ).toHaveValue("2027-02-15");
  161 |     await expect(
  162 |       page.getByLabel("Report end date", { exact: true }),
  163 |     ).toHaveValue("2027-02-19");
  164 |   }
  165 |   expect(await state(page)).toEqual(s);
  166 | });
  167 | test("B:142 gross/3fee/139 settlement stays one transfer and does not create a second sale", async ({
  168 |   page,
  169 | }) => {
  170 |   await load(page);
  171 |   await page.goto("/financial-overview");
  172 |   const row = page
  173 |     .getByRole("region", { name: "Settlement summary table", exact: true })
  174 |     .getByRole("row")
  175 |     .filter({
  176 |       has: page.getByRole("link", { name: "SET-DEMO-01", exact: true }),
  177 |     });
  178 |   await expect(row).toContainText("GH₵142.00 gross");
  179 |   await expect(row).toContainText("GH₵3.00 recorded fee");
  180 |   await expect(row).toContainText("GH₵139.00 transfer");
  181 |   await shot(page, "A60-settlement142-fee3-transfer139.png");
  182 |   await page.getByRole("link", { name: "Income", exact: true }).click();
  183 |   await expect(
  184 |     page.getByRole("region", { name: "Income source ledger", exact: true }),
  185 |   ).not.toContainText("SET-DEMO-01");
  186 |   expect(
  187 |     reportRows(await state(page), "Customer receipts", reportActor).some(
  188 |       (r) => r.sourceId === "SET-DEMO-01",
  189 |     ),
  190 |   ).toBe(false);
  191 | });
  192 | test("C: paid subscription unknown amount, four entitlements and two fulfilled services remain separate from earned revenue", async ({
  193 |   page,
  194 | }) => {
  195 |   await load(page);
  196 |   await page.goto("/income-ledger");
  197 |   await page.getByLabel("Include undated source snapshots separately").check();
  198 |   await page
  199 |     .getByLabel("Income customer", { exact: true })
  200 |     .selectOption("CUS-AMA");
  201 |   await page
  202 |     .getByRole("button", { name: "Inspect PAY-SUB-AMA01", exact: true })
  203 |     .click();
  204 |   await expect(page.getByRole("dialog")).toContainText(
  205 |     "Exactly four monthly collection slots",
  206 |   );
  207 |   await expect(page.getByRole("dialog")).toContainText("2 fulfilled of 4");
  208 |   await expect(page.getByRole("dialog")).toContainText("Not calculated");
  209 |   await expect(page.getByRole("dialog").locator(".detail-list > div").filter({ has: page.getByText("Accepted price / payment amount", { exact: true }) })).toContainText("Amount not recorded");
  210 |   await shot(page, "A61-subscription-four-slots-recognition-unresolved.png");
  211 |   await page
  212 |     .getByRole("link", {
  213 |       name: "Open subscription entitlement ledger",
  214 |       exact: true,
  215 |     })
  216 |     .click();
  217 |   await expect(page).toHaveURL(/subscriptions\/SUB-FEB-AMA/);
  218 |   await page
  219 |     .getByRole("link", { name: "Return to financial report", exact: true })
  220 |     .click();
  221 |   await expect(
  222 |     page.getByLabel("Include undated source snapshots separately"),
> 223 |   ).toBeChecked();
      |     ^ Error: expect(locator).toBeChecked() failed
  224 | });
  225 | test("D: salary2850 terms/1700paid/1150outstanding and supplier sources are not duplicate expenses", async ({
  226 |   page,
  227 | }) => {
  228 |   await load(page);
  229 |   await page.goto("/financial-overview");
  230 |   expect(
  231 |     salaryReportMetrics(await state(page), reportActor, defaultReportFilters()),
  232 |   ).toMatchObject({
  233 |     obligations: 285000,
  234 |     paidCurrent: 170000,
  235 |     outstandingCurrent: 115000,
  236 |   });
  237 |   const salary = card(page, "Salary obligations and settlements");
  238 |   await expect(salary).toContainText("GH₵2,850.00");
  239 |   await expect(salary).toContainText("GH₵1,700.00");
  240 |   await expect(salary).toContainText("GH₵1,150.00");
  241 |   await page.goto("/profit-loss");
  242 |   const costRows = page.getByRole("region", {
  243 |     name: "Provisional cost source table",
  244 |     exact: true,
  245 |   });
  246 |   await expect(costRows).not.toContainText("SALPAY-YAW-500");
  247 |   await expect(costRows).not.toContainText("SPAY-TCW-01");
  248 |   await shot(page, "A63-obligation-costs-not-payments.png");
  249 |   await page.goto("/suppliers/SUP-DEMO-01");
  250 |   await expect(
  251 |     page.getByText("GH₵5,200.00", { exact: true }).first(),
  252 |   ).toBeVisible();
  253 | });
  254 | test("E: fuel20L issued is not consumption and minus2L variance has no recognised financial loss", async ({
  255 |   page,
  256 | }) => {
  257 |   await load(page);
  258 |   await page.goto("/reports?kind=Fuel");
  259 |   const rows = page.getByRole("region", {
  260 |     name: "Report result table",
  261 |     exact: true,
  262 |   });
  263 |   await expect(rows).toContainText("REPORT-FI-12");
  264 |   await expect(rows).toContainText("12 L");
  265 |   await expect(rows).toContainText("8 L");
  266 |   await expect(rows).toContainText("-2 L");
  267 |   await expect(rows).toContainText("Consumption / costing unmeasured");
  268 |   await expect(rows).not.toContainText("GH₵0.00");
  269 |   expect(fuelBalance(await state(page), "FC-DEMO-01").recordedML).toBe(40000);
  270 |   await shot(page, "A64-fuel-issues-and-unvalued-variance.png");
  271 |   await page.goto("/profit-loss");
  272 |   await expect(card(page, "Provisional basis — incomplete")).toContainText(
  273 |     "Not measured",
  274 |   );
  275 |   await expect(card(page, "Provisional basis — incomplete")).toContainText(
  276 |     "Not calculated",
  277 |   );
  278 | });
  279 | test("F: actual pending adjustment, accepted mapping once, preserved original180 amount and traceable reversal", async ({
  280 |   page,
  281 | }) => {
  282 |   await load(page);
  283 |   const initial = reportingFixture();
  284 |   await propose(page);
  285 |   await accept(page);
  286 |   expect(adjustmentState(await state(page), "ADJ-B12-NET")).toBe("pending");
  287 |   expect(
  288 |     reportingExpenseCategory(
  289 |       await state(page),
  290 |       "EXP-NET-DEMO-01",
  291 |       "Communication and software",
  292 |     ),
  293 |   ).toBe("Communication and software");
  294 |   await shot(page, "A62-pending-mapping-no-financial-effect.png");
  295 |   const before = companyMoney(await state(page));
  296 |   await approval(page);
  297 |   await accept(page);
  298 |   const s = await state(page);
  299 |   expect(reportingExpenseCategory(s, "EXP-NET-DEMO-01", "Original")).toBe(
  300 |     "Software and communication",
  301 |   );
  302 |   expect(companyMoney(s)).toEqual(before);
  303 |   expect(s.purchasingEvents).toEqual(initial.purchasingEvents);
  304 |   await shot(page, "A62-accepted-mapping-original-history.png");
  305 |   await approval(page);
  306 |   await expect(page.getByRole("alert")).toContainText("no longer pending");
  307 |   await expect(
  308 |     page.getByRole("button", { name: "Accept reporting action", exact: true }),
  309 |   ).toBeDisabled();
  310 |   await shot(page, "A62-duplicate-mapping-blocked.png");
  311 |   await page
  312 |     .getByRole("button", { name: "Back to adjustment", exact: true })
  313 |     .click();
  314 |   await page.goto("/expenses/EXP-NET-DEMO-01");
  315 |   await expect(card(page, "Reporting classification")).toContainText(
  316 |     "Software and communication",
  317 |   );
  318 |   await expect(
  319 |     page.getByText("GH₵180.00", { exact: true }).first(),
  320 |   ).toBeVisible();
  321 |   await page.goto("/financial-adjustments");
  322 |   await approval(page, "ADJ-B12-NET", "Review reversal", true);
  323 |   await accept(page);
```