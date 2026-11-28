# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: workforce.spec.ts >> restricted personnel/pay/fuel, failed save and session recovery preserve accepted data and destination
- Location: e2e\workforce.spec.ts:459:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "Fuel source detail restricted"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')

```

```yaml
- link "Skip to content":
  - /url: "#main"
- complementary "Admin navigation":
  - text: Dumpiit
  - navigation:
    - link "Dashboard":
      - /url: /
    - paragraph: Operations
    - link "Bookings":
      - /url: /bookings
    - link "Dispatch":
      - /url: /dispatch
    - link "Routes & monitoring":
      - /url: /routes
    - link "Attention":
      - /url: /attention
    - link "Daily handover":
      - /url: /handover
    - paragraph: Services
    - link "Areas & calendar":
      - /url: /areas
    - link "Catalogue & pricing":
      - /url: /catalogue
    - link "Subscriptions":
      - /url: /subscriptions
    - paragraph: People & resources
    - link "Customers":
      - /url: /customers
    - link "Employees":
      - /url: /employees
    - link "Drivers & vehicles":
      - /url: /drivers
    - link "Vehicles":
      - /url: /vehicles
    - link "Bins & washing":
      - /url: /bins
    - paragraph: Finance
    - link "Payments & reports":
      - /url: /payments
    - link "Expenses & purchasing":
      - /url: /expenses
    - link "Payroll & accounts":
      - /url: /salary-periods
    - paragraph: Inventory & fuel
    - link "Stock & assets":
      - /url: /stock
    - link "Office fuel":
      - /url: /fuel
    - paragraph: Administration
    - button "Support & settings" [disabled]
  - paragraph: Other modules unavailable
  - button "Super Admin"
- banner:
  - search:
    - text: Search bookings
    - textbox "Search bookings":
      - /placeholder: Search bookings…
    - text: Ctrl K
  - text: Mock workspace
  - button "Notifications"
  - button "Super Admin"
- main:
  - heading "Vehicle details, maintenance and fuel history" [level=1]
  - paragraph: Mon 15 Feb 2027 · Spintex / Baatsona · Updated 10:40
  - link "Employees":
    - /url: /employees
  - link "Vehicles":
    - /url: /vehicles
  - link "Drivers":
    - /url: /drivers
  - link "Back to vehicles":
    - /url: /vehicles
  - heading "GA-2418-24 · Open-bed truck" [level=2]
  - paragraph: GA-2418-24 · Open-bed truck
  - button "Overview"
  - button "Maintenance"
  - button "Assignments"
  - button "Fuel issued" [pressed]
  - button "History"
  - heading "Fuel eligibility and issue references" [level=2]
  - paragraph: "Real fuel type: Unresolved · Not verified; no confirmed real issue permitted"
  - paragraph: Prior Diesel compatibility was a test-only FigCraft assumption. It is not vehicle configuration.
  - strong: FUEL-ISS-007 · 20 L issued · synthetic source
  - text: 2027-02-15 · Office containers → vehicle Actual consumption not recorded · Cost not loaded · Stock/tank balance not measured
  - button "View fuel source FUEL-ISS-007"
  - paragraph:
    - text: Purchases, receipts, vehicle issues, consumption, cost and stock are separate records.
    - link "Open office fuel issues":
      - /url: /fuel-issues
    - text: .
  - heading "Recorded physical bin transport" [level=2]
  - heading "Related expense sources" [level=2]
  - link "Open expenses":
    - /url: /expenses
  - paragraph: Expense records do not complete maintenance or change salaries.
  - heading "Accepted measured fuel issues and returns" [level=2]
  - paragraph: No accepted measured fuel issue in this milestone.
  - link "Office fuel issues":
    - /url: /fuel-issues
  - heading "Related inventory sources" [level=2]
  - link "Open canonical asset projection":
    - /url: /assets?q=GA-2418-24
  - paragraph: No additional cost, employee liability or substitute physical custody.
