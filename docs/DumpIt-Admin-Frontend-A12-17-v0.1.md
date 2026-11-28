# Admin frontend A12–A17

**Subsequent owner decision — 26 November 2026:** attachment `cb397e95-d767-4643-84bd-3b9a38e7c5fa` approves A12–A17 for continued frontend development based on the verification below and authorises A18–A23. The original delivery status, schema2 description and A17 stop below are retained as historical evidence. See the A18–A23 report for the current schema3 migration and stop.

26 November 2026 · **Pending owner functional review.** Owner attachment `5d870675-fc74-4d36-a87c-2781c3418345/Pasted text.txt` approves A09–A11 for continued development and authorises these six screens only. The existing React/TypeScript app now covers A01–A17. Full historical FigCraft acceptance remains **BLOCKED**.

## Working application

[Open local Admin](http://127.0.0.1:5173/) → Catalogue & pricing. If stopped, run `npm run dev` at the workspace root. No new dependencies or provider setup. [Run/reset instructions](../apps/admin/README.md).

| Screen | Route | Working behaviour |
|---|---|---|
| A12 Catalogue | `/catalogue` | Service/bin/waste/vehicle search and filters, original usage/details, reviewed new drafts and editable draft revisions; original definitions retained. Preserved local bin/vehicle artwork reused. |
| A13 Plans | `/plans` | Pay-as-you-go, monthly and unresolved weekly definitions; status, inclusions, effective/pricing references, historical usage and revisions. |
| A14 Plan editor | `/plans/:id` | Create/revise, validate, review/save, reopen/reload, linked-version simulation and four-date illustration. Monthly quantity5 is rejected; weekly quota is not invented. Publication review explains O1/O6 blockers. |
| A15 Pricing versions | `/pricing` | Current/historical/draft/proposed versions, effective periods and source relationships, preserved accepted snapshot and successor creation. |
| A16 Rules | `/pricing/:id` | Family/size, integer-money rates, enabled components, dates/scope, source comparison, missing/conflicting/invalid-rule feedback, save and publication proposal. Originals are read-only. |
| A17 Preview | `/price-preview` | Area/date, bins or separate loose branch, waste/vehicle, quantities, selected washing, optional replacements, plan/version; immediate itemised calculated sample or blocked result. |

`new` reuses each editor. Pricing publication records a **proposal**, never an active commercial version. Plan publication remains blocked; final authority/policies are not invented. Proposals disclose protected existing work and the date/area range. Unpublished catalogue definitions cannot enable services or vehicle capabilities.

## One pricing engine and historical integrity

`packages/domain/src/pricing.ts` owns typed definitions, version selection, B03 development fixtures, validation and pure `calculatePrice`. Screens contain no separate pricing calculation. Components are added only when configured and applicable. Integer pesewas, whole quantities, exact two-decimal input parsing and checked multiplication/intermediate sums avoid currency rounding drift. Fractional pesewas are rejected rather than silently rounded; no percentage/tax policy is added. Formatting preserves exact integer cents, including safe-range boundary cases.

Auto selection uses area/date; draft plans use their associated pricing version. Explicit version comparisons are labelled. Ambiguous active versions, missing rates, invalid dates/quantities, unavailable/full capacity and unsupported waste/vehicle combinations return **Blocked**, no total and no partial amount presented as a confirmed quote. Compatibility/load scores are inherited B03 synthetic tests, not physical fleet limits.

The 16 February preview reproduces **20 collection +7 washing +15 special date =42**, then optional temporary8 =**50**, with retrieval and any rubbish included once. Quantity2 with one medium washed gives62; size-specific subset gives115. A regular compatible loose/bulky fixture gives114. These are test amounts, not commercial rates. General+garden has one load surcharge; included transport is not charged twice.

The accepted Adjoa booking remains **GH₵42 on its recorded 15 February date**, independently of those previews. Original charges, payments, dates, monthly terms, assignments and bin obligations are never recalculated by draft changes. Preview creates no revenue, booking, reservation, credit or entitlement. Monthly includes exactly four; the illustration generates no fifth visit or billing anchor. Existing included-collection simulation covers base bins only; special-date treatment remains blocked under O1/O3.

Booking Details shows known historical references and explicitly marks unavailable ones; an old hardcoded universal SAMPLE-PRICE-01 label was corrected. Calendar links use the same shared area/date/resource state. Dispatch keeps its existing accepted-price/eligibility guards; new price drafts do not assign, complete or cancel work. Dashboard money remains the same verified receipt projection.

## Persistence and recovery

The existing storage key `dumpiit.admin.synthetic.v1` is retained; its envelope becomes **version2**. Valid version1 data is validated and extended in memory with deterministic configuration plus known historical reference metadata. Assignments, area edits, revision/pending work, prices/payments and custody survive. Hydration writes nothing; a subsequent accepted action writes version2 once. Corrupt/unknown data is retained for explicit recovery.

Saved catalogue/plan/pricing drafts survive refresh. Unsaved plan/rule editors and preview inputs stay in memory during navigation/session recovery, with no persistence claim for unsaved edits across reload. **Super Admin → Reset Demo Data → Confirm Reset Demo Data** restores all original synthetic fixtures. Cancelling retains work. Existing permission, stale-review, idempotency, storage-failure and cross-tab overwrite guards remain in use. No real records or credentials are stored.

## Actual checks and evidence

**PASS:** TypeScript checking and production build (`npm run build`), ESLint (`npm run lint`), **73/73 unit/component tests** and **41/41 installed-Chrome browser tests**, with no skipped or flaky browser results. Evidence: [unit results](evidence/admin-frontend-m4/unit-results.json), [Chrome results](evidence/admin-frontend-m4/browser-results.json), [verification summary](evidence/admin-frontend-m4/verification-summary.json). The five frontend artwork copies also match the preserved originals byte-for-byte: [asset comparison](evidence/admin-frontend-m4/artwork-copy-hashes.json).

Connected browser journeys cover A service draft/reopen/refresh; B monthly revision and four-collection protection; C successor/source comparison; D exact arithmetic and quantity change; E washing/replacement inclusion; F missing size, invalid quantities, unresolved compatibility, missing surcharge and conflicting rules; G accepted GH₵42 and unchanged receipt totals; H persistence and confirmed reset. Additional checks exercise included/loose branches, actual version1 refresh migration, save failure/read-only permissions, all six new screens at1024px, original artwork loading and A01–A11 regressions. New journeys assert no external page requests.

Actual captures were inspected for usable labels, controls, numeric readability and clipping. Browser testing found “Create draft revision” could also trigger form review as the button changed type; default submission is now prevented so the editor stays open. The narrow rule table clipped Medium labels; readable minimum columns now scroll within the table. Description/included-booking test assertions were corrected to inspect the actual semantic fields and established copy. No general visual-polishing workflow was run.

Functional previews: [A12 catalogue](evidence/admin-frontend-m4/A12-catalogue-drafts.png), [A13 plans](evidence/admin-frontend-m4/A13-plan-versions.png), [A14 editor](evidence/admin-frontend-m4/A14-four-collection-draft.png), [A15 proposal](evidence/admin-frontend-m4/A15-price-version-proposal.png), [A16 rules](evidence/admin-frontend-m4/A16-saved-pricing-draft.png), [A17 calculated42](evidence/admin-frontend-m4/A17-calculated-42.png), [optional50](evidence/admin-frontend-m4/A17-calculated-50.png), [unresolved input](evidence/admin-frontend-m4/A17-unresolved-material.png). Responsive captures are in the same directory.

## Open policies and stop

O1–O8 and final publication/staff authority, accounting, legal/retention and Admin-logo policies remain open. Rubber/plastic, Food remains, Metals, Wood and Liquid waste remain visible as unresolved classes and block calculation; hazardous material stays unsupported. Billing anchors, weekly/fifth-weekday entitlements, rollover, renewal, additional-versus-moved visits, bin ownership exceptions, final rates/compatibility/capacity and return timing are not finalised here.

[Preservation evidence](evidence/admin-frontend-m4/preservation.json): **2,721 original files checked, 0 changes**. No original native design/asset or earlier milestone evidence was overwritten. Tests use isolated Chrome profiles and synthetic records. No screen-reader/native-device/OS-keyboard, production security, real payment/accounting, backend or provider test is claimed.

**Stopped at A17 for owner functional review. A18 onward, Customer/Driver/public frontend, backend, database, live providers and deployment remain held.**
