# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: support.spec.ts >> I: ordinary support has no refund, financial-adjustment, physical-handover or deletion authority
- Location: e2e\support.spec.ts:747:1

# Error details

```
Test timeout of 120000ms exceeded.
```

```
Error: locator.click: Test timeout of 120000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Adjustments', exact: true })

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
        - link "Financial overview" [active] [ref=e76] [cursor=pointer]:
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
      - heading "Restricted access" [level=1] [ref=e124]
      - alert [ref=e125]: "This mock session cannot access this protected source. Required capability: report-read. No accepted record changed."
      - link "Dashboard" [ref=e126] [cursor=pointer]:
        - /url: /
      - link "Open permitted Support" [ref=e127] [cursor=pointer]:
        - /url: /support
```

# Test source

```ts
  687 | 
  688 | test("G/H: deletion request is accepted with paid services; coordination and evidence never delete records", async ({
  689 |   page,
  690 | }) => {
  691 |   await load(page);
  692 |   await page.goto("/deletion-requests");
  693 |   const before = await state(page);
  694 |   await deletionRequest(page);
  695 |   await expect(card(page, "Request DEL-M14-UI")).toContainText(
  696 |     "Request received",
  697 |   );
  698 |   await expect(
  699 |     card(page, "Customer services and company property"),
  700 |   ).toContainText("GH₵42.00");
  701 |   await shot(page, "A69-request-received-with-active-services.png");
  702 |   await page
  703 |     .getByLabel("Coordination state", { exact: true })
  704 |     .selectOption("Service coordination pending");
  705 |   await page
  706 |     .getByLabel("Coordination evidence", { exact: true })
  707 |     .fill("TEST-SERVICE-REVIEW:M14");
  708 |   await page
  709 |     .getByLabel("Deletion coordination reason")
  710 |     .fill(
  711 |       "Keep paid services and company-property duties; review identity and retention separately",
  712 |     );
  713 |   await page
  714 |     .getByRole("button", { name: "Review coordination step", exact: true })
  715 |     .click();
  716 |   await accept(page);
  717 |   await page.reload();
  718 |   await expect(card(page, "Request DEL-M14-UI")).toContainText(
  719 |     "Service coordination pending",
  720 |   );
  721 |   await expect(
  722 |     page.getByRole("button", {
  723 |       name: "Permanent deletion unavailable",
  724 |       exact: true,
  725 |     }),
  726 |   ).toBeDisabled();
  727 |   await page
  728 |     .getByLabel("Coordination evidence", { exact: true })
  729 |     .fill("TEST-IDENTITY:M14-REQUEST");
  730 |   await page
  731 |     .getByLabel("Deletion coordination reason")
  732 |     .fill("Receive a test reference; actual identity remains unverified");
  733 |   await page
  734 |     .getByRole("button", {
  735 |       name: "Record synthetic identity evidence",
  736 |       exact: true,
  737 |     })
  738 |     .click();
  739 |   await accept(page);
  740 |   await expect(card(page, "Request DEL-M14-UI")).toContainText(
  741 |     "verification pending",
  742 |   );
  743 |   expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  744 |   await shot(page, "A69-service-identity-coordination-no-deletion.png");
  745 | });
  746 | 
  747 | test("I: ordinary support has no refund, financial-adjustment, physical-handover or deletion authority", async ({
  748 |   page,
  749 | }) => {
  750 |   await load(page);
  751 |   await page.goto("/support/" + amaCase);
  752 |   const before = await state(page);
  753 |   await profile(page, "support");
  754 |   await page
  755 |     .getByRole("link", { name: "Return · RET-FEB-02", exact: true })
  756 |     .click();
  757 |   await page
  758 |     .getByRole("button", { name: "Prepare depot release", exact: true })
  759 |     .click();
  760 |   await page
  761 |     .getByLabel("Observed physical bin ID", { exact: true })
  762 |     .fill("DMP-M01");
  763 |   await page
  764 |     .getByLabel("Physical evidence or reason")
  765 |     .fill("TEST-SUPPORT-ROLE must not accept physical release");
  766 |   await page
  767 |     .getByLabel("I confirm the stated physical action or observation")
  768 |     .check();
  769 |   await page
  770 |     .getByRole("button", { name: "Review physical action", exact: true })
  771 |     .click();
  772 |   await page
  773 |     .getByRole("button", { name: "Accept bin operation", exact: true })
  774 |     .click();
  775 |   await expect(page.getByRole("dialog").getByRole("alert")).toContainText(
  776 |     /permission|authoris|permitted/i,
  777 |   );
  778 |   expect(await state(page)).toEqual(before);
  779 |   await shot(page, "A66-support-role-cannot-handover.png");
  780 |   await page.getByRole("button", { name: "Back to edit", exact: true }).click();
  781 |   await page
  782 |     .getByRole("link", { name: "Return to support", exact: true })
  783 |     .click();
  784 |   await page
  785 |     .getByRole("link", { name: "Financial overview", exact: true })
  786 |     .click();
> 787 |   await page.getByRole("link", { name: "Adjustments", exact: true }).click();
      |                                                                      ^ Error: locator.click: Test timeout of 120000ms exceeded.
  788 |   await expect(page.locator("main")).toContainText("Restricted");
  789 |   await expect(
  790 |     page.getByRole("button", {
  791 |       name: "Prepare financial adjustment",
  792 |       exact: true,
  793 |     }),
  794 |   ).toHaveCount(0);
  795 |   await page
  796 |     .getByRole("link", { name: "Payments & reports", exact: true })
  797 |     .click();
  798 |   await expect(page.locator("main")).toContainText(/restricted|cannot access/i);
  799 |   await page.getByRole("link", { name: "Support", exact: true }).click();
  800 |   await page
  801 |     .getByRole("link", { name: "Deletion requests", exact: true })
  802 |     .click();
  803 |   await expect(
  804 |     page.getByRole("button", {
  805 |       name: "Record synthetic identity evidence",
  806 |       exact: true,
  807 |     }),
  808 |   ).toBeDisabled();
  809 |   await expect(
  810 |     page.getByRole("button", {
  811 |       name: "Permanent deletion unavailable",
  812 |       exact: true,
  813 |     }),
  814 |   ).toBeDisabled();
  815 |   expect(await state(page)).toEqual(before);
  816 |   await shot(page, "A69-support-role-no-administrative-deletion.png");
  817 | });
  818 | 
  819 | test("read-only support masks internal notes and disables record/template/coordination writes", async ({
  820 |   page,
  821 | }) => {
  822 |   const s = supportApply(seedBusiness(), {
  823 |     kind: "internal-note",
  824 |     caseId: amaCase,
  825 |     note: "PRIVATE-READONLY-M14 investigation",
  826 |   });
  827 |   await load(page, s);
  828 |   await page.goto("/support/" + amaCase);
  829 |   await profile(page, "read-only");
  830 |   await expect(card(page, "Internal investigation notes")).not.toContainText(
  831 |     "PRIVATE-READONLY-M14",
  832 |   );
  833 |   await expect(
  834 |     page.getByRole("button", { name: "Add internal note", exact: true }),
  835 |   ).toBeDisabled();
  836 |   await expect(
  837 |     page.getByRole("button", { name: "Customer update", exact: true }),
  838 |   ).toBeDisabled();
  839 |   await shot(page, "A66-read-only-private-notes-masked.png");
  840 |   await page.getByRole("link", { name: "Notifications", exact: true }).click();
  841 |   await page
  842 |     .getByRole("button", { name: "Template library", exact: true })
  843 |     .click();
  844 |   await expect(
  845 |     page.getByRole("button", { name: "New template draft", exact: true }),
  846 |   ).toBeDisabled();
  847 |   await page
  848 |     .getByRole("link", { name: "Deletion requests", exact: true })
  849 |     .click();
  850 |   await expect(
  851 |     page.getByRole("button", { name: "Record deletion request", exact: true }),
  852 |   ).toBeDisabled();
  853 |   expect(await state(page)).toEqual(s);
  854 | });
  855 | 
  856 | test("failed mock save retains the reviewed draft and retries the same action once", async ({
  857 |   page,
  858 | }) => {
  859 |   await load(page);
  860 |   await page.goto("/support");
  861 |   const before = await state(page);
  862 |   await page.locator(".account-button").click();
  863 |   await page.getByLabel("Fail next mock save").check();
  864 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  865 |   await newCase(page, "SUP-M14-FAIL");
  866 |   await review(page)
  867 |     .getByLabel("I reviewed this support action and its source")
  868 |     .check();
  869 |   await review(page)
  870 |     .getByRole("button", { name: "Accept support action", exact: true })
  871 |     .click();
  872 |   await expect(review(page)).toContainText("Simulated save failed");
  873 |   expect(await state(page)).toEqual(before);
  874 |   await shot(page, "A66-failed-save-no-partial-case.png");
  875 |   await review(page)
  876 |     .getByRole("button", { name: "Accept support action", exact: true })
  877 |     .click();
  878 |   await expect(review(page)).toHaveCount(0);
  879 |   expect(
  880 |     supportCases(await state(page)).filter((c) => c.id === "SUP-M14-FAIL"),
  881 |   ).toHaveLength(1);
  882 | });
  883 | 
  884 | test("schema11 migration writes nothing on hydration and saves12 without changing earlier financial/physical journals", async ({
  885 |   page,
  886 | }) => {
  887 |   const s = supportMigrationFixture(),
```