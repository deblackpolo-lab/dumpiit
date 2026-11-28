# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: operations.spec.ts >> conflicts and failed saves retain the draft and accepted assignments
- Location: e2e\operations.spec.ts:372:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.record-row').filter({ hasText: 'Accepted' })
Expected: 1
Received: 2
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('.record-row').filter({ hasText: 'Accepted' }) with timeout 5000ms
  - waiting for locator('.record-row').filter({ hasText: 'Accepted' })
    14 × locator resolved to 2 elements
       - unexpected value "2"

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
        - link "Support" [ref=e100] [cursor=pointer]:
          - /url: /support
        - link "Settings" [ref=e104] [cursor=pointer]:
          - /url: /settings
    - generic [ref=e108]:
      - paragraph [ref=e109]: Other modules unavailable
      - button "Super Admin" [ref=e110] [cursor=pointer]
  - banner [ref=e112]:
    - search [ref=e113]:
      - generic [ref=e114]: Search bookings
      - textbox "Search bookings" [ref=e115]:
        - /placeholder: Search bookings…
      - generic [ref=e116]: Ctrl K
    - generic [ref=e117]: Mock workspace
    - button "Notifications" [ref=e118] [cursor=pointer]
    - button "Super Admin" [ref=e121] [cursor=pointer]
  - main [ref=e122]:
    - generic [ref=e123]:
      - generic [ref=e124]:
        - heading "Dispatch and assignment" [level=1] [ref=e125]
        - paragraph [ref=e126]: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
      - generic [ref=e127]: 15 Feb · Spintex / Baatsona
    - generic [ref=e128]:
      - strong [ref=e129]: 1 eligible unassigned collections
      - link "View assigned route" [ref=e130] [cursor=pointer]:
        - /url: /routes
    - generic [ref=e131]:
      - generic [ref=e132]:
        - heading "Collections" [level=2] [ref=e133]
        - generic [ref=e134]:
          - generic [ref=e135]:
            - checkbox "Abena Addo" [checked] [ref=e136]
            - text: Abena Addo
          - paragraph [ref=e137]: COL-B01-05 · 09:00–12:00 · Spintex / Baatsona
          - paragraph [ref=e138]: 1 medium · Covered · Confirmed
          - link "Inspect booking" [ref=e139] [cursor=pointer]:
            - /url: /bookings/COL-B01-05
        - generic [ref=e140]:
          - generic [ref=e141]:
            - checkbox "Kojo Addy" [ref=e142]
            - text: Kojo Addy
          - paragraph [ref=e143]: PAY-B01-06 · Requested 11:00 · Spintex / Baatsona
          - paragraph [ref=e144]: Capacity unresolved · Paid · Needs resolution
          - paragraph [ref=e145]: Needs eligibility review; no confirmed assignment permitted.
          - link "Inspect booking" [ref=e146] [cursor=pointer]:
            - /url: /bookings/PAY-B01-06
        - generic [ref=e147]:
          - button "Select eligible group" [ref=e148] [cursor=pointer]
          - button "Clear selection" [ref=e149] [cursor=pointer]
      - generic [ref=e150]:
        - heading "Assignment review" [level=2] [ref=e151]
        - paragraph [ref=e152]: 1 selected
        - generic [ref=e153]:
          - generic [ref=e154]: Company driver
          - combobox "Company driver" [ref=e155] [cursor=pointer]:
            - option "Select company driver"
            - option "Yaw Owusu · DRV-007 · Busy" [selected]
            - option "Kwame Adu · DRV-008 · Busy"
        - generic [ref=e156]:
          - generic [ref=e157]: Company vehicle
          - combobox "Company vehicle" [ref=e158] [cursor=pointer]:
            - option "Select company vehicle"
            - option "GA-2418-24 · Open-bed truck · Conflict" [selected]
            - option "GA-3260-24 · Company vehicle · Unavailable for new work · Unavailable / restricted · Conflict"
            - option "GA-DEMO-10 · Open-bed truck · Unavailable / restricted"
            - option "GA-DEMO-11 · Box truck · Unavailable / restricted"
        - paragraph [ref=e159]: "Test-only compatibility: one medium bin per selected eligible B01 job. No general vehicle-capacity policy is configured."
        - generic [ref=e160]:
          - button "Review assignment" [active] [ref=e161] [cursor=pointer]
          - button "Refresh availability" [ref=e162] [cursor=pointer]
        - alert [ref=e163]: Driver conflict with de6bc9c7-5a83-4bbf-be4d-7fc739836ba8. Vehicle conflict with de6bc9c7-5a83-4bbf-be4d-7fc739836ba8.
    - generic [ref=e164]:
      - heading "Assigned work" [level=2] [ref=e165]
      - generic [ref=e166]:
        - generic [ref=e167]: ASG-M5-COMPLETED · Yaw Owusu · GA-2418-24
        - generic [ref=e168]: Kofi Owusu, Baatsona Clinic
        - link "Inspect assignment" [ref=e169] [cursor=pointer]:
          - /url: /routes?assignment=ASG-M5-COMPLETED
        - button "Reassign COL-M5-01" [disabled] [ref=e170]
        - paragraph [ref=e171]: "COL-M5-01: Completed — locked"
        - button "Reassign COL-M5-04" [disabled] [ref=e172]
        - paragraph [ref=e173]: "COL-M5-04: Completed — locked"
      - generic [ref=e174]:
        - generic [ref=e175]: ASG-B01-KWESI · Kwame Adu · GA-3260-24
        - generic [ref=e176]: Kwesi Appiah
        - link "Inspect assignment" [ref=e177] [cursor=pointer]:
          - /url: /routes?assignment=ASG-B01-KWESI
        - button "Reassign COL-B01-04" [disabled] [ref=e178]
        - paragraph [ref=e179]: "COL-B01-04: In progress or uncertain — investigation required (O8)"
      - generic [ref=e180]:
        - generic [ref=e181]: de6bc9c7-5a83-4bbf-be4d-7fc739836ba8 · Yaw Owusu · GA-2418-24
        - generic [ref=e182]: Adjoa Asare
        - link "Inspect assignment" [ref=e183] [cursor=pointer]:
          - /url: /routes?assignment=de6bc9c7-5a83-4bbf-be4d-7fc739836ba8
        - button "Reassign COL-B01-03" [ref=e184] [cursor=pointer]
    - generic [ref=e185]:
      - heading "Assignment attempts" [level=2] [ref=e186]
      - generic [ref=e187]:
        - strong [ref=e188]: Rejected
        - generic [ref=e189]: COL-B01-05
        - generic [ref=e190]: Driver conflict with de6bc9c7-5a83-4bbf-be4d-7fc739836ba8. Vehicle conflict with de6bc9c7-5a83-4bbf-be4d-7fc739836ba8.
      - generic [ref=e191]:
        - strong [ref=e192]: Accepted
        - generic [ref=e193]: COL-B01-03
        - generic [ref=e194]: Internal assignment saved; collection is not completed.
      - generic [ref=e195]:
        - strong [ref=e196]: Failed
        - generic [ref=e197]: COL-B01-03
        - generic [ref=e198]: Simulated save failed. Records and selection are retained.
    - generic [ref=e199]:
      - heading "Assignment history" [level=2] [ref=e200]
      - generic [ref=e201]:
        - strong [ref=e202]: "de6bc9c7-5a83-4bbf-be4d-7fc739836ba8 · Current membership: COL-B01-03"
        - generic [ref=e203]: Yaw Owusu · GA-2418-24 · 2027-02-15
        - generic [ref=e204]: COL-B01-03
        - generic [ref=e205]: Original accepted source; actor/time not recorded in this retained assignment.
        - link "Open current route de6bc9c7-5a83-4bbf-be4d-7fc739836ba8" [ref=e206] [cursor=pointer]:
          - /url: /routes?route=SPF-01%7C2027-02-15%7CDRV-007%7CGA-2418-24
