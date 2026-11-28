# Admin frontend A28–A33

Subsequent owner decision · 27 November 2026: attachment `ff93a8ab-ba1e-493b-860b-4b2b18d7f1f2` approves A28–A33 for continued frontend development and authorises A34–A39. The milestone record below is preserved as reported; current work is documented in [A34–A39](DumpIt-Admin-Frontend-A34-39-v0.1.md).

27 November 2026 · **Pending owner functional review.** Owner attachment `5812464c-a0dc-438e-afca-ec6197dc5286/Pasted text.txt` approves A24–A27 for continued development and authorises these six additional primaries. The existing React/TypeScript app, shared store and dark interface are extended. No new app, dependencies, backend or live operations. Historical full FigCraft acceptance remains **BLOCKED**.

[Open Company bins](http://127.0.0.1:5173/bins). The existing loopback dev server remains running. If stopped, run `npm run dev` from the workspace root. [Run/reset instructions](../apps/admin/README.md).

| Screen | Route | Working scope / actual Chrome preview |
|---|---|---|
| A28 Company bin register | `/bins` | ID/customer search; size, condition, allocation and location filters; current custodian and availability; registration and duplicate protection. [Preview](evidence/admin-frontend-m7/A28-1024.png) |
| A29 Bin identity/custody timeline | `/bins/:id` | Stable identity/ownership, description editor, condition observation, reviewed reservation, paired original/replacement, customer/service links, physical history and failed/pending observations. [Preview](evidence/admin-frontend-m7/A29-1024.png) |
| A30 Washing queue | `/washing` | Stage/search filters, physical intake/readiness, next action, source pickup and separate return/replacement obligations. [Preview](evidence/admin-frontend-m7/A30-1024.png) |
| A31 Per-bin wash details | `/washing/:binId` | Separate intake, washing start, completion and inspection reviews, guarded order, history and return links. [Preview](evidence/admin-frontend-m7/A31-1024.png) |
| A32 Return/retrieval planner | `/returns` | Customer/address, exact original and replacement, independent outcomes, accepted appointment/resources, partial/investigation filters and proposal links. [Preview](evidence/admin-frontend-m7/A32-1024.png) |
| A33 Return task details | `/returns/:obligationId` | Reviewed proposal/confirmation, depot release, original handback, separate replacement retrieval/rubbish/depot intake, failures and recovery. [Preview](evidence/admin-frontend-m7/A33-1024.png) |

## One physical source

`packages/domain/src/bins.ts` owns typed physical assets, accepted movement snapshots, observations and return plans. A bin's present position is its last accepted movement; history is append-only. Legacy obligation flags are materialised from the same per-obligation event history for earlier screens, not independently edited by the new UI. Reusing a retrieved temporary bin cannot reopen its earlier fulfilled obligation. Registration never transfers ownership or allocates a bin; unknown condition is unavailable until an observed condition is accepted. Reservation retains depot custody and cannot double-allocate a held/unavailable bin. Physical ID, size and original/temporary identity cannot be substituted through descriptive editing.

Collection/taken → depot intake → washing start → washing completion → inspection/readiness → depot release → original customer handover are distinct. A typed identity lookup moves nothing. Acceptance requires the exact expected bin, quantity1, evidence, explicit confirmation, current permissions, current review revision and duplicate protection. Failed/pending observations and their reviewed recovery never imply physical movement. Damaged/missing company bins and unsuccessful physical actions link from Attention to the actual asset. Ready-at-depot counts use the current physical stage.

For Ama, DMP-M01 release records the company carrier only; handback separately puts the original with Ama and fulfils its return. TMP-M01 stays with Ama until independently collected. Rubbish handling can be confirmed with collection as a separate accepted event, or remain outstanding for a later explicit action. Retrieved replacements stay with the company carrier and unavailable for reuse until depot intake. No additional collection fee, entitlement debit, refund, payroll, consumables or accounting entry is created.

Customer Details, Company bins, custody timeline, planner/task, Routes and Daily Handover consume these same events. Bookings link washing/return work without changing accepted payment or collection status. Driver and Vehicle details show recorded carrier custody. Handover also retains company-held replacements awaiting depot intake after customer obligations finish.

## Planning, fixtures and unresolved policies

Proposals do not change the accepted appointment. Confirmation checks configured area coverage/window/return capacity, known readiness, Driver access/employment/availability, Vehicle readiness/restrictions and known collection/return conflicts. Incomplete temporary/rubbish work retains its resource conflict after original handback. Rescheduling preserves appointment history while only the current accepted plan reserves its slot. Confirmation order controls the current plan, including acceptance of an older saved proposal; persisted appointment aliases must agree with it. It never silently moves a paid collection. An accepted carrier already holding an original cannot be replaced by a scheduling edit.

Only the bounded **Ama / GA-2418-24 synthetic return fixture** has represented compatibility. Unknown combinations remain proposal-only. Existing imported appointments and the earlier approved B01 combined-route fixtures are retained; their co-location is not general route/capacity policy. No fuel eligibility is established. Sample pricing and appointment dates remain illustrative.

The B06 static study reuses DMP-M04 for a different customer and calls Kofi “Kofi Asare.” The accepted frontend's **DMP-M04 / WASH-ADJOA / COL-B01-03 / Adjoa Asare** and **Kofi Owusu** relationships are preserved. The completed Esi task's “Recorded source original” is an unresolved historical label, not a fabricated exact physical asset. Imported custody baselines explicitly mark earlier stage times as unverified. Additional B06 available/reserved/damaged/missing stock rows are synthetic studies, not paid issues. Ordinary-bin delivery/incident recovery, deposits, damages, fees, guaranteed turnaround and general compatibility are not invented.

**O1–O8 remain unresolved**, including O2 issuance/deposit/damage, O3 remedies/refunds/visit changes, O4 compatibility/resources, O5 return timing/access/attribution and O8 offline authority. Four monthly slots and the accepted GH₵20 + 15 + 7 = 42 snapshot remain intact.

## Browser-local persistence

Same `dumpiit.admin.synthetic.v1` key; envelope **schema5**. Valid schema4 records gain one deterministic imported baseline per exact physical identity, physical assets, plans and observations. Existing bookings, prices, payments, assignments, people/employees/vehicles, subscriptions/entitlements, restrictions, custody events and accepted outcomes remain intact. Versions1–3 remain supported through validated earlier upgrades. Hydration performs no write or repeated baseline import; the next accepted action atomically saves schema5.

Duplicate identities/events, broken references, illegal stage history, wrong holders, invalid appointment windows and stale materialised custody flags fail recovery validation. Corrupt/incompatible data remains untouched. Save failure and stale-tab detection accept no business change. Confirmed Reset Demo Data restores the coherent full seed. Unsaved bin/appointment forms are local to their editor. Mock sessions/permission profiles reset on full reload as before. Tests use isolated Chrome profiles, preserving the owner's saved browser state.

## Verification

**PASS:** TypeScript, ESLint, production build, **128/128 unit/component tests** and **75/75 installed-Chrome tests**, with zero skipped/flaky results. The final full Chrome run completed with application files unchanged. An intermediate run was discarded after an in-progress persistence-validation edit triggered hot reload during a checkbox action; the clean rerun passed that journey and all regressions. [Browser results](evidence/admin-frontend-m7/browser-results.json), [unit results](evidence/admin-frontend-m7/unit-results.json), [verification summary](evidence/admin-frontend-m7/verification-summary.json).

| Owner journey | Executed coded-browser checks |
|---|---|
| A Registration | Register/reopen/refresh, duplicate rejection, description-only edit, reviewed allocation and double-allocation rejection. |
| B Washing | Adjoa's actual pickup/taken event → intake → start → completion → inspection; independent stages, no return/payment change. Kofi's no-replacement wash finishes without a future paid collection. |
| C Original return | Ama release-only then handback; A21/A28/A29/A32/A33/Routes/Handover agree across navigation/refresh. |
| D Temporary retrieval | Replacement still owed after original return; separate retrieval, rubbish and depot intake, no duplicate charge or credit movement. |
| E Identity/duplicates | Lookup alone moves nothing; wrong original, premature/repeated handover and repeated stage are rejected. |
| F Failed/partial | Failed/pending observation retains released custody through refresh, appears in Attention and investigation filters; successful original handback still leaves replacement work partial. |
| G Resources | Known conflict and unknown compatibility rejected, eligible configured return confirmed, older saved proposal subsequently accepted while retaining original-return/temporary state; Task Details shows the latest acceptance. Unit checks additionally verify superseded-slot release, confirmation order through refresh and partial-task conflicts. |
| H Persistence/reset | Accepted movements and schema4 history survive refresh; no hydration write; next action saves schema5; cancelled reset preserves work; confirmed reset restores independent baselines. |
| I Regression | Full A01–A27 navigation, booking/dispatch/progress, calendar/area, pricing, subscription, people, workforce, access/failure and migration suites. |

Actual six-screen1024px and390px captures were inspected for labels, controls, wrapping, clipping and bounded table scrolling. Representative washing, wrong-bin, failure and separate-exchange captures were also inspected. Tables scroll horizontally on compact browser layouts with their action column retained; this is Admin responsive verification, not mobile-app testing. [Capture inspection and hashes](evidence/admin-frontend-m7/preview-inspection.json). New browser cases reject external page requests and check page errors.

Corrections during verification: added the paired-bin and allocated-customer links; kept washing completion distinct from handback; retained replacement availability until depot intake; protected earlier outcomes when replacements are reused; corrected partial/superseded resource reservations; rejected unallocated stock entering a washing service; tightened saved-history validation; exposed damaged/missing assets in Attention; showed the proposed appointment window/resources and observed condition at review. The reset test was corrected to reopen Task Details after the intentional Dashboard navigation. A scheduling test initially chose an unconfigured Wednesday; it now uses the existing configured Friday without changing availability rules. A new Attention assertion was corrected to check the row status and the dialog's actual bin identity. Screenshot capture now resets scroll/focus before full-page evidence and uses viewport captures for dialogs, avoiding displaced fixed-navigation artifacts.

[Preservation](evidence/admin-frontend-m7/preservation.json): **2,721 original native documents/assets/references/exports, zero changes.** [Five frontend artwork copies](evidence/admin-frontend-m7/artwork-copy-hashes.json) remain byte-identical. Earlier evidence and originals remain preserved. The build has a nonblocking593.41kB main-bundle advisory; no performance certification is claimed.

These are real React/Chrome interactions and screenshot inspection. FigCraft playback, native mobile/runtime, OS-keyboard and screen-reader checks were **not run**. No physical scan, Driver-device synchronisation, real inventory movement, financial posting, provider or server-side security testing is claimed.

**Stopped at A33 for owner functional review. A34 onward, broad visual polish, mobile/public implementation, backend/database/providers, deployments and live operations remain held.**
