# Admin frontend A40–A45

Owner decision (27 November 2026): attachment `87c3f63d-756d-4850-884f-a8c61f44ff89` approves A40–A45 for continued frontend development and authorises A46–A49. Original report follows.

27 November 2026 · **Pending owner functional review.** Owner attachment `d6e0ae36-9e47-41e0-b24e-69d145b166d7` approves A34–A39 for continued frontend development and authorises these six additional screens. The existing React/TypeScript application, shared domain package, dark components and installed Chrome are reused. No new application, dependencies or live services. Historical full FigCraft acceptance remains **BLOCKED**.

[Open Expenses](http://127.0.0.1:5173/expenses). [Run/reset instructions](../apps/admin/README.md).

| Screen | Working route and functions | Actual Chrome preview |
|---|---|---|
| A40 Expenses | `/expenses`: search, category/status/date filters, validated expense draft, supplier/invoice/evidence and operational links. | [1024px](evidence/admin-frontend-m9/A40-1024.png), [390px](evidence/admin-frontend-m9/A40-390.png) |
| A41 Expense details | `/expenses/:id`: original/current source amount, confirmed paid/invoice balance, supporting reference, correction/reversal case and retained history. | [1024px](evidence/admin-frontend-m9/A41-1024.png), [390px](evidence/admin-frontend-m9/A41-390.png) |
| A42 Suppliers | `/suppliers`: search/status filter, contact creation, duplicate identity validation and outstanding verified payables. | [1024px](evidence/admin-frontend-m9/A42-1024.png), [390px](evidence/admin-frontend-m9/A42-390.png) |
| A43 Supplier details/payables | `/suppliers/:id`: profile changes, retained purchases/deliveries, invoices, pending/confirmed payments, reservations, uncertainty/recovery and activity. | [1024px](evidence/admin-frontend-m9/A43-1024.png), [390px](evidence/admin-frontend-m9/A43-390.png) |
| A44 Purchases/orders | `/purchases`: search, supplier/status/date filters, multi-line editor with declared units, quantities and integer-pesewa totals. | [1024px](evidence/admin-frontend-m9/A44-1024.png), [390px](evidence/admin-frontend-m9/A44-390.png) |
| A45 Purchase details/receipt | `/purchases/:id`: draft/submit/case approval/cancel, partial inspection, delivered/rejected/accepted/undelivered quantities, repeat-safe receipts and source invoices. `new` reuses its editor. | [1024px](evidence/admin-frontend-m9/A45-1024.png), [390px](evidence/admin-frontend-m9/A45-390.png) |

## Shared records and financial distinctions

`packages/domain/src/purchasing.ts` adds an immutable B08 synthetic source baseline and append-only accepted purchasing events. Supplier profiles, expenses, orders/lines, receipts, invoices, supplier payment intents/results and histories are projected from those sources. The common reducer rechecks current mock capabilities, review revision, explicit acknowledgement and stable action/effect identities. The storage layer publishes no change after a failed write. Replaying a malformed, duplicate, unrelated or inconsistent persisted action is rejected for recovery.

All GH₵ amounts are integer pesewas. Order line multiplication and total addition reject overflow; negative/fractional-pesewa prices and invalid quantities are rejected. This bounded mock editor uses whole quantities in the explicitly selected unit. Fuel uses litres, company bins use bins and services use service units. No conversion or meaning of a container is inferred. Source invoices, supplier payment references, receipt evidence and order references have duplicate guards. New expense drafts can reference actual employee/vehicle identities without changing pay, maintenance, pricing or physical custody.

An order creates no receipt, invoice, payment or cost. A physical receipt records its inspection quantities once, without creating another financial source or usable inventory. A new invoice remains unverified evidence; no generic invoice/payment approval policy has been invented. Confirmed payments settle their own verified invoice only, without becoming customer receipts, refunds or another expense. Accepted provisional costs, disputed source amounts, supplier/direct payments and verified payables are displayed separately on Dashboard. No company profit, cashbook entry, depreciation or final recognition rule is asserted.

## Established fixtures and bounded authorities

- **Historical bin order:** PO-BIN-DEMO-01 retains 100 bins at illustrative GH₵120, GH₵12,000 order value, 60 delivered/accepted and 40 undelivered. B08 explicitly establishes its separate 60-bin invoice INV-TCW-DEMO-01 for GH₵7,200. The original confirmed SPAY-TCW-01 payment is GH₵2,000, leaving GH₵5,200 outstanding. Reconfirmation cannot deduct another GH₵2,000.
- **Independent receiving study:** PO-BIN-DEMO-02 starts with no receipt or invoice. Submit → specific B08 test approval → inspect 60 delivered, 5 rejected, 55 accepted and 40 undelivered. A later receipt of 40 produces 100 delivered, 95 accepted and 5 rejected; rejected-item follow-up remains separate. The 7,200 payable belongs to PO-BIN-DEMO-01 and is never merged into this study. An optional new 55-bin invoice is entered as unverified GH₵6,600 evidence, not inferred by receipt.
- **Pending supplier payment:** SPAY-TCW-02 reserves GH₵1,000 against that existing verified invoice but initially pays nothing. The specific test case permits simulated processing/failure/retry; uncertainty preserves the hold and blocks blind resend. Separate exact evidence CONFIRM-TCW-1000-DEMO confirms that payment once, yielding GH₵3,000 total paid and GH₵4,200 outstanding in that isolated test. New free-form payment requests remain pending without fabricated case authority. Active reservations cannot exceed the payable.
- **Repair:** EXP-REPAIR-DEMO-01 retains original GH₵450, invoice GH₵450, confirmed payment GH₵150 and invoice due GH₵300. SPF-01 remains a historical study reference, not a silently renamed live vehicle. The explicit APR-REPAIR-430 test case can append a provisional source correction to GH₵430; original evidence remains. That correction does not rewrite the supplier invoice, issue a payment, finish maintenance or establish accounting policy. New test expenses can explicitly link GA-2418-24/EMP-007 through their real canonical IDs.
- **Internet and disputed disposal:** original internet GH₵200 less its retained GH₵20 correction is GH₵180 current/paid. Its distinct confirmed direct-payment source is counted once. Disposal GH₵200 remains disputed and is reported separately; the specific zero-value reversal case preserves its original history. Draft expenses do not join accepted cost totals or become paid.
- **Fuel:** PO-FUEL-DEMO-01 is 40 measured litres at illustrative GH₵15, GH₵600 order value, with its specific B08 mock approval. An accepted 40-litre receipt creates no Office Fuel stock, issue, consumption, vehicle fuel configuration or extra cost. Future stock records can reference the accepted receipt ID. A50–A59 are not built; company-bin receipt quantities create no duplicate individual bin identities.

O6 staff/payment approval thresholds and O7 cash/accrual basis, recognition, inventory/asset valuation and allocation remain unresolved. These cases are synthetic evidence for frontend review, not standing company policies. Supplier contacts use reserved `.example` addresses, without real contracts, tax identifiers, bank credentials or provider calls. Evidence/PDF names are synthetic source references; no real PDF upload or external verification is claimed.

## Persistence and preservation

Same browser key `dumpiit.admin.synthetic.v1`, now **schema 7**. Valid schema 6 data retains every earlier accepted record, price snapshot, payment/refund/settlement event, subscription entitlement, bin-custody event, employee/fleet history and identity. The migration adds the deterministic B08 source baseline and one retained internet correction exactly once. Versions 1–5 continue through validated earlier migrations. Hydration performs no write; a later accepted action atomically saves schema 7. Corrupt/incompatible records remain untouched for explicit recovery. Confirmed Reset Demo Data restores coherent A01–A45 fixtures; cancellation preserves local work.

Tests use isolated Chrome contexts, leaving owner browser data intact. Unsaved purchasing forms are local to their mounted editor; save a reviewed draft before navigation/reload. Existing mock session reset/reload behaviour is unchanged. No database migration or external storage is involved.

[Preservation evidence](evidence/admin-frontend-m9/preservation.json): **2,721 original native designs/assets/references/exports checked, zero changes.** No FigCraft application, connection, installation or unsaved native work was touched. Earlier reports and evidence are retained; the prior milestone report has a clearly separated owner progression note.

## Verification and review

**PASS:** TypeScript, ESLint, production build and **168/168 unit/component tests**, including 21 purchasing tests. The **102/102 full installed-Chrome suite** passed, covering the earlier A01–A39 regressions plus 13 purchasing journeys. All **13 purchasing journeys passed again** after the scoped table, confirmation review/history, payment-proof and link fixes. After the final zero-rejection caption correction, the **two affected receipt journeys also passed**. No skipped/flaky results in those successful runs. These are repeated checks of 102 distinct cases, not 117 unique tests.

[Full Chrome regression](evidence/admin-frontend-m9/browser-full-regression-results.json), [final 13 purchasing journeys](evidence/admin-frontend-m9/browser-final-purchasing-results.json), [final two receipt checks](evidence/admin-frontend-m9/browser-results.json), [unit results](evidence/admin-frontend-m9/unit-results.json), [verification summary](evidence/admin-frontend-m9/verification-summary.json). Earlier A01–A39 regressions were not rerun after the final changes scoped to purchasing.

Opened and inspected **30 actual Chrome PNGs**: the six primaries at 1024px/390px, four scrolled compact tables, and fourteen draft/source/correction/payment/receipt/error states. The new tables inherited sticky-last-column rules intended for action buttons, obscuring financial and quantity data. A rule scoped to purchasing data tables makes those columns scroll with their rows; Chrome checked the last-cell bounds at both widths. Narrow tables still require horizontal scrolling. Focused scrolled proofs use viewport captures so fixed headers retain their actual position. [Inspection and capture hashes](evidence/admin-frontend-m9/preview-inspection.json).

Other observed corrections: explicit select labels exclude option text from accessible names; payment confirmation review shows invoice/amount/paid/outstanding; history exposes retained original B08 records; the confirmation-source caption now reads accepted event evidence rather than the pending baseline; related vehicle/employee links have separate spacing; receipts without rejected units no longer show an open rejected-item follow-up. Supporting-source review explicitly describes a synthetic record rather than a loaded PDF. Styling and case rules were otherwise retained.

Focused proofs: [60 delivered / 5 rejected / 55 accepted](evidence/admin-frontend-m9/A45-partial60-rejected5-accepted55.png), [duplicate receipt rejected](evidence/admin-frontend-m9/A45-duplicate-receipt-rejected.png), [duplicate GH₵2,000 rejected](evidence/admin-frontend-m9/A43-duplicate2000-payment-rejected.png), [uncertain payment](evidence/admin-frontend-m9/A43-uncertain-no-blind-retry.png), [confirmed source and GH₵4,200 due](evidence/admin-frontend-m9/A43-confirmed3000-outstanding4200.png), [original/corrected expense](evidence/admin-frontend-m9/A41-correction-original450-current430.png).

The five frontend catalogue artwork copies are still byte-identical: [hash evidence](evidence/admin-frontend-m9/artwork-copy-hashes.json). The final production build succeeds with a 696.93kB main JavaScript chunk (183.69kB gzip); Vite reports its existing 500kB chunk advisory. Performance profiling/splitting is not claimed. There is no demonstrated remaining functional blocker in the bounded synthetic journeys; generic approval/recognition and live processing remain deliberately unresolved.

| Journey | Coded-browser evidence |
|---|---|
| A / G Expense and links | Invalid amount rejected; reviewed GH₵12.34 draft survives refresh, remains unpaid and links to the same vehicle/employee without changing their history. |
| B Supplier | Required profile saved/reopened; duplicate identity rejected; renamed/deactivated original supplier retains its invoices and GH₵5,200 obligation. |
| C Order | Three brushes at12.50 plus two equipment units at100.00 total237.50; draft/submit creates no receipt, expense or payment; unconfigured approval blocked. |
| D Receipt |60 delivered/5 rejected/55 accepted/40 undelivered; exact duplicate and overreceipt rejected; later40 accepted, rejected5 still identifiable. |
| E Payable |7,200−2,000=5,200; repeated original payment cannot reduce it. |
| F Correction |450 original/430 corrected source,150 paid and300 invoice due; original retained, repeat rejected. Unit tests also reject stale/unreviewed/invalid authority. |
| H Failure/uncertainty | Failed receipt/save retains quantities and can retry once; payment failure/retry/uncertainty has no confirmed money effect; separate exact confirmation acts once. |
| I Persistence/reset | Schema6 accepted refund/custody/financial sources retained without hydration writes; action writes7; refresh and cancelled/confirmed reset exercised. |
| J Regression | Existing A01–A39 suite, including accepted customer prices, payment/refund/settlement arithmetic, subscription coverage, custody, employees/vehicles and navigation. |

Chrome tests exercise the coded frontend with synthetic records. They do not prove real stock receipt, supplier payment, bank settlement, provider authentication, accounting compliance or server security. FigCraft playback, native mobile/runtime, OS-keyboard and screen-reader testing are not claimed. Broad visual polishing/Doctor was not run.

**Stopped at A45 for owner functional review. A46 onward, mobile/public, backend/providers/database, live financial operations and production deployment remain held. O1–O8 remain unresolved.**
