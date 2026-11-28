# DUMPIIT — PROCEED WITH FINAL CUSTOMER FRAMES 43–45

## Design progression

Proceed from Customer frames 37–42 v0.2.

The visual direction is accepted for progression. Preserve the approved components, spacing, typography, navigation and overall interface.

**Workspace:** `C:\Users\Nana Kwadwo\Documents\DumpiiT`

**Reference:** `design/DumpIt-mobile-M4-37-42-v0.2.figcraft`

Read AGENTS.md, confirmed decisions, PRD, business rules, numbered screen inventory, design order and relevant reviews.

Use the existing working FigCraft connection.

Preserve all previous designs and assets.

## Scope

Design exactly these final three Customer primary screens:

- 43 / AC-07 — Privacy & Service Information
- 44 / AC-08 — Account Deletion
- 45 / AC-10 — Account Deletion Request Status

Also design the associated AC-09 confirmation and identity-verification sheet and required variants.

Do not begin Driver or Super Admin design.

Do not begin React Native, Expo, TypeScript, database or backend implementation.

## 1. Carry-forward check

Before starting, verify that the final issue entry on Frame 41 can be fully viewed and selected by scrolling above the fixed Report an issue action.

Also confirm that all Account actions remain accessible above the bottom navigation.

Do not redesign frames 37–42 if these checks pass.

If an actual scrolling defect exists, apply the smallest possible correction and preserve the approved layouts.

## 2. Permanent design requirements

Follow the existing Dumpiit interface:

- Black backgrounds.
- Charcoal surfaces.
- White headings.
- Readable grey supporting text.
- Consistent spacing and alignment.
- Rounded controls with restrained outlines.
- Clear white primary actions where needed.
- Minimal icons and appropriate separators.
- Proper scrolling and safe-area clearance.

The full Dumpiit logo remains on Splash only.

Do not introduce marketing paragraphs, decorative subtitles, excessive cards, unnecessary illustrations or repeated branding.

Use the installed UI UX Pro Max, Impeccable and applicable Taste guidance for specific design decisions and quality review.

The owner's established design decisions take priority.

## FRAME 43 — PRIVACY & SERVICE INFORMATION

Design a practical information centre.

Include clearly organised entries for:

- Privacy information.
- Waste collection service terms.
- Subscription and payment terms.
- Bin washing and return terms.
- Company-owned bin responsibilities.
- Account and data management.
- App version and relevant company information.
- Support contact entry.

Use simple rows and clear navigation.

Provide appropriate long-document reading variants.

IMPORTANT:

The final legal and operational policy wording has not yet been approved.

Use clearly identified draft content in the prototype and record policy gaps outside the customer-facing design.

Do not invent legally binding terms, refund guarantees, collection penalties, support response times or retention periods.

Preserve the confirmed requirement that customer pickup photos and videos are automatically deleted when the pickup is completed.

Distinguish those temporary uploads from other business records that may have different legitimate retention requirements.

Do not claim that all business data is automatically deleted after a collection.

## FRAME 44 — DELETE ACCOUNT

Design a responsible, understandable account-deletion screen.

Explain what requesting deletion means, using concise language.

Include:

- Account-deletion heading.
- Clear explanation of the request.
- Relevant outstanding subscription or booking information.
- Company-owned bins associated with the account.
- Outstanding bin washing or return obligations where applicable.
- A clear Request account deletion action.
- An appropriate Cancel or Back action.

Account deletion is not the same as cancelling a subscription.

Do not automatically cancel paid collections, erase payment history, remove company-bin obligations or abandon original-bin returns merely because a request was submitted.

Do not invent an automatic deletion-blocking policy.

Customers must be able to initiate a deletion request even when outstanding services need coordination.

Avoid frightening or unnecessarily lengthy warning messages.

Provide variants for:

- Customer with no outstanding services.
- Customer with an active subscription.
- Customer with an assigned company-owned bin.
- Customer with an original bin awaiting return.
- Customer with both Customer and authorised Driver access.

The exact handling of dual-role identities and retained records remains unresolved policy work.

## AC-09 — DELETION CONFIRMATION SHEET

Design a focused confirmation sheet.

Include:

- Clear account-deletion confirmation wording.
- Suitable identity-verification step.
- Cancel action.
- Final Submit deletion request action.
- Pending submission feedback.
- Recoverable failure feedback.

Use the established Clerk authentication concept for identity confirmation, without connecting Clerk.

Do not mark the account deleted simply because the user opened or confirmed the sheet.

Submitting a request and completing deletion are different events.

Do not make the confirmation sheet an additional numbered main screen.

## FRAME 45 — ACCOUNT DELETION REQUEST STATUS

Design the screen customers see after submitting their request.

Include:

- Request reference.
- Request submitted date.
- Current request status.
- Next required action, if any.
- Relevant outstanding-service coordination.
- Support contact route when needed.

Support these states:

A. Request received.

B. Identity verification required.

C. Request being processed.

D. Additional action needed concerning an outstanding service.

E. Request completed.

F. Submission or processing failure.

G. Request already submitted.

Use realistic but clearly synthetic information.

Do not promise an unapproved processing deadline.

Do not claim all data was permanently erased if the prototype has only simulated successful submission.

The completed state should distinguish account access removal from any records retained under approved legal or operational requirements.

## 3. Public account-deletion entry

The existing screen inventory includes an external account-deletion request page for mobile-store readiness.

Do not build the public web pages during this mobile design batch.

Record the required entry point, expected information and the need for consistent status handling in the review notes.

Keep this future web requirement connected to the account-deletion design rather than forgetting it.

## 4. Connected prototype behaviour

Demonstrate:

1. Customer opens Account.
2. Customer opens Privacy & Service Information.
3. Customer reads the available privacy and service information.
4. Customer returns to Account.
5. Customer selects Delete Account.
6. Customer reviews the account and outstanding obligations.
7. Customer opens the confirmation sheet.
8. Customer submits a simulated deletion request.
9. Customer sees Request Received.
10. Customer can view a request requiring additional action.

Demonstrate cancellation before submission and an unsuccessful submission.

Preserve the established customer account and bin records in these scenarios.

Do not perform real account deletion or connect provider services.

## 5. Android and iOS review

Check:

- Safe areas and bottom-action clearance.
- Compact layouts and enlarged text.
- Readable long-form information.
- Scrolling without clipped controls.
- Clear destructive-action confirmation.
- Logical back and cancellation behaviour.
- Appropriate touch targets.
- Meaningful errors.
- Accessible labels and focus planning.
- Correct differentiation between request submission and completed deletion.

Do not claim native-device, OS-keyboard, screen-reader, provider or backend tests unless actually performed.

## 6. Deliverables

Save a new editable FigCraft document:

design/DumpIt-mobile-M4-43-45-v0.1.figcraft

Preserve all previous revisions and original assets.

Export:

- Three primary-screen previews.
- A clean three-screen overview.
- The deletion-confirmation sheet.
- Outstanding-services account-deletion variant.
- Request received and action-required states.
- Compact and enlarged-text variants.

Update the screen inventory and create the relevant batch review.

Report:

- Concrete skill-informed decisions.
- Layout and spacing refinements.
- Interactions verified through FigCraft playback.
- Issues corrected.
- Unresolved policy decisions.
- Test limitations.

Return frames 43–45 for owner visual review.

**Stop after frame 45. Do not begin Driver, Super Admin, frontend implementation or backend development.**