```

# Test source

```ts
  306 |   page,
  307 | }) => {
  308 |   await page.goto("/dispatch");
  309 |   await page.getByRole("button", { name: "Select eligible group" }).click();
  310 |   await resources(page);
  311 |   await page
  312 |     .getByRole("button", { name: "Review assignment", exact: true })
  313 |     .click();
  314 |   await page
  315 |     .getByRole("button", { name: "Confirm assignment", exact: true })
  316 |     .click();
  317 |   await page
  318 |     .getByRole("link", { name: "Routes & monitoring", exact: true })
  319 |     .click();
  320 |   await complete(page, "Adjoa Asare", true);
  321 |   await complete(page, "Abena Addo");
  322 |   await complete(page, "Kwesi Appiah", false, true);
  323 |   await page.locator(".account-button").click();
  324 |   await page
  325 |     .getByRole("checkbox", { name: "Two pending driver actions fixture" })
  326 |     .check();
  327 |   await page.keyboard.press("Escape");
  328 |   await page.getByRole("link", { name: "Daily handover", exact: true }).click();
  329 |   await expect(
  330 |     page.getByText("0 outstanding collections", { exact: true }),
  331 |   ).toBeVisible();
  332 |   await page
  333 |     .getByLabel("Handover note (required)")
  334 |     .fill(
  335 |       "Office operations retains the three original returns, temporary retrieval and pending actions.",
  336 |     );
  337 |   await page
  338 |     .getByRole("button", { name: "Review and record handover" })
  339 |     .click();
  340 |   await page
  341 |     .getByRole("button", { name: "Record handover", exact: true })
  342 |     .click();
  343 |   await expect(page.getByRole("alert")).toContainText("acknowledge");
  344 |   await page
  345 |     .getByRole("checkbox", { name: /I reviewed the listed unfinished work/ })
  346 |     .check();
  347 |   await page
  348 |     .getByRole("button", { name: "Record handover", exact: true })
  349 |     .click();
  350 |   await expect(
  351 |     page.getByText("Review recorded", { exact: true }),
  352 |   ).toBeVisible();
  353 |   await expect(page.getByText(/Recorded snapshot:/)).toContainText(
  354 |     "0 unfinished collections, 3 originals owed, 1 temporary retrievals, 2 pending actions",
  355 |   );
  356 |   await page.evaluate(() => window.scrollTo(0, 0));
  357 |   await capture(page, {
  358 |     path: path.join(output, "A08-handover-recorded.png"),
  359 |     fullPage: true,
  360 |   });
  361 |   await page.getByRole("link", { name: "Inspect bin work" }).first().click();
  362 |   await expect(
  363 |     page.getByRole("button", { name: "Bin work", exact: true }),
  364 |   ).toHaveAttribute("aria-pressed", "true");
  365 |   await expect(
  366 |     page.locator(".record-row").filter({ hasText: "DMP-M01" }),
  367 |   ).toContainText("Original still owed");
  368 |   await expect(
  369 |     page.locator(".record-row").filter({ hasText: "DMP-M01" }),
  370 |   ).toContainText("retrieval owed");
  371 | });
  372 | test("conflicts and failed saves retain the draft and accepted assignments", async ({
  373 |   page,
  374 | }) => {
  375 |   await page.goto("/dispatch?booking=COL-B01-03");
  376 |   await resources(page);
  377 |   await page.locator(".account-button").click();
  378 |   await page.getByRole("checkbox", { name: "Fail next mock save" }).check();
  379 |   await page.keyboard.press("Escape");
  380 |   await page
  381 |     .getByRole("button", { name: "Review assignment", exact: true })
  382 |     .click();
  383 |   await page
  384 |     .getByRole("button", { name: "Confirm assignment", exact: true })
  385 |     .click();
  386 |   await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
  387 |     "Simulated save failed",
  388 |   );
  389 |   await page
  390 |     .getByRole("button", { name: "Refresh review", exact: true })
  391 |     .click();
  392 |   await page
  393 |     .getByRole("button", { name: "Confirm assignment", exact: true })
  394 |     .click();
  395 |   await expect(page.getByRole("status")).toContainText(
  396 |     "Internal assignment accepted",
  397 |   );
  398 |   await page.getByRole("checkbox", { name: "Abena Addo", exact: true }).check();
  399 |   await page
  400 |     .getByRole("button", { name: "Review assignment", exact: true })
  401 |     .click();
  402 |   await expect(page.getByRole("alert")).toContainText("Driver conflict");
  403 |   await expect(page.getByRole("alert")).toContainText("Vehicle conflict");
  404 |   await expect(
  405 |     page.locator(".record-row").filter({ hasText: "Accepted" }),
> 406 |   ).toHaveCount(1);
      |     ^ Error: expect(locator).toHaveCount(expected) failed
  407 | });
  408 | test("investigation updates shared history without resolving payment, capacity or custody", async ({
  409 |   page,
  410 | }) => {
  411 |   await page.goto("/attention");
  412 |   await page
  413 |     .getByRole("textbox", { name: "Search issue, customer or source" })
  414 |     .fill("Kojo");
  415 |   await page
  416 |     .getByRole("button", { name: "Inspect issue EXC-B01-06", exact: true })
  417 |     .click();
  418 |   await page.getByLabel("Follow-up owner").fill("Office operations");
  419 |   await page.getByLabel("Next action").fill("Review configured capacity");
  420 |   await page
  421 |     .getByLabel("Investigation note")
  422 |     .fill("Receipt retained; no service promise or refund made.");
  423 |   await page.getByRole("button", { name: "Record investigation" }).click();
  424 |   await expect(
  425 |     page.getByRole("row").filter({ hasText: "EXC-B01-06" }),
  426 |   ).toContainText("Under review");
  427 |   await page.evaluate(() => window.scrollTo(0, 0));
  428 |   await capture(page, {
  429 |     path: path.join(output, "A07-investigation-recorded.png"),
  430 |     fullPage: true,
  431 |   });
  432 |   await page.getByRole("link", { name: "Bookings", exact: true }).click();
  433 |   await page.getByRole("link", { name: "Open Kojo Addy booking" }).click();
  434 |   await expect(page.locator(".detail-summary")).toContainText(
  435 |     "Needs resolution",
  436 |   );
  437 |   await page.getByRole("tab", { name: "History", exact: true }).click();
  438 |   await expect(page.getByRole("tabpanel")).toContainText(
  439 |     "Receipt retained; no service promise or refund made.",
  440 |   );
  441 | });
  442 | test("mock sign-out denies unknown staff and restores the exact record with read-only permissions", async ({
  443 |   page,
  444 | }) => {
  445 |   await page.goto("/routes?booking=COL-B01-04");
  446 |   await page.locator(".account-button").click();
  447 |   await page.getByRole("button", { name: "Sign out", exact: true }).click();
  448 |   await page.getByRole("button", { name: "Sign out", exact: true }).click();
  449 |   await page.getByLabel("Staff email address").fill("stranger@example.test");
  450 |   await page.getByRole("button", { name: "Continue", exact: true }).click();
  451 |   await expect(page.getByRole("alert")).toContainText("not authorised");
  452 |   await signIn(page, "readonly@example.test");
  453 |   await expect(page).toHaveURL(/\/routes\?booking=COL-B01-04$/);
  454 |   await expect(
  455 |     page.getByRole("button", { name: "Record Arrived" }),
  456 |   ).toBeDisabled();
  457 |   await expect(
  458 |     page.getByText("Restricted action: read-only mock profile."),
  459 |   ).toBeVisible();
  460 | });
  461 | test("reset is explicit and representative new screens remain operable at 1024px", async ({
  462 |   page,
  463 | }) => {
  464 |   await assignOne(page);
  465 |   await page.locator(".account-button").click();
  466 |   await page.getByRole("button", { name: "Reset Demo Data" }).click();
  467 |   await page.getByRole("button", { name: "Keep local work" }).click();
  468 |   await page
  469 |     .getByRole("link", { name: "Routes & monitoring", exact: true })
  470 |     .click();
  471 |   await expect(
  472 |     page.getByRole("button", { name: "Monitor Adjoa Asare" }),
  473 |   ).toBeVisible();
  474 |   await page.locator(".account-button").click();
  475 |   await page.getByRole("button", { name: "Reset Demo Data" }).click();
  476 |   await page.getByRole("button", { name: "Confirm Reset Demo Data" }).click();
  477 |   await expect(
  478 |     page.locator(".metric").filter({ hasText: "Unassigned" }),
  479 |   ).toContainText("2");
  480 |   await page.setViewportSize({ width: 1024, height: 900 });
  481 |   for (const [id, url, heading] of [
  482 |     ["A04", "/dispatch", "Dispatch and assignment"],
  483 |     ["A05", "/routes", "Routes & monitoring"],
  484 |     ["A06", "/access", "Sign in"],
  485 |     ["A07", "/attention", "Attention and exceptions"],
  486 |     ["A08", "/handover", "Daily close and handover"],
  487 |   ]) {
  488 |     await page.goto(url);
  489 |     await expect(
  490 |       page.getByRole("heading", { level: 1, name: heading, exact: true }),
  491 |     ).toBeVisible();
  492 |     expect(
  493 |       await page.evaluate(() => document.documentElement.scrollWidth),
  494 |     ).toBeLessThanOrEqual(1024);
  495 |     await page.evaluate(() => window.scrollTo(0, 0));
  496 |     await capture(page, {
  497 |       path: path.join(output, `${id}-1024.png`),
  498 |       fullPage: true,
  499 |     });
  500 |   }
  501 | });
  502 | 
  503 | 
  504 | 
  505 | 
```