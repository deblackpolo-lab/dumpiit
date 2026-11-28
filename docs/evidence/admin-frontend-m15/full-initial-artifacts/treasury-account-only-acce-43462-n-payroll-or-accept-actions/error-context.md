# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: treasury.spec.ts >> account-only access masks payroll identities and cannot open payroll or accept actions
- Location: e2e\treasury.spec.ts:504:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "restricted"
Received string:    "This mock session cannot access this protected source. Required capability: payroll-read. No accepted record changed."
Timeout: 5000ms

Call log:
  - Expect "toContainText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')
    14 × locator resolved to <p role="alert">This mock session cannot access this protected so…</p>
       - unexpected value "This mock session cannot access this protected source. Required capability: payroll-read. No accepted record changed."

```

```yaml
- alert: "This mock session cannot access this protected source. Required capability: payroll-read. No accepted record changed."
```

# Test source

```ts
  409 | test("G/H: supplier2000 and settlement139 cashbook links retain payable,fees and customer sales without reposting", async ({
  410 |   page,
  411 | }) => {
  412 |   await page.goto("/money-accounts?source=SPAY-TCW-01");
  413 |   await expect(
  414 |     page.getByRole("link", { name: "Open source SPAY-TCW-01", exact: true }),
  415 |   ).toBeVisible();
  416 |   const old = await state(page);
  417 |   await shot(page, "A49-existing-supplier2000-source.png");
  418 |   await page
  419 |     .getByRole("link", { name: "Open source SPAY-TCW-01", exact: true })
  420 |     .click();
  421 |   await expect(page.getByText("GH₵5,200.00", { exact: true })).toBeVisible();
  422 |   await page
  423 |     .getByRole("link", { name: "Open supplier cashbook source", exact: true })
  424 |     .first()
  425 |     .click();
  426 |   await expect(
  427 |     page.getByRole("link", { name: "Open source SPAY-TCW-01", exact: true }),
  428 |   ).toBeVisible();
  429 |   await page.goto("/money-accounts?source=PAY-B01-03");
  430 |   await expect(
  431 |     page.getByRole("link", { name: "Open source SET-DEMO-01", exact: true }),
  432 |   ).toBeVisible();
  433 |   await shot(page, "A49-net139-no-extra-sale.png");
  434 |   await page
  435 |     .getByRole("link", { name: "Open source SET-DEMO-01", exact: true })
  436 |     .click();
  437 |   await expect(page.getByText("GH₵142.00", { exact: true })).toBeVisible();
  438 |   await expect(page.getByText("GH₵3.00", { exact: true })).toBeVisible();
  439 |   await expect(
  440 |     page
  441 |       .getByRole("heading", { name: "Payout components", exact: true })
  442 |       .locator("..")
  443 |       .getByText("GH₵139.00", { exact: true }),
  444 |   ).toBeVisible();
  445 |   expect((await state(page)).financialEvents).toEqual(old.financialEvents);
  446 |   expect((await state(page)).purchasingEvents).toEqual(old.purchasingEvents);
  447 | });
  448 | test("I: failed salary and pending/failed transfer preserve confirmed balances; reviewed retry succeeds", async ({
  449 |   page,
  450 | }) => {
  451 |   await approve(page);
  452 |   await salaryReason(page);
  453 |   await page
  454 |     .getByRole("button", {
  455 |       name: "Simulate salary processing SALPAY-YAW-500",
  456 |       exact: true,
  457 |     })
  458 |     .click();
  459 |   await accept(page);
  460 |   await page.locator(".account-button").click();
  461 |   await page.getByLabel("Fail next mock save").check();
  462 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  463 |   await page
  464 |     .getByRole("button", {
  465 |       name: "Review salary confirmation SALPAY-YAW-500",
  466 |       exact: true,
  467 |     })
  468 |     .click();
  469 |   await page
  470 |     .getByLabel(
  471 |       "I reviewed this synthetic payroll or money action and its separate effects",
  472 |     )
  473 |     .check();
  474 |   await page
  475 |     .getByRole("button", { name: "Accept treasury change", exact: true })
  476 |     .click();
  477 |   await expect(page.getByRole("alert")).toContainText("Simulated save failed");
  478 |   expect(salaryView(await state(page), "SAL-YAW-FEB")!.paid).toBe(0);
  479 |   await shot(page, "A47-failed-save-no-salary-payment.png");
  480 |   await page
  481 |     .getByRole("button", { name: "Accept treasury change", exact: true })
  482 |     .click();
  483 |   await expect(page.getByRole("dialog")).toHaveCount(0);
  484 |   await page.goto("/money-accounts");
  485 |   await transferReason(page);
  486 |   const before = companyMoney(await state(page)).total;
  487 |   await page
  488 |     .getByRole("button", {
  489 |       name: "Simulate transfer processing TRF-MOMO-BANK-500",
  490 |       exact: true,
  491 |     })
  492 |     .click();
  493 |   await accept(page);
  494 |   await page
  495 |     .getByRole("button", {
  496 |       name: "Record transfer failure TRF-MOMO-BANK-500",
  497 |       exact: true,
  498 |     })
  499 |     .click();
  500 |   await accept(page);
  501 |   expect(companyMoney(await state(page)).total).toBe(before);
  502 |   await shot(page, "A49-failed-transfer-no-movement.png");
  503 | });
  504 | test("account-only access masks payroll identities and cannot open payroll or accept actions", async ({
  505 |   page,
  506 | }) => {
  507 |   await salary500(page);
  508 |   await profile(page, "read-only");
> 509 |   await expect(page.getByRole("alert")).toContainText("restricted");
      |                                         ^ Error: expect(locator).toContainText(expected) failed
  510 |   await expect(page.getByText("SALPAY-YAW-500", { exact: false })).toHaveCount(
  511 |     0,
  512 |   );
  513 |   await page.getByRole("link", { name: "Money accounts", exact: true }).click();
  514 |   await expect(
  515 |     page.getByText("Restricted staff-finance source", { exact: false }),
  516 |   ).toHaveCount(2);
  517 |   await expect(page.getByText("SALPAY-YAW-500", { exact: false })).toHaveCount(
  518 |     0,
  519 |   );
  520 |   await expect(page.getByText("EMP-007", { exact: false })).toHaveCount(0);
  521 |   await shot(page, "A49-account-only-masked-staff.png");
  522 |   await transferReason(page);
  523 |   await page
  524 |     .getByRole("button", {
  525 |       name: "Simulate transfer processing TRF-MOMO-BANK-500",
  526 |       exact: true,
  527 |     })
  528 |     .click();
  529 |   await page
  530 |     .getByLabel(
  531 |       "I reviewed this synthetic payroll or money action and its separate effects",
  532 |     )
  533 |     .check();
  534 |   await page
  535 |     .getByRole("button", { name: "Accept treasury change", exact: true })
  536 |     .click();
  537 |   await expect(page.getByRole("alert")).toContainText("not authorised");
  538 |   await back(page);
  539 |   await page
  540 |     .getByRole("link", { name: "Dashboard", exact: true })
  541 |     .first()
  542 |     .click();
  543 |   await expect(page.getByText(/salary-confirm.*SALPAY-YAW/)).toHaveCount(0);
  544 | });
  545 | test("unmatched source account allocation has one money effect and no repeated expense payment", async ({
  546 |   page,
  547 | }) => {
  548 |   await page.goto("/money-accounts?source=DPAY-NET-180");
  549 |   await page
  550 |     .getByLabel("Source account EXPENSE:DPAY-NET-180", { exact: true })
  551 |     .selectOption("CASH-DEMO");
  552 |   await page
  553 |     .getByLabel("Account link evidence EXPENSE:DPAY-NET-180", { exact: true })
  554 |     .fill("B09 explicitly reviewed test account allocation");
  555 |   await page
  556 |     .getByLabel("Account link reason EXPENSE:DPAY-NET-180", { exact: true })
  557 |     .fill(
  558 |       "Preserve the existing confirmed source; no payable or expense effect",
  559 |     );
  560 |   await page
  561 |     .getByRole("button", {
  562 |       name: "Review source account DPAY-NET-180",
  563 |       exact: true,
  564 |     })
  565 |     .click();
  566 |   await accept(page);
  567 |   const s = await state(page);
  568 |   expect(accountView(s, "CASH-DEMO")!.closing).toBe(62000);
  569 |   expect(s.purchasingEvents).toEqual(seedBusiness().purchasingEvents);
  570 |   await expect(
  571 |     page.getByRole("button", {
  572 |       name: "Review source account DPAY-NET-180",
  573 |       exact: true,
  574 |     }),
  575 |   ).toHaveCount(0);
  576 |   await shot(page, "A49-linked-existing-payment180.png");
  577 | });
  578 | test("cash proposals remain pending until explicit owner-funding case confirmation; not customer revenue", async ({
  579 |   page,
  580 | }) => {
  581 |   await page.goto("/money-accounts");
  582 |   await page
  583 |     .getByRole("button", { name: "Record cash movement", exact: true })
  584 |     .click();
  585 |   await page
  586 |     .getByLabel("Cash review reason", { exact: true })
  587 |     .fill("Explicit100 owner-funding study; not a customer sale");
  588 |   const before = companyMoney(await state(page)).total;
  589 |   await page
  590 |     .getByRole("button", { name: "Review cash proposal", exact: true })
  591 |     .click();
  592 |   await accept(page);
  593 |   expect(companyMoney(await state(page)).total).toBe(before);
  594 |   await page
  595 |     .getByRole("button", { name: "Confirm test funding", exact: true })
  596 |     .click();
  597 |   await accept(page);
  598 |   expect(accountView(await state(page), "CASH-DEMO")!.closing).toBe(90000);
  599 |   expect((await state(page)).financialPayments).toEqual(
  600 |     seedBusiness().financialPayments,
  601 |   );
  602 |   await expect(
  603 |     page.getByText("CASH-FUNDING-100 · Confirmed", { exact: true }),
  604 |   ).toHaveCount(0);
  605 |   await shot(page, "A49-owner-funding100-not-revenue.png");
  606 | });
  607 | test("J: schema7 migration retains all earlier accepted sources without hydration writes, saves8 and confirmed reset restores coherent fixtures", async ({
  608 |   page,
  609 | }) => {
```