```

# Test source

```ts
  383 |     .getByLabel("Employee status", { exact: true })
  384 |     .selectOption("Left sample");
  385 |   await page
  386 |     .getByLabel("Employee change reason")
  387 |     .fill("Synthetic leaving review, explicit access follow-up needed");
  388 |   await page.getByRole("button", { name: "Review employee change" }).click();
  389 |   await expect(page.getByRole("dialog")).toContainText("RET-FEB-02");
  390 |   await confirm(page);
  391 |   await page
  392 |     .getByRole("link", { name: "Open linked Driver DRV-007", exact: true })
  393 |     .click();
  394 |   await expect(page.getByText("Operational access: Authorised")).toBeVisible();
  395 |   await expect(page.getByText(/Employment: Left sample/)).toContainText(
  396 |     "New dispatch blocked",
  397 |   );
  398 |   await page.goto("/dispatch?booking=COL-B01-03");
  399 |   await page
  400 |     .getByLabel("Company driver", { exact: true })
  401 |     .selectOption("DRV-007");
  402 |   await page
  403 |     .getByLabel("Company vehicle", { exact: true })
  404 |     .selectOption("GA-2418-24");
  405 |   await page
  406 |     .getByRole("button", { name: "Review assignment", exact: true })
  407 |     .click();
  408 |   await expect(page.getByRole("alert")).toContainText("authorised");
  409 |   const s = await state(page);
  410 |   expect(s.drivers[0].authorised).toBe(true);
  411 |   expect(s.assignments).toHaveLength(2);
  412 |   expect(s.payReferences).toHaveLength(3);
  413 |   await page.goto("/employees/EMP-007?tab=History");
  414 |   await shot(page, "A25-employment-access-review.png");
  415 | });
  416 | test("schema3 accepted customer/custody/pricing data migrates without hydration writes and later saves schema6", async ({
  417 |   page,
  418 | }) => {
  419 |   await page.goto("/customers/CUS-AMA?tab=Bins");
  420 |   await returnAma(page);
  421 |   await page.goto("/customers/CUS-AMA?tab=Bins");
  422 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  423 |   const current = await state(page),
  424 |     old = legacySnapshot(current, 3),
  425 |     raw = JSON.stringify({
  426 |       version: 3,
  427 |       dataset: "dumpiit-synthetic-demo",
  428 |       business: old,
  429 |     });
  430 |   await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), {
  431 |     key,
  432 |     raw,
  433 |   });
  434 |   await page.reload();
  435 |   expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBe(
  436 |     raw,
  437 |   );
  438 |   await expect(page.getByText("DMP-M01 · With Ama Mensah", {exact:true})).toBeVisible();
  439 |   await page.goto("/employees/EMP-007");
  440 |   await page.getByRole("button", { name: "Edit employee / status" }).click();
  441 |   await page.getByLabel("Employee phone").fill("+233 000 000 000");
  442 |   await page
  443 |     .getByLabel("Employee change reason")
  444 |     .fill("Post-migration profile update");
  445 |   await page.getByRole("button", { name: "Review employee change" }).click();
  446 |   await confirm(page);
  447 |   expect(
  448 |     await page.evaluate(
  449 |       (key) => JSON.parse(localStorage.getItem(key)!).version,
  450 |       key,
  451 |     ),
  452 |   ).toBe(10);
  453 |   const n = await state(page);
  454 |   expect(n.bins).toEqual(old.bins);
  455 |   expect(n.bookings).toEqual(old.bookings);
  456 |   expect(n.subscriptions).toEqual(old.subscriptions);
  457 |   expect(n.pricingVersions).toEqual(old.pricingVersions);
  458 | });
  459 | test("restricted personnel/pay/fuel, failed save and session recovery preserve accepted data and destination", async ({
  460 |   page,
  461 | }) => {
  462 |   await page.goto("/employees/EMP-007?tab=Pay+history");
  463 |   await page
  464 |     .getByRole("button", { name: "View pay source B05-PAY-EMP007-JAN" })
  465 |     .click();
  466 |   await expect(page.getByRole("dialog")).toContainText("Paid");
  467 |   await page.getByRole("button", { name: "Close dialog" }).click();
  468 |   await page.locator(".account-button").click();
  469 |   await page.getByLabel("Mock permission profile").selectOption("read-only");
  470 |   await page.getByRole("button", { name: "Close dialog" }).click();
  471 |   await expect(page.getByRole("alert")).toContainText(
  472 |     "Personnel details restricted",
  473 |   );
  474 |   await expect(page.getByText("B05-PAY-EMP007-JAN")).toHaveCount(0);
  475 |   await page
  476 |     .locator("main")
  477 |     .getByRole("link", { name: "Vehicles", exact: true })
  478 |     .click();
  479 |   await page
  480 |     .getByRole("link", { name: "Open GA-2418-24", exact: true })
  481 |     .click();
  482 |   await page.getByRole("button", { name: "Fuel issued", exact: true }).click();
> 483 |   await expect(page.getByRole("alert")).toContainText(
      |                                         ^ Error: expect(locator).toContainText(expected) failed
  484 |     "Fuel source detail restricted",
  485 |   );
  486 |   await page.locator(".account-button").click();
  487 |   await page.getByLabel("Mock permission profile").selectOption("full");
  488 |   await page.getByRole("button", { name: "Close dialog" }).click();
  489 |   await page.goto("/employees/EMP-007");
  490 |   await page.getByRole("button", { name: "Edit employee / status" }).click();
  491 |   await page.getByLabel("Employee phone").fill("+233 000 000 000");
  492 |   await page.getByLabel("Employee change reason").fill("Failure fixture");
  493 |   await page.locator(".account-button").click();
  494 |   await page.getByLabel("Fail next mock save").check();
  495 |   await page.getByRole("button", { name: "Close dialog" }).click();
  496 |   await page.getByRole("button", { name: "Review employee change" }).click();
  497 |   await page.getByRole("button", { name: "Confirm reviewed change" }).click();
  498 |   await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  499 |   await page.getByRole("button", { name: "Back to edit" }).click();
  500 |   await expect(page.getByLabel("Employee phone")).toHaveValue(
  501 |     "+233 000 000 000",
  502 |   );
  503 |   await page.getByRole("button", { name: "Review employee change" }).click();
  504 |   await confirm(page);
  505 |   await page.goto("/vehicles/GA-2418-24?tab=Maintenance");
  506 |   await page.locator(".account-button").click();
  507 |   await page.getByRole("button", { name: "Expire sample session" }).click();
  508 |   await page.getByRole("button", { name: "Resume sample session" }).click();
  509 |   await page.getByRole("button", { name: "Continue", exact: true }).click();
  510 |   await page.getByLabel("Email code").fill("246810");
  511 |   await page.getByRole("button", { name: "Verify and sign in" }).click();
  512 |   await expect(page).toHaveURL(/vehicles\/GA-2418-24\?tab=Maintenance$/);
  513 | });
  514 | test("dated restrictions block the selected booking window; switching back to all dates ignores hidden blank times", async ({
  515 |   page,
  516 | }) => {
  517 |   const id = await newIssue(page);
  518 |   await page
  519 |     .getByRole("button", { name: `Review restriction for ${id}`, exact: true })
  520 |     .click();
  521 |   await page.getByLabel("Specific date and window").check();
  522 |   await page
  523 |     .getByLabel("Restriction reason")
  524 |     .fill("Synthetic dated vehicle restriction");
  525 |   await page
  526 |     .getByRole("button", { name: "Review vehicle restriction", exact: true })
  527 |     .click();
  528 |   await expect(page.getByRole("dialog")).toContainText("09:00–12:00");
  529 |   await confirm(page);
  530 |   const before = await state(page);
  531 |   expect(
  532 |     before.vehicles.find((v: { id: string }) => v.id === "GA-2418-24")
  533 |       .available,
  534 |   ).toBe(true);
  535 |   await page.goto("/dispatch?booking=COL-B01-03");
  536 |   await page
  537 |     .getByLabel("Company driver", { exact: true })
  538 |     .selectOption("DRV-007");
  539 |   await page
  540 |     .getByLabel("Company vehicle", { exact: true })
  541 |     .selectOption("GA-2418-24");
  542 |   await page
  543 |     .getByRole("button", { name: "Review assignment", exact: true })
  544 |     .click();
  545 |   await expect(page.getByRole("alert")).toContainText("Vehicle unavailable");
  546 |   await page.goto("/vehicles/GA-2418-24?tab=Maintenance");
  547 |   await shot(page, "A27-dated-restriction.png");
  548 |   await page.goto("/vehicles/GA-3260-24");
  549 |   await page.getByRole("button", { name: "Propose unavailability" }).click();
  550 |   await page.getByLabel("Specific date and window").check();
  551 |   await page.getByLabel("Restriction start").fill("");
  552 |   await page.getByLabel("Restriction end").fill("");
  553 |   await page.getByLabel("Specific date and window").uncheck();
  554 |   await page
  555 |     .getByLabel("Restriction reason")
  556 |     .fill("All dates until review, prior configuration still unresolved");
  557 |   await page
  558 |     .getByRole("button", { name: "Review vehicle restriction", exact: true })
  559 |     .click();
  560 |   await confirm(page);
  561 |   await page.reload();
  562 |   const s = await state(page);
  563 |   expect(
  564 |     s.vehicleRestrictions.find(
  565 |       (r: { vehicleId: string }) => r.vehicleId === "GA-3260-24",
  566 |     ),
  567 |   ).toMatchObject({ date: null, start: 0, end: 1440 });
  568 |   await expect(page.getByRole("alert")).toHaveCount(0);
  569 | });
  570 | test("all four primaries have readable controls at 1024px without page overflow", async ({
  571 |   page,
  572 | }) => {
  573 |   await page.setViewportSize({ width: 1024, height: 900 });
  574 |   const errors: string[] = [];
  575 |   page.on("pageerror", (e) => errors.push(e.message));
  576 |   for (const [route, id, title] of [
  577 |     ["/employees", "A24", "Employees"],
  578 |     ["/employees/EMP-007", "A25", "Employee profile and pay history"],
  579 |     ["/vehicles", "A26", "Vehicles"],
  580 |     [
  581 |       "/vehicles/GA-2418-24",
  582 |       "A27",
  583 |       "Vehicle details, maintenance and fuel history",
```