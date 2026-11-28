# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: support.spec.ts >> E: failed reminder retains its original snapshot through correlated retry, failure, sent/unknown and explicit synthetic delivery
- Location: e2e\support.spec.ts:479:1

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Booking · COL-SUB-AMA03', exact: true }) resolved to 2 elements:
    1) <a data-discover="true" href="/bookings/COL-SUB-AMA03">Booking · COL-SUB-AMA03</a> aka getByRole('region', { name: 'Notification history table' }).getByRole('link', { name: 'Booking · COL-SUB-AMA03' })
    2) <a data-discover="true" href="/bookings/COL-SUB-AMA03">Booking · COL-SUB-AMA03</a> aka getByRole('dialog').getByRole('link', { name: 'Booking · COL-SUB-AMA03' })

Call log:
  - waiting for getByRole('link', { name: 'Booking · COL-SUB-AMA03', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
          - generic "Settings — not implemented in this milestone" [ref=e104]:
            - button "Settings" [disabled] [ref=e105]:
              - generic [aria-hidden] [ref=e107]: —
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
        - generic [ref=e125]:
          - heading "Notifications and templates" [level=1] [ref=e126]
          - paragraph [ref=e127]: 19 Feb · Spintex / Baatsona · Updated 10:40
        - navigation "Support navigation" [ref=e128]:
          - link "Cases" [ref=e129] [cursor=pointer]:
            - /url: /support
          - link "Recovery" [ref=e130] [cursor=pointer]:
            - /url: /service-recovery
          - link "Notifications" [ref=e131] [cursor=pointer]:
            - /url: /notifications
          - link "Deletion requests" [ref=e132] [cursor=pointer]:
            - /url: /deletion-requests
        - paragraph [ref=e133]: Synthetic fixture clock:19 February2027 ·13:30 UTC. Communications and coordination are mock records.
        - generic [ref=e134]:
          - button "Notification history" [ref=e135] [cursor=pointer]
          - button "Template library" [ref=e136] [cursor=pointer]
        - generic [ref=e137]:
          - generic [ref=e138]:
            - text: Find notification or recipient
            - textbox "Find notification or recipient" [ref=e139]
          - generic [ref=e140]:
            - text: Notification state filter
            - combobox "Notification state filter" [ref=e141] [cursor=pointer]:
              - option "All states" [selected]
              - option "Draft"
              - option "Queued"
              - option "Processing"
              - option "Sent"
              - option "Delivery unknown"
              - option "Delivery confirmed"
              - option "Failed"
              - option "Retry pending"
              - option "Cancelled"
          - button "Clear notification filters" [ref=e142] [cursor=pointer]
          - button "New notification draft" [ref=e143] [cursor=pointer]
        - paragraph [ref=e144]: Scroll horizontally for more columns.
        - region "Notification history table" [ref=e145]:
          - table [ref=e146]:
            - rowgroup [ref=e147]:
              - row [ref=e148]:
                - columnheader "Notification / recipient" [ref=e149]
                - columnheader "Source / trigger" [ref=e150]
                - columnheader "Template / channel" [ref=e151]
                - columnheader "Attempt / delivery" [ref=e152]
            - rowgroup [ref=e153]:
              - row [ref=e154]:
                - cell [ref=e155]:
                  - button "NOT-SUP-DEMO-02" [ref=e156] [cursor=pointer]
                  - paragraph [ref=e157]: ama.mensah@example.test
                - cell [ref=e158]:
                  - link "Booking · COL-SUB-AMA03" [ref=e159] [cursor=pointer]:
                    - /url: /bookings/COL-SUB-AMA03
                  - paragraph [ref=e160]: B13-RETAINED-TEST-NOT-SUP-DEMO-02
                - cell [ref=e161]:
                  - text: TPL-COLLECTION-REMINDER-v1
                  - paragraph [ref=e162]: Email · mock transport
                - cell [ref=e163]:
                  - text: Failed
                  - paragraph [ref=e164]: No confirmed delivery
              - row [ref=e165]:
                - cell [ref=e166]:
                  - button "NOT-SUP-DEMO-03" [ref=e167] [cursor=pointer]
                  - paragraph [ref=e168]: TEST-PUSH:CUS-AMA
                - cell [ref=e169]:
                  - link "Return · RET-FEB-02" [ref=e170] [cursor=pointer]:
                    - /url: /returns/RET-FEB-02
                  - paragraph [ref=e171]: B13-RETAINED-TEST-NOT-SUP-DEMO-03
                - cell [ref=e172]:
                  - text: TPL-BIN-READY-FOR-RETURN-v1
                  - paragraph [ref=e173]: Push · mock transport
                - cell [ref=e174]:
                  - text: Sent
                  - paragraph [ref=e175]: Delivery unknown
  - dialog "Notification NOT-SUP-DEMO-02" [ref=e176]:
    - generic [ref=e177]:
      - heading "Notification NOT-SUP-DEMO-02" [level=2] [ref=e178]
      - button "Close dialog" [active] [ref=e179] [cursor=pointer]
    - region "Customer recipient preview" [ref=e182]:
      - generic [ref=e183]:
        - generic [ref=e184]:
          - term [ref=e185]: Recipient
          - definition [ref=e186]: ama.mensah@example.test
        - generic [ref=e187]:
          - term [ref=e188]: Channel
          - definition [ref=e189]: Email · synthetic only
        - generic [ref=e190]:
          - term [ref=e191]: Template version
          - definition [ref=e192]: TPL-COLLECTION-REMINDER-v1
        - generic [ref=e193]:
          - term [ref=e194]: Source
          - definition [ref=e195]: COL-SUB-AMA03
        - generic [ref=e196]:
          - term [ref=e197]: Subject
          - definition [ref=e198]: Collection reminder · COL-SUB-AMA03
      - paragraph [ref=e199]: "Hello Ama Mensah, Collection reminder: COL-SUB-AMA03. Service context: 2027-02-19."
      - paragraph [ref=e200]: Preview only. A transport attempt is separate from evidenced delivery.
    - link "Booking · COL-SUB-AMA03" [ref=e201] [cursor=pointer]:
      - /url: /bookings/COL-SUB-AMA03
    - paragraph [ref=e202]: "Current state: Failed. A send attempt is not confirmed delivery."
    - paragraph [ref=e203]: Scroll horizontally for more columns.
    - region "Notification attempt table" [ref=e204]:
      - table [ref=e205]:
        - rowgroup [ref=e206]:
          - row [ref=e207]:
            - columnheader "Attempt / correlation" [ref=e208]
            - columnheader "State / time" [ref=e209]
            - columnheader "Evidence / reason" [ref=e210]
        - rowgroup [ref=e211]:
          - row [ref=e212]:
            - cell [ref=e213]:
              - text: ATT-NOT-SUP-DEMO-02-1
              - paragraph [ref=e214]: Original attempt
            - cell [ref=e215]:
              - text: Failed
              - paragraph [ref=e216]: 2027-02-19T13:00:00Z
            - cell [ref=e217]:
              - text: TEST-TRANSPORT-FAILURE
              - paragraph [ref=e218]: Synthetic temporary transport failure; no delivery
    - generic [ref=e219]:
      - text: Notification action reason
      - textbox "Notification action reason" [ref=e220]
    - generic [ref=e221]:
      - text: "Outcome evidence (TEST- transport / TEST-DELIVERY: receipt)"
      - 'textbox "Outcome evidence (TEST- transport / TEST-DELIVERY: receipt)" [ref=e222]'
    - generic [ref=e223]:
      - text: Retry attempt reference
      - textbox "Retry attempt reference" [ref=e224]: ATT-40d55709-b893-4892-80a5-0b94ba3630f4
    - button "Review synthetic retry" [ref=e225] [cursor=pointer]
    - button "Recheck recorded outcome" [ref=e227] [cursor=pointer]
    - generic [ref=e228]:
      - heading "Coordination history" [level=2] [ref=e229]
      - paragraph [ref=e230]: No accepted coordination event yet.
```

# Test source

```ts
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
  416 |   expect(supportCases(await state(page))[0].status).toBe("Resolved");
  417 |   expect(protectedSources(await state(page))).toEqual(protectedSources(s));
  418 |   await shot(page, "A66-resolved-after-actual-source-handovers.png");
  419 | });
  420 | 
  421 | test("D: recovery rejects unavailable dates/resources and records only a guarded unbooked proposal", async ({
  422 |   page,
  423 | }) => {
  424 |   await load(page);
  425 |   await page.goto("/service-recovery?case=SUP-B13-DEMO-02");
  426 |   const before = await state(page);
  427 |   await page
  428 |     .getByRole("button", {
  429 |       name: "Propose follow-up SUP-B13-DEMO-02",
  430 |       exact: true,
  431 |     })
  432 |     .click();
  433 |   await page.getByLabel("Recovery reference").fill("REC-M14-UI");
  434 |   await page
  435 |     .getByLabel("Recovery action", { exact: true })
  436 |     .selectOption("Propose visit");
  437 |   await page.getByLabel("Proposed recovery date").fill("2027-02-22");
  438 |   await page
  439 |     .getByLabel("Customer arrangement context")
  440 |     .fill(
  441 |       "Proposed access arrangement; approval and compatibility remain pending",
  442 |     );
  443 |   await page
  444 |     .getByLabel("Recovery reason")
  445 |     .fill(
  446 |       "Investigate reported missed collection without replacing the original booking",
  447 |     );
  448 |   await page
  449 |     .getByRole("button", { name: "Review recovery follow-up", exact: true })
  450 |     .click();
  451 |   await expect(review(page).getByRole("alert")).toContainText(
  452 |     "Coverage/date/window",
  453 |   );
  454 |   await shot(page, "A67-unconfigured-Monday-proposal-blocked.png");
  455 |   await back(page);
  456 |   await page.getByLabel("Proposed recovery date").fill("2027-02-26");
  457 |   await page
  458 |     .getByLabel("Recovery vehicle", { exact: true })
  459 |     .selectOption("GA-3260-24");
  460 |   await page
  461 |     .getByRole("button", { name: "Review recovery follow-up", exact: true })
  462 |     .click();
  463 |   await expect(review(page).getByRole("alert")).toContainText("unavailable");
  464 |   await back(page);
  465 |   await page
  466 |     .getByLabel("Recovery vehicle", { exact: true })
  467 |     .selectOption("GA-2418-24");
  468 |   await page
  469 |     .getByRole("button", { name: "Review recovery follow-up", exact: true })
  470 |     .click();
  471 |   await accept(page);
  472 |   await expect(card(page, "Recorded recovery proposals")).toContainText(
  473 |     "owning workflow pending",
  474 |   );
  475 |   expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  476 |   await shot(page, "A67-Friday-proposal-unbooked-no-duplicate-charge.png");
  477 | });
  478 | 
  479 | test("E: failed reminder retains its original snapshot through correlated retry, failure, sent/unknown and explicit synthetic delivery", async ({
  480 |   page,
  481 | }) => {
  482 |   await load(page);
  483 |   await page.goto("/notifications?notification=" + reminder);
  484 |   const before = await state(page),
  485 |     snapshot = structuredClone(
  486 |       notifications(before).find((n) => n.id === reminder)!.snapshot,
  487 |     );
  488 |   await page
  489 |     .getByRole("link", { name: "Booking · COL-SUB-AMA03", exact: true })
> 490 |     .click();
      |      ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Booking · COL-SUB-AMA03', exact: true }) resolved to 2 elements:
  491 |   await expect(page).toHaveURL(/bookings\/COL-SUB-AMA03/);
  492 |   await page
  493 |     .getByRole("link", { name: "Return to support", exact: true })
  494 |     .click();
  495 |   await page
  496 |     .getByLabel("Notification action reason")
  497 |     .fill(
  498 |       "Retry original failed reminder without another accepted business event",
  499 |     );
  500 |   await page.getByLabel("Retry attempt reference").fill("ATT-M14-UI-R1");
  501 |   await page
  502 |     .getByRole("button", { name: "Review synthetic retry", exact: true })
  503 |     .click();
  504 |   await accept(page);
  505 |   await shot(page, "A68-correlated-retry-pending-original-failed.png");
  506 |   await notificationAction(page, "Start");
  507 |   await notificationAction(page, "Failed", "TEST-FAILURE:UI-R1");
  508 |   await page.getByLabel("Retry attempt reference").fill("ATT-M14-UI-R2");
  509 |   await page
  510 |     .getByRole("button", { name: "Review synthetic retry", exact: true })
  511 |     .click();
  512 |   await accept(page);
  513 |   await notificationAction(page, "Start");
  514 |   await notificationAction(page, "Sent");
  515 |   await expect(
  516 |     page.getByRole("dialog", { name: "Notification " + reminder, exact: true }),
  517 |   ).toContainText("Transport sent; delivery unknown");
  518 |   await shot(page, "A68-sent-is-delivery-unknown.png");
  519 |   await page
  520 |     .getByRole("button", { name: "Recheck recorded outcome", exact: true })
  521 |     .click();
  522 |   await expect(review(page).getByRole("alert")).toContainText(
  523 |     "already changed",
  524 |   );
  525 |   await expect(
  526 |     review(page).getByRole("button", { name: "Accept support action" }),
  527 |   ).toBeDisabled();
  528 |   await shot(page, "A68-duplicate-outcome-blocked.png");
  529 |   await back(page);
  530 |   await notificationAction(
  531 |     page,
  532 |     "Delivery confirmed",
  533 |     "TEST-DELIVERY:UI-R2-RECEIPT",
  534 |   );
  535 |   const n = notifications(await state(page)).find((n) => n.id === reminder)!;
  536 |   expect(n.snapshot).toEqual(snapshot);
  537 |   expect(n.attempts.map((a) => a.state)).toEqual([
  538 |     "Failed",
  539 |     "Failed",
  540 |     "Delivery confirmed",
  541 |   ]);
  542 |   expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  543 |   await shot(page, "A68-explicit-synthetic-delivery-only.png");
  544 | });
  545 | 
  546 | test("F: template drafts reject private variables, preserve prior versions/messages and propose publication without activation", async ({
  547 |   page,
  548 | }) => {
  549 |   await load(page);
  550 |   const baseId = templateId("Collection reminder"),
  551 |     before = seedBusiness(),
  552 |     original = notifications(before).find((n) => n.id === reminder)!.snapshot;
  553 |   await page.goto("/notifications?view=templates");
  554 |   await page
  555 |     .getByRole("button", { name: "New template draft", exact: true })
  556 |     .click();
  557 |   await page
  558 |     .getByLabel("Template body", { exact: true })
  559 |     .fill("{{driver_name}} {{internal_note}}");
  560 |   await page
  561 |     .getByRole("button", { name: "Preview recipient content", exact: true })
  562 |     .click();
  563 |   await expect(
  564 |     page.getByRole("dialog", { name: "Template draft editor", exact: true }),
  565 |   ).toContainText("internal-only");
  566 |   await expect(
  567 |     page.getByRole("region", { name: "Customer recipient preview" }),
  568 |   ).toHaveCount(0);
  569 |   await shot(page, "A68-private-template-variables-rejected.png");
  570 |   await page
  571 |     .getByLabel("Template subject")
  572 |     .fill("Reminder update · {{service_reference}}");
  573 |   await page
  574 |     .getByLabel("Template body")
  575 |     .fill(
  576 |       "Hello {{customer_name}}, check collection {{service_reference}} on {{service_date}}. M14 draft wording.",
  577 |     );
  578 |   await page
  579 |     .getByLabel("Template change reason")
  580 |     .fill("Save a separate draft version; retain v1 sent content");
  581 |   await page
  582 |     .getByRole("button", { name: "Preview recipient content", exact: true })
  583 |     .click();
  584 |   await expect(
  585 |     page.getByRole("region", { name: "Customer recipient preview" }),
  586 |   ).toContainText("Ama Mensah");
  587 |   await shot(page, "A68-draft-recipient-preview.png");
  588 |   await page
  589 |     .getByRole("button", { name: "Review template version", exact: true })
  590 |     .click();
```