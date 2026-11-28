# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: support.spec.ts >> B: actual A33 original/temporary handovers agree across support, customer, custody, recovery and deletion coordination
- Location: e2e\support.spec.ts:305:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('main')
Expected substring: "Ready for return"
Received string:    "Return to supportBin identity and custody timelineMon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40Related inventory sourcesOpen canonical asset projectionNo additional cost, employee liability or substitute physical custody.Company binsWashingReturns & retrievalsBack to binsEdit descriptive detailsRecord conditionReview customer reservationDMP-M01 · Medium · Company-ownedCurrent physical recordReady at depot · return owedServiceable · ReadyOriginal · Company binNot available for another allocationAllocation and serviceAma MensahRET-FEB-02Open bin DMP-M01Open customer custodyOpen wash DMP-M01Open return RET-FEB-02Open paired bin TMP-M01Source pickup reference not loadedAccepted physical historyImported baselineImported accepted snapshot · source time unverified · Synthetic source importImported current accepted custody/washing snapshot. Earlier individual stage timestamps are not loaded. Legacy custody history remains preserved.Depot · Ready · ServiceableObservations and recovery — DMP-M01Observation outcomeFailedPendingObservation or recovery noteRecord observation DMP-M01"
Timeout: 5000ms

Call log:
  - Expect "toContainText" locator('main') with timeout 5000ms
  - waiting for locator('main')
    14 × locator resolved to <main id="main" tabindex="-1">…</main>
       - unexpected value "Return to supportBin identity and custody timelineMon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40Related inventory sourcesOpen canonical asset projectionNo additional cost, employee liability or substitute physical custody.Company binsWashingReturns & retrievalsBack to binsEdit descriptive detailsRecord conditionReview customer reservationDMP-M01 · Medium · Company-ownedCurrent physical recordReady at depot · return owedServiceable · ReadyOriginal · Company binNot available for another allocationAllocation and serviceAma MensahRET-FEB-02Open bin DMP-M01Open customer custodyOpen wash DMP-M01Open return RET-FEB-02Open paired bin TMP-M01Source pickup reference not loadedAccepted physical historyImported baselineImported accepted snapshot · source time unverified · Synthetic source importImported current accepted custody/washing snapshot. Earlier individual stage timestamps are not loaded. Legacy custody history remains preserved.Depot · Ready · ServiceableObservations and recovery — DMP-M01Observation outcomeFailedPendingObservation or recovery noteRecord observation DMP-M01"

```

```yaml
- main:
  - link "Return to support":
    - /url: /support/SUP-B13-DEMO-01
  - heading "Bin identity and custody timeline" [level=1]
  - paragraph: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
  - heading "Related inventory sources" [level=2]
  - link "Open canonical asset projection":
    - /url: /assets?q=DMP-M01
  - paragraph: No additional cost, employee liability or substitute physical custody.
  - link "Company bins":
    - /url: /bins
  - link "Washing":
    - /url: /washing
  - link "Returns & retrievals":
    - /url: /returns
  - link "Back to bins":
    - /url: /bins
  - button "Edit descriptive details"
  - button "Record condition"
  - button "Review customer reservation"
  - heading "DMP-M01 · Medium · Company-owned" [level=2]
  - heading "Current physical record" [level=2]
  - paragraph: Ready at depot · return owed
  - paragraph: Serviceable · Ready
  - paragraph: Original · Company bin
  - paragraph: Not available for another allocation
  - heading "Allocation and service" [level=2]
  - paragraph: Ama Mensah
  - paragraph: RET-FEB-02
  - link "Open bin DMP-M01":
    - /url: /bins/DMP-M01
  - link "Open customer custody":
    - /url: /customers/CUS-AMA?tab=Bins
  - link "Open wash DMP-M01":
    - /url: /washing/DMP-M01
  - link "Open return RET-FEB-02":
    - /url: /returns/RET-FEB-02
  - link "Open paired bin TMP-M01":
    - /url: /bins/TMP-M01
  - text: Source pickup reference not loaded
  - heading "Accepted physical history" [level=2]
  - strong: Imported baseline
  - text: Imported accepted snapshot · source time unverified · Synthetic source import Imported current accepted custody/washing snapshot. Earlier individual stage timestamps are not loaded. Legacy custody history remains preserved. Depot · Ready · Serviceable
  - heading "Observations and recovery — DMP-M01" [level=2]
  - text: Observation outcome
  - combobox "Observation outcome DMP-M01":
    - option "Failed" [selected]
    - option "Pending"
  - text: Observation or recovery note
  - textbox "Observation note DMP-M01"
  - button "Record observation DMP-M01"
