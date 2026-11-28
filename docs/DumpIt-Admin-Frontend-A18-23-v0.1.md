# Admin frontend A18–A23

**Subsequent owner decision — 27 November 2026:** attachment `380ddfc3-4146-4496-b565-78c6c1cf40b4` approves A18–A23 for continued frontend development based on the reported verification and authorises A24–A27. The delivery status, schema3 description and A23 stop below are retained as historical evidence. See the A24–A27 report for the current schema4 migration and stop.

26 November 2026 · **Pending owner functional review.** Owner attachment `cb397e95-d767-4643-84bd-3b9a38e7c5fa/Pasted text.txt` approves A12–A17 for continued frontend development and authorises these six additional primaries. The existing React/TypeScript application now covers A01–A23. Historical full FigCraft acceptance remains **BLOCKED**; this implementation does not change that audit result.

[Open local Admin](http://127.0.0.1:5173/) → Subscriptions, Customers or Drivers & vehicles. If stopped, run `npm run dev` from the workspace root. No dependencies or live services added. [Run/reset instructions](../apps/admin/README.md).

| Screen | Route | Implemented behaviour / actual Chrome preview |
|---|---|---|
| A18 Subscriptions | `/subscriptions` | Customer/reference search; status, plan and area filters; canonical customer/plan links; reviewed draft creation. [Preview](evidence/admin-frontend-m5/A18-1024.png) |
| A19 Subscription detail and ledger | `/subscriptions/:id` | Agreed terms, payment/coverage, four-slot periods, reserved/fulfilled/available/unresolved states, covered booking links and back context, history and non-operative management proposals. [Preview](evidence/admin-frontend-m5/A19-1024.png) |
| A20 Customer/business accounts | `/customers` | Search/type/status filters, contacts, stable account IDs, address/work counts, create account. [Preview](evidence/admin-frontend-m5/A20-1024.png) |
| A21 Customer details | `/customers/:id` | Reviewed profile/address editor, multiple locations, linked bookings and historical prices, subscriptions, payments, custody and activity. Focused accepted-original-return simulation. [Preview](evidence/admin-frontend-m5/A21-1024.png) |
| A22 Drivers | `/drivers` | Company personnel search by driver/employee ID, access/availability filters, canonical identity, current assignment/physical-work counts and profile links. [Preview](evidence/admin-frontend-m5/A22-1024.png) |
| A23 Driver profile | `/drivers/:id` | One Driver/Person/Employee identity; access and dated/base availability reviews, conflict validation, assigned/completed jobs, vehicle/route associations, physical work and activity. [Preview](evidence/admin-frontend-m5/A23-1024.png) |

`/customers/new` and `/subscriptions/new` reuse the corresponding editors. All six retain the established black/charcoal styling. No broad visual-polishing workflow or Doctor was run.

## Shared data and business integrity

`packages/domain/src/people.ts` extends the existing domain and pure command reducer. All screens read the same customers, service addresses, subscriptions, immutable agreed snapshots, entitlement periods/slots/events, bookings, payments, bin obligations, drivers, people, employee references, availability and activity. New forms share a review dialog that presents the actual proposed details before confirmation. Existing permission, revision, idempotency, failed-write and persistence guards remain in use.

Original customer IDs remain `CUS-B01-1`…`CUS-B01-6`, `CUS-AMA`, `CUS-MENSAH`, `CUS-ESI`; B04 names are matched to these existing identities rather than creating parallel accounts. Mensah Stores has separate 8 Market Lane and 12 Market Lane addresses. Current profile changes leave accepted booking/bin address snapshots and reserved service-area context intact. Entered contacts are synthetic `.example.test` values; identity verification is simulated.

Ama `SUB-FEB-AMA` / `PP-FEB-AMA` has exactly four reviewed Friday service dates: **5,12,19,26 February2027**. Two are fulfilled, one reserved (`COL-SUB-AMA03`), one available with no promised visit. These are service dates, not billing/renewal boundaries. The verified subscription amount/reference are not loaded; no package price is invented. Pending `PAY-REN-AMA01` creates no extra period or credit. Existing Clinic/Abena covered bookings gain explicit imported coverage contexts: their booked slot is identified; three other dates/dispositions stay unresolved. No invented future visits are created for them.

Normal covered-collection completion appends a unique **fulfilment observation**, once. It creates no PAYG charge or new payment. Reserved, fulfilled and unresolved are distinguishable; fulfilment does not settle O1 consumption/release, renewal, rollover, refunds or revenue recognition. Monthly fifth-slot/proposal attempts are rejected. A subscription draft creates no payment, booking or entitlement. Management proposals do not apply operational/commercial changes. Existing agreed terms are not rewritten by newer plan/pricing drafts. All pricing continues to use the single integer-pesewa engine; accepted Adjoa collection20 + special-date15 + washing7 = **GH₵42** remains unchanged in the existing source snapshot.

The added historical/scheduled Ama examples do not inflate the 15 February operational day. Dashboard and Bookings default to that workspace date; explicit all-date browsing and source-date Dispatch remain available. Calendar reservations follow the recorded service dates and retain existing capacity guards.

### Canonical custody

Before the accepted original-return event, DMP-M01 is washed/ready at depot and owed to Ama; TMP-M01 is with the customer. After the focused A21 simulation, the same canonical obligation records DMP-M01 **with Ama**, with only its original-return obligation fulfilled. A21, Routes, Attention and Driver physical-work views use the same custody projection. Follow-up actions derive from current outcomes, so a returned original is no longer requested again while temporary retrieval remains owed. TMP-M01 retrieval and its included rubbish remain owed after refresh and handover. Washing is not marked by the return event. No charge or entitlement debit is added.

Separate temporary retrieval requires its own accepted domain event and rubbish acknowledgement. It is covered by focused synthetic unit tests only; no A28–A33 execution interface was built. [Returned original](evidence/admin-frontend-m5/A21-Ama-original-returned.png), [custody after handover](evidence/admin-frontend-m5/A21-custody-after-handover.png).

### Driver identity and eligibility

Yaw **DRV-007 ↔ PERSON-007 ↔ EMP-007** refers to one person. Employee/payroll references are read-only; no salary record is created, removed or edited. Revocation blocks new dispatch and exposes an Attention exception with a source-driver link. Historical/completed assignments, unfinished physical tasks, employment references and customer bookings remain intact; no automatic cancellation/reassignment occurs. Availability cannot grant authorisation. Known active-assignment/physical-work conflicts and overlapping availability windows are rejected. Dated fixtures constrain new dispatch without inventing permanent shifts or company capacity. [Revoked profile/work retained](evidence/admin-frontend-m5/A23-revoked-retained-work.png), [dated availability](evidence/admin-frontend-m5/A23-dated-availability.png).

## Persistence migration

Same storage key: `dumpiit.admin.synthetic.v1`; envelope **schema3**. Valid schema2 state is extended with stable relationship metadata and clearly synthetic B04 fixtures. Version1 also receives the earlier catalogue/pricing migration. Existing operational/configuration records, accepted price amounts, assignments, progress, area changes, pricing drafts, payments, revision/idempotency history and obligations are retained. Migration does not generate accepted activity or write during hydration. The next accepted action atomically saves schema3. Relationship/slot/event checks reject corrupt, ambiguous or unsupported data without replacing its original stored bytes.

Actual Chrome migration retained an assigned Adjoa booking, its GH₵42 snapshot and a saved GH₵23 draft rate through refresh, then wrote schema3 only after a reviewed change. Unit tests also cover no hydration writes, corrupt relationships, fifth slots, duplicate fulfilment and deterministic Reset Demo Data. Confirmed reset restores all A01–A23 seed relationships. Test browser contexts are isolated; the owner's browser data is not reset.

Accepted customer/subscription drafts and changes survive refresh. Unsaved new people/access forms remain local to the mounted editor and are not promised to survive navigation/reload. Existing retained operational/pricing drafts keep their previous behaviour. Session/profile controls remain mock state, not persisted credentials or production security.

## Actual verification

**PASS:** `npm run typecheck`, `npm run lint`, `npm run build`, **92/92 unit/component tests**, **51/51 installed-Chrome tests**. No skipped/flaky browser results. These include all existing A01–A17 regressions and the ten new Chrome cases covering owner journeys A–H, migration, permissions/failure/session recovery and six-screen1024px checks. [Unit results](evidence/admin-frontend-m5/unit-results.json), [Chrome results](evidence/admin-frontend-m5/browser-results.json), [summary](evidence/admin-frontend-m5/verification-summary.json).

Actual browser journeys verified account create/reopen/rename with stable identities; multiple addresses; four slots/fifth rejection; covered booking→ledger→dispatch→failed/retried completion with one fulfilment; newer draft versus accepted pricing; original return→Routes→refresh→handover with temporary obligation retained; Yaw revocation and unchanged work; conflict rejection; saved draft refresh and confirmed reset. The Chrome cases also assert no external page requests. Domain tests additionally verify separate temporary retrieval includes rubbish without charging/debiting again. [Covered fulfilment](evidence/admin-frontend-m5/A19-covered-fulfilled.png), [payment/coverage](evidence/admin-frontend-m5/A19-payment-coverage.png), [saved subscription draft](evidence/admin-frontend-m5/A19-saved-draft.png), [created account](evidence/admin-frontend-m5/A21-created-account.png).

All six actual1024px captures were opened and inspected for readable controls, table content and clipping; page overflow checks passed. Functional refinements include preserving bin service-area snapshots, validating four-slot bindings before dispatch/completion, deriving follow-up actions from custody outcomes, exposing source-driver navigation and showing the actual source date/eligibility in Dispatch. Regression expectations were updated for enabled Subscriptions, three additional Ama source bookings, affected future/all-date counts and real older schema fixtures. Initial new browser assertions were corrected to use the actual canonical customer IDs, compound address labels and saved-editor return destinations. No failed check is reported as passed; the final clean suite is the linked evidence.

[Preservation evidence](evidence/admin-frontend-m5/preservation.json): **2,721 original native documents, assets, references and exports checked; zero changed.** Earlier milestone evidence remains in its original directories. The five frontend artwork copies match original source bytes: [comparison](evidence/admin-frontend-m5/artwork-copy-hashes.json).

Chrome execution and screenshot inspection are coded-web checks. FigCraft playback was not rerun or modified. No native mobile/runtime, OS keyboard, screen-reader, production authentication/security, live payment/accounting, provider or backend test is claimed.

## Remaining boundaries

No known failing check remains in the authorised A18–A23 scope. Owner functional review is pending. O1–O8, final staff/approval authority, billing/renewal/rollover/refunds, commercial entitlement disposition, accounting recognition, real company fuel types/capacity, legal/retention and final Admin-logo policies remain unresolved. Imported coverage amounts/dates that were not supplied remain explicitly unknown. All rates, service dates, permissions and identities are development fixtures.

**Stopped at A23. A24 onward, Customer/Driver/public frontend, backend/database, live integrations/operations and deployment remain held.** Historical full Admin FigCraft acceptance stays BLOCKED.
