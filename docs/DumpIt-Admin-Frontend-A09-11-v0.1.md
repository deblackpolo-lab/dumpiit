# Admin frontend A09–A11

**Owner progression approval — 26 November 2026:** attachment `5d870675-fc74-4d36-a87c-2781c3418345` approves A09–A11 for continued frontend development based on reported functional verification and authorises A12–A17. Original delivery evidence/status below is historical; full FigCraft acceptance remains BLOCKED.

26 November 2026 · **Pending owner functional review.** Authority: attachment `6a194919-ff22-4edd-88af-34112856ada0/Pasted text.txt` accepts A04–A08 for continued development and authorises this bounded milestone. The existing React/TypeScript app now implements A01–A11. Approved FigCraft sources remain unchanged; historical full FigCraft acceptance remains **BLOCKED**.

## Run and inspect

The existing [local Admin](http://127.0.0.1:5173/) remains available. If stopped, run `npm run dev` from the workspace root. No new dependencies, environment variables or providers are needed. [Launch and fixture instructions](../apps/admin/README.md).

| Screen | Route | Working functionality |
|---|---|---|
| A09 Communities/subareas | `/areas` | Search/community/coverage filters; reviewed add/edit; duplicate/name/parent validation; stable IDs; unpublished synthetic additions; related area and booking links. |
| A10 Area detail/coverage | `/areas/SUB-BA01` | Hierarchy, effective weekdays/windows/restrictions, related bookings/resources and physical obligations; reviewed configuration, retained versions and future effective changes. |
| A11 Calendar/capacity | `/calendar` | Area/month/date selection, regular weekdays and dated availability/closures, independent collection/washing/return limits, booked work/resources, impact review and protected acceptance. |

Known address context is shown without inventing a geographic boundary or live map. Price-rule editing, booking creation/rescheduling, physical custody execution and area deletion are outside this milestone; no fake success action is provided for them.

## Shared records and safeguards

`packages/domain/src/areas.ts` adds typed communities, subareas and versioned effective/date configurations to the existing business state. Bookings/customers reference stable area IDs; booking location, date, window and commercial snapshots are preserved. Display-name changes update current labels without detaching work. New geography remains an unpublished synthetic draft.

`dayAvailability` derives reservations directly from unique confirmed bookings and linked washing/return records. The B02 day contains **5 collections, 2 washing bins and 1 return visit**. Accepted assignments reference those existing reservations, adding no duplicate consumption. Resource availability comes from the existing company fixtures and active commitments. Capacity units and vehicle compatibility remain distinct.

The five-to-four collection change is rejected; five-to-six can pass reviewed validation. Closures/paused coverage, unknown limits for reserved work, insufficient wash/return units, narrowed accepted collection or original-return windows and invalid hierarchy changes are blocked. Future changes retain prior effective versions. Every accepted configuration rechecks permission/revision and records an idempotent activity event. Configuring a day never changes accepted prices, moves/cancels paid work, completes collection/bin work or grants a package entitlement.

Bookings and Details use current hierarchy plus retained accepted location context. Dispatch checks applicable coverage/date/window/capacity and existing compatibility. Routes uses the same area IDs. Attention derives schedule conflicts; Dashboard and Handover share booking/obligation projections. Monthly packages still contain exactly four included collections; no fifth-weekday, billing-anchor, rollover or surcharge rule was introduced.

## Persistence and recovery

`apps/admin/src/data/persistence.ts` stores one versioned synthetic-business envelope under `dumpiit.admin.synthetic.v1` in this browser origin's `localStorage`. Runtime shape, identity, reference, duplicate-reservation and date checks run before hydration. Hydration reads only, preventing duplicate actions during React development rendering. Commands save before publishing accepted state.

Corrupt/incompatible storage is retained and reported; writes are blocked. Storage/quota failure applies no new business change. Another tab's accepted change triggers reload feedback instead of being overwritten. There is no live merge/sync. **Super Admin → Reset Demo Data → Confirm Reset Demo Data** explicitly replaces the saved snapshot with untouched seed fixtures and clears drafts; cancelling retains work.

Only synthetic business records persist. Session/profile controls and unsaved drafts stay in memory; reload retains the existing default authorised mock-session behaviour. Mock email codes/credentials are not stored. This is browser-local demo storage, not a database, production authentication or permission boundary. Tests use isolated browser contexts; unit/component storage resets between cases.

## Actual verification

**PASS:** TypeScript checking and production build (`npm run build`), ESLint (`npm run lint`), **43/43 unit/component tests**, and **31/31 installed-Chrome browser tests**, with no skipped or flaky browser results. Machine evidence: [browser-results.json](evidence/admin-frontend-m3/browser-results.json), [unit-results.json](evidence/admin-frontend-m3/unit-results.json), [verification summary](evidence/admin-frontend-m3/verification-summary.json).

| Journey | Verified behaviour |
|---|---|
| A Configure coverage | Baatsona → edit/review/accept → reopen/reload retains weekdays/restrictions; accepted booking amount/date remain intact. |
| B Calendar | Select area/date; inspect 5/5 collection, 2/2 washing and 1/2 return usage; assignments never double-count reservations. |
| C Prevent conflict | Insufficient capacity and closure proposals rejected; existing ineligible dispatch remains blocked with source records retained. |
| D Continuity | Booking → calendar → source → dispatch → assignment → Routes/Dashboard → reload retains coherent state. |
| E Protect paid work | Review exposes affected bookings and physical obligations; invalid change cannot silently cancel, move or reprice them. |
| F Reset | Accepted configuration survives refresh; cancelled reset retains it; confirmed reset restores seeded records across modules and refresh. |

Additional checks cover hierarchy duplicates/drafts/renaming, incompatible/corrupt storage, write failure, cross-tab overwrite rejection, permissions, idempotency/stale review, mock session destinations, and A01–A08 regressions. Actual Chrome layouts cover new screens at 1024px and the existing foundation at 1440/1366/1024/390px. New journeys assert no external page requests.

Actual previews were inspected for functional readability/clipping, including the 1024px calendar and the review's top and scrolled action area. Weekday labels were put in a consistent order. Review transitions now reset the dialog's scroll/focus to its heading; the long impact list remains scrollable. Regression testing caught that the first focus change also altered initial dialog keyboard navigation; heading focus is now applied only on review-stage transitions, preserving initial focus and Escape/trigger restoration. Return-window validation was added for dates with only a return reservation. No broad visual-polishing workflow was run.

Functional captures: [A09 hierarchy](evidence/admin-frontend-m3/A09-hierarchy-drafts.png), [A10 persisted coverage](evidence/admin-frontend-m3/A10-persisted-coverage.png), [A11 reservations](evidence/admin-frontend-m3/A11-reservations.png), [A11 blocked change](evidence/admin-frontend-m3/A11-capacity-rejected-actions.png). Responsive captures are in the same evidence directory.

## Remaining limits and stop

O1–O8, final staff/approval authority, accounting, legal/retention and Admin-logo policies remain unresolved. Synthetic weekdays, limits, resource compatibility and prices establish no permanent operating policy. Special-date pricing remains unresolved; payment cannot override unavailable capacity. No real provider, auth, payment, message, GPS, media-deletion or database operation occurred. No screen-reader, native-runtime, physical-device, OS-keyboard, Safari/Firefox or production-security certification is claimed.

[Original-design comparison](evidence/admin-frontend-m3/preservation.json): **2,721 files checked, 0 changed**. Prior native files, assets and milestone evidence are preserved. **Stop after A09–A11 for owner functional review. A12 onward, mobile/public implementation, backend/integrations, migrations and deployment remain held.**