```

# Test source

```ts
  215 | 
  216 | test("A: filters and a no-service customer do not inherit another customer's sources", async ({
  217 |   page,
  218 | }) => {
  219 |   await load(page);
  220 |   await page.goto("/support");
  221 |   const table = page.getByRole("region", {
  222 |     name: "Support cases table",
  223 |     exact: true,
  224 |   });
  225 |   await page.getByLabel("Find case, customer or source").fill(amaCase);
  226 |   await expect(table.getByRole("row")).toHaveCount(2);
  227 |   await page
  228 |     .getByRole("button", { name: "Clear case filters", exact: true })
  229 |     .click();
  230 |   await page.getByLabel("Case category filter").selectOption("Washing delay");
  231 |   await expect(table).toContainText("COL-M5-01");
  232 |   await expect(table).not.toContainText("RET-FEB-02");
  233 |   await page.getByLabel("Case status filter").selectOption("Resolved");
  234 |   await expect(
  235 |     page.getByText("No matching support cases.", { exact: true }),
  236 |   ).toBeVisible();
  237 |   await page.goto("/support?customer=CUS-ESI");
  238 |   await newCase(page, "SUP-M14-EMPTY", "CUS-ESI");
  239 |   await accept(page);
  240 |   await expect(card(page, "Current source obligations")).toContainText(
  241 |     "No linked operational obligation",
  242 |   );
  243 |   expect(
  244 |     supportCases(await state(page)).find((c) => c.id === "SUP-M14-EMPTY")
  245 |       ?.source,
  246 |   ).toEqual({ type: "Customer", id: "CUS-ESI" });
  247 |   await shot(page, "A66-no-service-customer-no-inherited-records.png");
  248 | });
  249 | 
  250 | test("C: private investigation and customer-visible update stay separate and cannot complete bin work", async ({
  251 |   page,
  252 | }) => {
  253 |   await load(page);
  254 |   await page.goto("/support/" + amaCase);
  255 |   const before = await state(page);
  256 |   await page
  257 |     .getByRole("button", { name: "Add internal note", exact: true })
  258 |     .click();
  259 |   await page
  260 |     .getByLabel("Internal note", { exact: true })
  261 |     .fill(
  262 |       "PRIVATE-M14 Yaw Owusu / GA-2418-24 financial approval investigation",
  263 |     );
  264 |   await page
  265 |     .getByRole("button", { name: "Review case action", exact: true })
  266 |     .click();
  267 |   await accept(page);
  268 |   await reply(page);
  269 |   const preview = review(page).getByRole("region", {
  270 |     name: "Customer recipient preview",
  271 |     exact: true,
  272 |   });
  273 |   await expect(preview).toContainText("ama.mensah@example.test");
  274 |   for (const privateText of [
  275 |     "PRIVATE-M14",
  276 |     "Yaw",
  277 |     "GA-2418",
  278 |     "financial approval",
  279 |   ])
  280 |     await expect(preview).not.toContainText(privateText);
  281 |   await shot(page, "A66-safe-recipient-preview-private-note-excluded.png");
  282 |   await accept(page);
  283 |   expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  284 |   await expect(card(page, "Customer-visible updates")).toContainText("Queued");
  285 |   await expect(card(page, "Current source obligations")).toContainText("Owed");
  286 |   await page
  287 |     .getByRole("button", { name: "Owner, follow-up and status", exact: true })
  288 |     .click();
  289 |   await page
  290 |     .getByLabel("Case status", { exact: true })
  291 |     .selectOption("Resolved");
  292 |   await page.getByLabel("Resolution/source evidence").fill("TEST-REPLY-ONLY");
  293 |   await page
  294 |     .getByLabel("Coordination reason", { exact: true })
  295 |     .fill("Reply alone must not complete outstanding handovers");
  296 |   await page
  297 |     .getByRole("button", { name: "Review case action", exact: true })
  298 |     .click();
  299 |   await expect(review(page).getByRole("alert")).toContainText(
  300 |     "source obligations",
  301 |   );
  302 |   await shot(page, "A66-reply-does-not-resolve-owed-handover.png");
  303 | });
  304 | 
  305 | test("B: actual A33 original/temporary handovers agree across support, customer, custody, recovery and deletion coordination", async ({
  306 |   page,
  307 | }) => {
  308 |   await load(page);
  309 |   await page.goto("/support/" + amaCase);
  310 |   const before = await state(page);
  311 |   await page
  312 |     .getByRole("link", { name: "Inspect DMP-M01 custody", exact: true })
  313 |     .click();
  314 |   await expect(page).toHaveURL(/bins\/DMP-M01/);
> 315 |   await expect(page.locator("main")).toContainText("Ready for return");
      |                                      ^ Error: expect(locator).toContainText(expected) failed
  316 |   await page
  317 |     .getByRole("link", { name: "Return to support", exact: true })
  318 |     .click();
  319 |   await page
  320 |     .getByRole("link", { name: "Return · RET-FEB-02", exact: true })
  321 |     .click();
  322 |   await physicalAction(page, "Prepare depot release", "DMP-M01");
  323 |   await physicalAction(page, "Confirm original handover", "DMP-M01");
  324 |   await page
  325 |     .getByRole("link", { name: "Return to support", exact: true })
  326 |     .click();
  327 |   const obligations = card(page, "Current source obligations");
  328 |   const original = obligations.getByRole("row").filter({ hasText: "DMP-M01" }),
  329 |     temporary = obligations
  330 |       .getByRole("row")
  331 |       .filter({ hasText: "TMP-M01" })
  332 |       .filter({ hasText: "Temporary retrieval" });
  333 |   await expect(original).toContainText("Fulfilled by accepted source");
  334 |   await expect(temporary).toContainText("Yes");
  335 |   await shot(page, "A66-original-returned-temporary-still-owed.png");
  336 |   await page.getByRole("link", { name: "Ama Mensah", exact: true }).click();
  337 |   await expect(page.locator("main")).toContainText("With Ama Mensah");
  338 |   await page
  339 |     .getByRole("link", { name: "Return to support", exact: true })
  340 |     .click();
  341 |   await page.getByRole("link", { name: "Recovery", exact: true }).click();
  342 |   const row = page
  343 |     .getByRole("region", { name: "Service recovery table", exact: true })
  344 |     .getByRole("row")
  345 |     .filter({ hasText: amaCase });
  346 |   await expect(row).toContainText("DMP-M01 · Original return · Fulfilled");
  347 |   await expect(row).toContainText("TMP-M01 · Temporary retrieval · Owed");
  348 |   await shot(page, "A67-original-fulfilled-temporary-owed.png");
  349 |   await row
  350 |     .getByRole("link", { name: "Return · RET-FEB-02", exact: true })
  351 |     .click();
  352 |   await physicalAction(page, "Confirm temporary retrieval", "TMP-M01");
  353 |   await physicalAction(
  354 |     page,
  355 |     "Record included rubbish",
  356 |     "TMP-M01",
  357 |     true,
  358 |   );
  359 |   await page
  360 |     .getByRole("link", { name: "Return to support", exact: true })
  361 |     .click();
  362 |   await expect(row).toContainText("TMP-M01 · Temporary retrieval · Fulfilled");
  363 |   await page
  364 |     .getByRole("link", { name: "Deletion requests", exact: true })
  365 |     .click();
  366 |   await expect(
  367 |     card(page, "Customer services and company property"),
  368 |   ).toContainText("retrieval Fulfilled");
  369 |   await shot(page, "A69-physical-outcomes-shared-custody-retained.png");
  370 |   const s = await state(page);
  371 |   for (const k of [
  372 |     "financialPayments",
  373 |     "financialEvents",
  374 |     "payments",
  375 |     "bookings",
  376 |     "entitlements",
  377 |     "entitlementEvents",
  378 |     "purchasingEvents",
  379 |     "treasuryEvents",
  380 |     "reportingEvents",
  381 |   ] as const)
  382 |     expect(s[k], k).toEqual(before[k]);
  383 | });
  384 | 
  385 | test("B: support resolution requires the actual completed linked handovers and creates no operation", async ({
  386 |   page,
  387 | }) => {
  388 |   let s = seedBusiness();
  389 |   for (const [bin, move] of [
  390 |     ["DMP-M01", "Depot released"],
  391 |     ["DMP-M01", "Original handed back"],
  392 |     ["TMP-M01", "Temporary collected"],
  393 |     ["TMP-M01", "Included rubbish handled"],
  394 |   ] as const)
  395 |     s = supportPhysical(s, bin, move);
  396 |   await load(page, s);
  397 |   await page.goto("/support/" + amaCase);
  398 |   await page
  399 |     .getByRole("button", { name: "Owner, follow-up and status", exact: true })
  400 |     .click();
  401 |   await page
  402 |     .getByLabel("Case status", { exact: true })
  403 |     .selectOption("Resolved");
  404 |   await page
  405 |     .getByLabel("Resolution/source evidence")
  406 |     .fill("TEST-ACCEPTED-HANDOVERS");
  407 |   await page
  408 |     .getByLabel("Coordination reason", { exact: true })
  409 |     .fill(
  410 |       "Resolve support record after source-confirmed original and temporary outcomes",
  411 |     );
  412 |   await page
  413 |     .getByRole("button", { name: "Review case action", exact: true })
  414 |     .click();
  415 |   await accept(page);
```