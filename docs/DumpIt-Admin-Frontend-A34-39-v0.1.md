# Admin frontend A34–A39

Owner decision (27 November 2026): attachment `d6e0ae36-9e47-41e0-b24e-69d145b166d7` approves A34–A39 for continued frontend development and authorises A40–A45. Original verification record follows.

27 November 2026 · **Pending owner functional review.** Attachment `ff93a8ab-ba1e-493b-860b-4b2b18d7f1f2/Pasted text.txt` approves A28–A33 for continued development and authorises these six primaries. The existing React/TypeScript app and dark components are reused. No new app, dependencies or live services. Historical full FigCraft acceptance remains **BLOCKED**.

[Open Customer payments](http://127.0.0.1:5173/payments). The same loopback-only Vite app was restarted on5173 because the previous server was no longer listening. [Run/reset instructions](../apps/admin/README.md).

| Screen | Route | Working frontend / actual Chrome preview |
|---|---|---|
| A34 Customer payments | `/payments` | Customer/booking/reference search, status/date filters, verification state, amount, refunds and settlement references. [Preview](evidence/admin-frontend-m8/A34-1024.png) |
| A35 Payment details/receipt | `/payments/:id` | Accepted services/pricing, customer and booking/coverage links, evidence review, duplicate observation, refund/settlement history and eligible mock receipt. [Preview](evidence/admin-frontend-m8/A35-1024.png) |
| A36 Refunds | `/refunds` | Search/status/date filters, requested/confirmed amounts, approval/processing state and new request. [Preview](evidence/admin-frontend-m8/A36-1024.png) |
| A37 Refund details | `/refunds/:id` | Reason/intent, balance and other reservations, test case approval, processing/failure/uncertainty, separate confirmation and history. `new` reuses the request editor. [Preview](evidence/admin-frontend-m8/A37-1024.png) |
| A38 Payment reconciliation | `/reconciliation` | Batch/payment/provider search, expected net, compatible statement sources, unmatched evidence, pending payment review and history links. [Preview](evidence/admin-frontend-m8/A38-1024.png) |
| A39 Settlement details | `/settlements/:id` | Itemised gross/fees/deductions/net, destination reference, alternative/split matching, retained differences, investigation and accepted allocation history. [Preview](evidence/admin-frontend-m8/A39-1024.png) |

## Canonical records and safeguards

`packages/domain/src/finance.ts` adds stable commercial payment identities, immutable accepted price snapshots, payment evidence, refund requests, scoped test authorities, confirmation evidence, provider batches/items, statement sources and append-only accepted financial events. Legacy payment records are preserved as validated compatibility sources. Booking eligibility requires accepted financial verification, with subscription coverage remaining a separate source. Dashboard, Customer Details, Bookings, Subscription details and the new pages read the same financial projections.

Amounts use integer pesewas and the existing currency/parser helpers. No old payment is recalculated from a later pricing draft. Imported unknown amounts, pricing references and payment times stay unknown; B07's known timestamps are labelled synthetic source data. A redirect or local observation cannot create verified payment, paid receipt, booking, period or entitlement. Exact synthetic verification evidence must match commercial identity, provider/reference, currency and accepted amount. Distinct provider notifications cannot add another commercial receipt. An eligible mock receipt retains its original paid amount after refunds.

Financial actions require current mock capabilities, explicit review, a current revision and stable action/effect identities. The reducer rechecks them at acceptance. A failed save publishes no financial change. Refund request intent comparison ignores incidental whitespace/case. Duplicate requests/confirmations/matches and unrelated customer/payment/evidence associations are rejected. Stored records validate references, unique identities, accepted event order and effects; malformed or inconsistent data remains untouched for recovery. These are frontend safeguards, not production security.

## Refunds, physical work and policy

The GH₵42 Adjoa snapshot remains20collection +15special date +7washing. RF-DEMO-01 is a **test-only** later partial-service case under APR-DEMO-07; real O3/O6 eligibility and approval limits remain unresolved. Request/approval/processing show GH₵0 confirmed returned. A separate matching synthetic confirmation records GH₵7 once, leaving GH₵35 retained. Reconfirmation cannot return another7. Other active refund reservations constrain the remaining balance. Failure returns no money; retry keeps the request identity. Uncertainty retains the reservation and blocks blind resend until supported confirmation/investigation.

RF-DEMO-02 is a separate100 pre-service financial study, not a new operating booking or a price invented for an earlier delivery. It supports the explicitly labelled full-refund test. Unconfigured requests remain requested without a fabricated approval policy. The seed operating Adjoa collection remains in its accepted state; the Chrome partial-refund journey first completes that collection through its existing controls, then confirms7 while preserving its recorded bin-taken event and outstanding original return. Refunds never undo collection, finish washing/return/retrieval or debit entitlements.

## Settlements and reconciliation

SET-DEMO-01 explicitly groups42 +100 =142gross,3sample statement fees and139net transfer. These values establish no provider fee rate. The separate100study does not change the historical82operating-receipt snapshot. Later refunds remain separately traceable and do not rewrite the historical139payout. Dashboard displays operating receipts/refunds/retained amounts, unknown source amounts, study receipts and settlement gross/fees/transfer separately; none is presented as company profit.

SET-DEMO-02 retains19.50expected versus the original MOMO-DEMO-02A18.50. Acceptance of that mismatch or an allocation exceeding its evidence is rejected. A valid19.50alternative, or the explicitly represented10 +9.50split, requires matching provider, payout reference, currency, destination and permitted batch association, exact allocation sum, reason and confirmation. The original differing statement remains unmatched evidence even after the compatible alternative matches. Source values are not overwritten to force reconciliation. Each batch is matched once; statement allocations cannot be reused for unrelated batches. Unknown fees in SET-DEMO-03 leave the net unresolved and block matching.

Statement comparisons, requests and transfers create no new customer sales, earned revenue, cashbook posting or external bank/MoMo verification. Only stable destination references are carried forward; **A49 is not built**. Financial investigation/proposed-correction notes preserve the source and do not edit balances. Daily operational handover remains separate from accounting close.

## Persistence

Same browser key `dumpiit.admin.synthetic.v1`, envelope **schema6**. Schema5 migration preserves payments, accepted booking prices, pricing drafts, subscriptions/entitlements, assignments, physical movements, return plans, activity and identities, adding deterministic financial source/effect identities once. Versions1–4 remain supported through validated earlier upgrades. Hydration performs no write; the next accepted action atomically saves6. Confirmed Reset Demo Data restores the full coherent seed. Tests use isolated Chrome contexts; the owner's browser profile is not reset.

New financial editors are local to their mounted page; unsaved forms are not promised across reload/navigation. Existing mock session/profile reload behaviour remains unchanged. No credentials, card numbers, live customer financial data, external storage or APIs are used.

## Actual verification

**PASS:** TypeScript, ESLint, production build and **147/147 unit/component tests**. The **89/89 full installed-Chrome regression suite** passed with zero skipped/flaky results. After the final change scoped to A39's allocation table and correction of the100study's Card label, **all14 financial Chrome journeys were rerun and passed**, with fresh captures and no skipped/flaky results. [Full regression results](evidence/admin-frontend-m8/browser-full-regression-results.json), [final financial recheck](evidence/admin-frontend-m8/browser-results.json), [unit results](evidence/admin-frontend-m8/unit-results.json), [verification summary](evidence/admin-frontend-m8/verification-summary.json).

| Owner journey | Coded-browser evidence |
|---|---|
| A Verified payment |42receipt and20/15/7items → Booking → Customer; exact amount/reference retained; duplicate provider evidence rejected. |
| B Unverified | Redirect/missing reference and wrong amount remain unverified, with no receipt or new booking; a separate exact verification fixture changes only its financial study. |
| C Refund | Approved/requested/processing zero effect → one7confirmation →35retained, original42receipt and completed collection/bin-return work preserved; repeat rejected. Failure/retry and uncertain-result guards also exercised. |
| D Settlement |142gross/3fee/139net inspected; repeat matching creates no credit or sale. |
| E Mismatch |19.50/18.50 rejection and investigation; compatible alternative or explicit split match; original differing evidence retained. |
| F Pricing | A24.00draft rate leaves the accepted42payment/booking snapshots unchanged. |
| G Coverage | Included collection opens its paid-period source without another PAYG payment, period or entitlement debit. |
| H Persistence | Accepted refund/match survives refresh;5→6migration preserves accepted custody and source arrays without hydration writes; cancelled reset preserves work, confirmed reset restores seed. |
| I Regression | Full A01–A33 booking/dispatch, calendar, pricing, subscription, customer, workforce, custody, access/failure, persistence and navigation suites. |

Six1024px and390px captures and representative receipt, processing/confirmed/uncertain refund and mismatch/split states were opened and inspected for readable labels, controls, alignment, wrapping, clipping and contained table scrolling. No broad visual polish or Doctor was run. A34–A39 use B07's16February financial snapshot; earlier operating screens keep15February. Inspection corrected an ambiguous “unverified” caption on verified payments without a settlement. Unknown historical pricing references stay unknown. A preserved zero-value legacy source no longer appears fully refunded without a refund event. The test targeting “Paid period” was corrected to the existing button; an older renewal assertion now targets its containing record because the payment ID is a working link, and the82receipt assertion targets the specific Dashboard card.

The narrow allocation form had inherited sticky-last-column behaviour intended for action buttons, hiding parts of evidence IDs. A scoped table rule now lets those fields scroll normally, with the evidence ID repeated beside its input. Chrome operated the139.00field at390px and captured [the focused controls](evidence/admin-frontend-m8/A39-390-allocation-controls.png). The100study's method matches B07's Card fixture. The primary captures follow the explicit PAY-VERIFY-07 study verification inside an isolated test; default seed keeps that study pending, and operating records are unchanged. [Capture inspection/hashes](evidence/admin-frontend-m8/preview-inspection.json).

[Preservation](evidence/admin-frontend-m8/preservation.json): **2,721 original native documents/assets/references/exports, zero changes**. [Five frontend artwork copies](evidence/admin-frontend-m8/artwork-copy-hashes.json) remain byte-identical. Earlier evidence and native files are preserved; no FigCraft installation, connection or design was changed. Production build succeeds with an approximately645kB main-bundle advisory; performance profiling/splitting is not claimed.

These are React/installed-Chrome interactions and screenshot inspection. FigCraft playback, native mobile/runtime, OS-keyboard and screen-reader tests were not run. No real Paystack webhook validation, payment/refund processing, settlement matching, financial posting, accounting compliance or backend-security testing is claimed.

**O1–O8 remain unresolved**, especially O3 cancellation/refund treatment, O6 payment methods/approval matrix/limits and O7 accounting basis. Final staff authority, legal/retention and Admin-logo decisions remain open. Test rates, fees, approvals and timestamps establish no permanent policy.

**Stopped at A39 for owner functional review. A40 onward, broad visual polish, mobile/public frontend, backend/database/providers, real financial operations and deployment remain held.**
