# Functionality-first Admin A04–A08

**Owner progression acceptance — 26 November 2026:** attachment `6a194919-ff22-4edd-88af-34112856ada0` accepts A04–A08 for continued frontend development based on the reported tests/evidence and authorises A09–A11. This records the owner decision; the original delivery status below is historical. Full FigCraft acceptance remains BLOCKED.

26 November 2026 · **Pending owner functional review.** Owner authority: attachment `20600f5b-4be0-4201-acbc-2a271ae47cac/Pasted text.txt`. A01–A03 are approved as the working foundation. This milestone extends the same app to eight coded Admin primaries. Full FigCraft assembly acceptance remains **BLOCKED**.

## Run and review

From `C:\Users\Nana Kwadwo\Documents\DumpiiT`, run `npm run dev` and open [local Admin](http://127.0.0.1:5173/). The existing loopback preview is retained. No environment variables, real accounts or provider projects are needed. [Launch and fixture instructions](../apps/admin/README.md).

The initial session is an authorised mock Admin. For A06, use Super Admin → Sign out, then `staff@example.test` or read-only `readonly@example.test`, code `246810`. Other identities are rejected; no messages are sent. Super Admin also exposes controlled loading/error/failure/permission/pending-action fixtures and confirmed Reset to seed.

## Implemented screens and connections

| ID | Route | Working interactions |
|---|---|---|
| A04 | `/dispatch` | Eligible and blocked source work, booking inspection, driver/vehicle selection, reviewed atomic group assignment, current eligibility/resource checks, assigned work and accepted/rejected/failed attempts. |
| A05 | `/routes` | Driver/vehicle/date/area filters, selected assignment/booking, actual source links, stepwise mock collection progress, completion checklist, collection issue recording and separate physical follow-up records. Saved addresses provide a synthetic list-order fallback, with no live vehicle position. |
| A06 | `/access` | Authorised mock sign-in, wrong/expired code and retry, denied identity, sign-out, session interruption/recovery, safe return destination and full/read-only/revoked fixture feedback. |
| A07 | `/attention` | Source/customer/category filtering; source inspection; follow-up owner, next action and investigation note; derived unresolved facts remain open after investigation. |
| A08 | `/handover` | Derived scheduled/completed/in-progress/unassigned/unfinished work and outstanding physical tasks; pending actions and exceptions; reviewed handover note and immutable recorded snapshot without closing source obligations. |

A01–A03 retain their working search/filter/sort, selected-record details, Service/Payment/History and Back behaviour. Dashboard, lists, details, monitoring, attention and handover all read the same accepted state. Unimplemented modules and booking amendment/cancellation actions remain clearly unavailable. No decorative redesign, broad polish workflow or Impeccable Doctor was run.

## Shared-state architecture

`packages/domain/src/business.ts` defines connected typed customers, bookings, payments/verification, company resources, assignments, progress, per-bin obligations, support tasks, investigations, activity, attempts and handover snapshots. `projectBookings`, `operationalIssues` and `dailySummary` derive their screen projections; accepted commercial snapshots remain separate from operational state.

`apps/admin/src/data/seed.ts` creates one connected synthetic scenario. `store.ts` serialises actions against the latest snapshot through React Context + `useSyncExternalStore`. The pure reducer checks current authorisation, expected revision and idempotency. Pages share accepted business state; separate source-specific dispatch, investigation, handover and progress drafts survive route/session recovery.

No state library or provider dependency was added. The store is **in memory only**: reload restores the seed; confirmed Reset to seed clears local actions/drafts. Failed saves preserve accepted records and drafts, with assignment attempt outcomes retained.

## Business guards and source corrections

- Dispatch requires confirmed, not-started, unassigned work with verified payment or verified existing package coverage, valid capacity and a usable booked window. Kojo's `PAY-B01-06` remains paid but unconfirmed/ineligible because capacity/scheduling need resolution.
- Resources must be authorised/available company fixtures. Booked-window overlap blocks reuse of a driver or vehicle committed to active conflicting work. Completed historical collections do not remain active reservations. Missing/mismatched windows and changed load snapshots need review. No resource/capacity override exists.
- Compatibility is only the explicitly approved B01 vehicle/job/configuration matrix: Adjoa and Abena's one-medium-bin examples with GA-2418-24. It is not a general capacity, supported-material, fuel-type or vehicle-default policy. A group is accepted atomically after every selected member validates; partial acceptance is not silently inferred.
- Duplicate operation IDs return the existing accepted result; new IDs cannot assign a booking twice. Stale review revisions are rejected. Permission/session checks run again at the command boundary, including repeated requests.
- Assignment changes no payment, customer booking confirmation or collection outcome. Progress follows recorded steps. Completion requires waste-emptied confirmation and, for selected washing, the original-bin-taken checklist. It schedules a **mock** media-deletion state, not real deletion. Washing, same-original return, temporary retrieval and included rubbish remain separate and owed.
- Investigation changes accountability/history, not payment verification, capacity, compensation, assignment or physical fulfilment. Interrupted collections remain unfinished; no automatic recovery/rescheduling rule is invented.
- Handover requires a note, reviewed outstanding work/pending actions and a current snapshot. It is an operational review, not an accounting close. It can retain unfinished work and pending sync explicitly; recording it never completes those records or deletes their media.
- Corrected receipt provenance against the approved B01 review: **GH₵82 = Adjoa 42 + Kwesi 20 + Kojo 20**, including Kojo's unresolved service. Kofi's unspecified historical receipt/amount is not invented or totalled. His B02 DMP-M02 washing/return follow-up is now linked; Ama retains DMP-M01/TMP-M01. The initial total remains 82. Prototype amounts are not business rates.

## Actual verification

**PASS:** TypeScript checking and production build (`npm run build`), ESLint (`npm run lint`), **27/27 unit/component tests** and **23/23 real Chrome browser tests**. Machine evidence: [unit-results.json](evidence/admin-frontend-m2/unit-results.json), [browser-results.json](evidence/admin-frontend-m2/browser-results.json). Browser results come from the coded app, separately from historical static FigCraft evidence.

| Requested journey | Actual coded check |
|---|---|
| A — Assign | Dashboard → Bookings → Adjoa Details → Dispatch → confirmation → Details/List/Dashboard/History show the same accepted assignment, with collection not started and GH₵42 retained. |
| B — Progress | Recorded collection steps → checklist validation → completion → Details/Dashboard update; DMP-M04 is taken with return still owed, and other original/temporary obligations remain unchanged. |
| C — Ineligible | Kojo dispatch attempt is rejected, recorded and source-linked; paid amount 20, unresolved service and no assignment remain. |
| D — Recovery | Specific dispatch draft → interruption → wrong/expired code recovery → exact route/selected record/resources restored. Separate checks cover sign-out, denied identity, read-only action restriction, investigation source Back and record-specific progress notes. |
| E — Handover | Group assignment; complete Adjoa, Abena and already-in-progress Kwesi; handover retains 3 original returns, 1 temporary retrieval, 2 pending actions, the payment issue and planned delivery. A separate check leaves an interrupted collection unfinished through handover. |

Additional checks cover resource conflicts, failed-save retry, duplicate/stale actions, current permissions, loading/empty/errors, reset, keyboard/dialog behaviour and no external page requests during new business journeys. Responsive coverage: A04–A08 at 1024px and A01–A03 at 1440/1366/1024/390px. Functional captures were inspected for readability and clipping; A04, A05, A07 and A08 were also inspected at 1024px. No broad polish or complete accessibility certification is claimed.

Observed corrections during implementation: restored the persistent loading fixture after the store change; kept modal feedback in one live location; retained route/record-specific drafts instead of losing or leaking notes; exposed interrupted collection states in Dashboard progress and booking filters; corrected verified-payment receipt provenance.

Useful functional previews: [A04 accepted assignment](evidence/admin-frontend-m2/A04-assignment-accepted.png), [A05 completed collection with bin work owed](evidence/admin-frontend-m2/A05-collection-completed.png), [A06 mock sign-in](evidence/admin-frontend-m2/A06-mock-sign-in.png), [A07 investigation](evidence/admin-frontend-m2/A07-investigation-recorded.png), [A08 recorded handover](evidence/admin-frontend-m2/A08-handover-recorded.png). Responsive evidence is in the same directory.

## Limits and next gate

Browser coverage uses installed Chrome in an isolated profile. No native mobile runtime, OS keyboard, physical device, screen reader, Firefox/Safari, full accessibility or production security audit is claimed. The mock staff/capability fixtures are not the final staff/dual-role/approval matrix. Actual server work must authenticate the actor, enforce permissions and role-safe/customer-safe projections on every read/write, revalidate payment/resource eligibility transactionally, and persist version/idempotency/audit records. Customer payloads must not expose internal driver assignment. None of that backend/provider work is started here.

No real messages/payments, GPS, media deletion or database operations occur. Dedicated bin custody/delivery execution, general reassignment, route optimisation and final financial/refund/scheduling remedies remain outside this bounded milestone. O1–O8, accounting/opening basis, identity/legal/retention and final Admin-logo policy remain unresolved. No actual vehicle/fuel records were configured.

All approved FigCraft sources, assets and earlier evidence remain preserved. [Preservation comparison](evidence/admin-frontend-m2/preservation.json): **2,721 original files checked, 0 changes**. Historical full Admin FigCraft acceptance remains BLOCKED. **Stopped for owner functional review; A09–A75, mobile/public implementation, backend, providers, database/migrations and deployment remain held.**
