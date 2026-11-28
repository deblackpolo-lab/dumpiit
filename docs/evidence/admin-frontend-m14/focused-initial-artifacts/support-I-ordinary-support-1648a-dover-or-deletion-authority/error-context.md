# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: support.spec.ts >> I: ordinary support has no refund, financial-adjustment, physical-handover or deletion authority
- Location: e2e\support.spec.ts:743:1

# Error details

```
Error: expect(locator).toBeDisabled() failed

Locator:  getByRole('button', { name: 'Prepare depot release', exact: true })
Expected: disabled
Received: enabled
Timeout:  5000ms

Call log:
  - Expect "toBeDisabled" getByRole('button', { name: 'Prepare depot release', exact: true }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Prepare depot release', exact: true })
    13 × locator resolved to <button class="button secondary ">Prepare depot release</button>
       - unexpected value "enabled"

```

```yaml
- button "Prepare depot release"
```

# Test source

```ts
  655 |   await page
  656 |     .getByLabel("Support customer", { exact: true })
  657 |     .selectOption("CUS-B01-5");
  658 |   await page
  659 |     .getByLabel("Support source", { exact: true })
  660 |     .selectOption(JSON.stringify({ type: "Booking", id: "COL-B01-05" }));
  661 |   await page
  662 |     .getByLabel("Notification template version")
  663 |     .selectOption(templateId("Booking confirmation") + "-v1");
  664 |   await page
  665 |     .getByLabel("Notification draft reason")
  666 |     .fill("Prepare synthetic source-linked booking acknowledgment");
  667 |   await page
  668 |     .getByRole("button", { name: "Review notification draft", exact: true })
  669 |     .click();
  670 |   await accept(page);
  671 |   await page
  672 |     .getByRole("button", { name: "NOT-M14-DRAFT", exact: true })
  673 |     .click();
  674 |   await notificationAction(page, "Queue");
  675 |   await notificationAction(page, "Cancel");
  676 |   const n = notifications(await state(page)).find(
  677 |     (n) => n.id === "NOT-M14-DRAFT",
  678 |   )!;
  679 |   expect(n.attempts[0].state).toBe("Cancelled");
  680 |   expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  681 |   await shot(page, "A68-cancelled-queued-draft-no-business-effect.png");
  682 | });
  683 | 
  684 | test("G/H: deletion request is accepted with paid services; coordination and evidence never delete records", async ({
  685 |   page,
  686 | }) => {
  687 |   await load(page);
  688 |   await page.goto("/deletion-requests");
  689 |   const before = await state(page);
  690 |   await deletionRequest(page);
  691 |   await expect(card(page, "Request DEL-M14-UI")).toContainText(
  692 |     "Request received",
  693 |   );
  694 |   await expect(
  695 |     card(page, "Customer services and company property"),
  696 |   ).toContainText("GH₵42.00");
  697 |   await shot(page, "A69-request-received-with-active-services.png");
  698 |   await page
  699 |     .getByLabel("Coordination state", { exact: true })
  700 |     .selectOption("Service coordination pending");
  701 |   await page
  702 |     .getByLabel("Coordination evidence", { exact: true })
  703 |     .fill("TEST-SERVICE-REVIEW:M14");
  704 |   await page
  705 |     .getByLabel("Deletion coordination reason")
  706 |     .fill(
  707 |       "Keep paid services and company-property duties; review identity and retention separately",
  708 |     );
  709 |   await page
  710 |     .getByRole("button", { name: "Review coordination step", exact: true })
  711 |     .click();
  712 |   await accept(page);
  713 |   await page.reload();
  714 |   await expect(card(page, "Request DEL-M14-UI")).toContainText(
  715 |     "Service coordination pending",
  716 |   );
  717 |   await expect(
  718 |     page.getByRole("button", {
  719 |       name: "Permanent deletion unavailable",
  720 |       exact: true,
  721 |     }),
  722 |   ).toBeDisabled();
  723 |   await page
  724 |     .getByLabel("Coordination evidence", { exact: true })
  725 |     .fill("TEST-IDENTITY:M14-REQUEST");
  726 |   await page
  727 |     .getByLabel("Deletion coordination reason")
  728 |     .fill("Receive a test reference; actual identity remains unverified");
  729 |   await page
  730 |     .getByRole("button", {
  731 |       name: "Record synthetic identity evidence",
  732 |       exact: true,
  733 |     })
  734 |     .click();
  735 |   await accept(page);
  736 |   await expect(card(page, "Request DEL-M14-UI")).toContainText(
  737 |     "verification pending",
  738 |   );
  739 |   expect(protectedSources(await state(page))).toEqual(protectedSources(before));
  740 |   await shot(page, "A69-service-identity-coordination-no-deletion.png");
  741 | });
  742 | 
  743 | test("I: ordinary support has no refund, financial-adjustment, physical-handover or deletion authority", async ({
  744 |   page,
  745 | }) => {
  746 |   await load(page);
  747 |   await page.goto("/support/" + amaCase);
  748 |   const before = await state(page);
  749 |   await profile(page, "support");
  750 |   await page
  751 |     .getByRole("link", { name: "Return · RET-FEB-02", exact: true })
  752 |     .click();
  753 |   await expect(
  754 |     page.getByRole("button", { name: "Prepare depot release", exact: true }),
> 755 |   ).toBeDisabled();
      |     ^ Error: expect(locator).toBeDisabled() failed
  756 |   await shot(page, "A66-support-role-cannot-handover.png");
  757 |   await page
  758 |     .getByRole("link", { name: "Return to support", exact: true })
  759 |     .click();
  760 |   await page
  761 |     .getByRole("link", { name: "Financial overview", exact: true })
  762 |     .click();
  763 |   await page.getByRole("link", { name: "Adjustments", exact: true }).click();
  764 |   await expect(page.locator("main")).toContainText("Restricted");
  765 |   await expect(
  766 |     page.getByRole("button", {
  767 |       name: "Prepare financial adjustment",
  768 |       exact: true,
  769 |     }),
  770 |   ).toHaveCount(0);
  771 |   await page
  772 |     .getByRole("link", { name: "Payments & reports", exact: true })
  773 |     .click();
  774 |   await expect(page.locator("main")).toContainText(/restricted|cannot access/i);
  775 |   await page.getByRole("link", { name: "Support", exact: true }).click();
  776 |   await page
  777 |     .getByRole("link", { name: "Deletion requests", exact: true })
  778 |     .click();
  779 |   await expect(
  780 |     page.getByRole("button", {
  781 |       name: "Record synthetic identity evidence",
  782 |       exact: true,
  783 |     }),
  784 |   ).toBeDisabled();
  785 |   await expect(
  786 |     page.getByRole("button", {
  787 |       name: "Permanent deletion unavailable",
  788 |       exact: true,
  789 |     }),
  790 |   ).toBeDisabled();
  791 |   expect(await state(page)).toEqual(before);
  792 |   await shot(page, "A69-support-role-no-administrative-deletion.png");
  793 | });
  794 | 
  795 | test("read-only support masks internal notes and disables record/template/coordination writes", async ({
  796 |   page,
  797 | }) => {
  798 |   const s = supportApply(seedBusiness(), {
  799 |     kind: "internal-note",
  800 |     caseId: amaCase,
  801 |     note: "PRIVATE-READONLY-M14 investigation",
  802 |   });
  803 |   await load(page, s);
  804 |   await page.goto("/support/" + amaCase);
  805 |   await profile(page, "read-only");
  806 |   await expect(card(page, "Internal investigation notes")).not.toContainText(
  807 |     "PRIVATE-READONLY-M14",
  808 |   );
  809 |   await expect(
  810 |     page.getByRole("button", { name: "Add internal note", exact: true }),
  811 |   ).toBeDisabled();
  812 |   await expect(
  813 |     page.getByRole("button", { name: "Customer update", exact: true }),
  814 |   ).toBeDisabled();
  815 |   await shot(page, "A66-read-only-private-notes-masked.png");
  816 |   await page.getByRole("link", { name: "Notifications", exact: true }).click();
  817 |   await page
  818 |     .getByRole("button", { name: "Template library", exact: true })
  819 |     .click();
  820 |   await expect(
  821 |     page.getByRole("button", { name: "New template draft", exact: true }),
  822 |   ).toBeDisabled();
  823 |   await page
  824 |     .getByRole("link", { name: "Deletion requests", exact: true })
  825 |     .click();
  826 |   await expect(
  827 |     page.getByRole("button", { name: "Record deletion request", exact: true }),
  828 |   ).toBeDisabled();
  829 |   expect(await state(page)).toEqual(s);
  830 | });
  831 | 
  832 | test("failed mock save retains the reviewed draft and retries the same action once", async ({
  833 |   page,
  834 | }) => {
  835 |   await load(page);
  836 |   await page.goto("/support");
  837 |   const before = await state(page);
  838 |   await page.locator(".account-button").click();
  839 |   await page.getByLabel("Fail next mock save").check();
  840 |   await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  841 |   await newCase(page, "SUP-M14-FAIL");
  842 |   await review(page)
  843 |     .getByLabel("I reviewed this support action and its source")
  844 |     .check();
  845 |   await review(page)
  846 |     .getByRole("button", { name: "Accept support action", exact: true })
  847 |     .click();
  848 |   await expect(review(page)).toContainText("Simulated save failed");
  849 |   expect(await state(page)).toEqual(before);
  850 |   await shot(page, "A66-failed-save-no-partial-case.png");
  851 |   await review(page)
  852 |     .getByRole("button", { name: "Accept support action", exact: true })
  853 |     .click();
  854 |   await expect(review(page)).toHaveCount(0);
  855 |   expect(
```