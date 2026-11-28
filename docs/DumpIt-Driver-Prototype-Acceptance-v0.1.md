# Driver prototype acceptance audit — v0.1

20 November 2026. **READY FOR OWNER ACCEPTANCE.** This is the prototype audit result, not an owner acceptance decision. Customer is already accepted. The owner accepted Driver58–60 v0.1 visual direction for progression and requested this complete46–60 audit. Stop here: Super Admin, public web, coded frontends and backend integrations remain held.

Authorisation: `fbc86727-1ad1-4361-9a10-049885e90435/Pasted text.txt`. Read the current AGENTS, confirmed decisions, PRD, business rules, Driver inventory and the three M5 reviews. Kept the approved visual system and used the installed FigCraft0.18.1 attached connection on Windows, port7979. No reinstall, second design application or live service was used.

## Deliverable and preservation

- [Editable audit revision](../design/DumpIt-mobile-M5-58-60-v0.2.figcraft), saved and reopened clean: **54,429,341 bytes**, SHA-256 `578922a5231d7e5a1c5812cbb183c7fad239ecd63860c4d72c54129a0063d96a`.
- Approved [58–60 v0.1 source](../design/DumpIt-mobile-M5-58-60-v0.1.figcraft) remains unchanged: SHA-256 `7696f9eff6dc1594dff1464811d8567060f45fdaba05700ebad5d6e5f24d5d15`.
- [Three focused PNG exports](../design/exports/driver-acceptance-v0.1/README.md) and [new playback evidence index](../design/automation/driver-acceptance/playback-review.json). Approved overview/screenshots were reused, not regenerated.
- [Integrity comparison](../design/automation/driver-acceptance/final-integrity.json): all32 previously checkpointed files still match, including approved Customer documents, earlier Driver sources and artwork. Customer/Admin nodes in the audit copy are unchanged. All60 styles and the14-image index are unchanged; DESIGN.md and its sidecar are byte-identical. The198 changed pre-existing nodes belong to Driver interactions/bindings, their layout reflow, or a Driver review-flow entry. Eight prototype-only variables and three size/text versions of one contextual delivery sheet were added. Only the two existing current-history fixture defaults changed: Kofi/Ama start hidden until their applicable acceptance event. Temporary playback seeds were restored before final save.

## Primary-screen coverage

The15 Driver primary screens remain46–60. Shared entry is reused, not recounted. The [native coverage register](../design/automation/driver-acceptance/coverage.json) identifies every retained size/state root and contextual sheet. The counts below include the main root and authored layout/state alternatives; they do not mean that every alternative was replayed anew.

| Frame / screen ID | Main root | Retained roots | Coverage and audit result |
|---|---:|---:|---|
|46 / DR-01 Today|45963|11|Assigned/no-work/loading, vehicle unavailable, stale/offline and revoked; counts and outstanding returns now follow accepted work.|
|47 / DR-02 Assigned Jobs|45975|12|Whole assigned-stop targets, collection/bin/completed filters, empty/loading/failure and stale context; current completion labels and Account link corrected. Configured delivery is operable.|
|48 / DR-03 Route Map|45987|10|Selected destination/list, denied location, map failure and recovery. Existing navigation evidence retains the selected assigned address.|
|49 / DR-04 Job Details|46005|13|Customer, service, address/access, bin configuration, washing/no-washing, optional replacement, return/retrieval/delivery and removed assignment. Completed media stays unavailable; completed pickup action opens its accepted record.|
|50 / DR-06 Bin Identification|46023|15|Correct/wrong/unknown ID, unreadable/denied camera, manual fallback and duplicate scan. Identification remains separate from emptying.|
|51 / DR-08 Collection Checklist|46041|15|Independent per-bin identity and emptying, partial/unsafe/different/unbooked work, retained progress. No manual customer price.|
|52 / DR-11 Pickup Completion|54489|14|Required first-visit handovers, incomplete/ready, pending/failed/offline/duplicate/accepted, with DR-12 completed state. Washing/return remain owed; depot custody label corrected.|
|53 / DR-13 Return Job|54507|11|Independent return appointment, same-original IDs, no replacement, subscription/expired and combined alternatives. No new paid collection is required merely to return an owed bin.|
|54 / DR-14 Return & Retrieval|54525|15|Identity versus physical handback, optional temporary identity/retrieval and included rubbish, multiple originals, wrong/partial/failed access, pending/accepted. Current history requires applicable successful handovers.|
|55 / DR-16 Problem Reporting|54543|13|Affected assignment/bin, access/unavailable customer, missing/wrong asset, changed/unsafe waste, breakdown and failed return, validation/local/pending/accepted/failed/conflict. No automatic fee/payroll effect.|
|56 / DR-17 Sync & Pending Actions|54561|13|Local draft, queued, waiting, accepted, failed/retry, duplicate, outdated/conflicting assignment; locally recorded work is not authoritative completion.|
|57 / DR-18 Day Review|54579|12|Completed and unfinished work, exceptions, pending sync and closed day. Closing review does not bulk-complete owed handovers; totals include delivery consistently.|
|58 / DR-19 Work History|59906|9|Own read-only collection/return/earlier/combined records, AND filters, no-match/Clear, empty/loading/failure, whole-row taps and unavailable media.|
|59 / DR-21 Vehicle & Fuel|59923|8|Only assigned GA-2418-24, office-recorded litres, no issue/no vehicle/stale/unavailable/failure and fault workflow. Issue is not measured consumption; no stock editor or deductions.|
|60 / DR-20 Driver Account|59940|6|Contact draft/Save/Cancel, history/vehicle, preferences/help/privacy, sign-out, unavailable/revoked/error and already-authorised dual-mode switching. Regular Customer entry cannot grant Driver permission.|

Contextual coverage is additional to those15: DR-05 Navigate/Contact and external handoff recovery; DR-07 Arrival/Access problem; DR-09 Bin taking; DR-10 optional Temporary delivery; DR-12 accepted completion/media state; DR-15 Depot handover and discrepancy/location recovery. Retained utilities include assigned-work filters, manual ID/camera explanation, per-bin exception confirmation, progress/assignment-change recovery, issue category/affected bin, end-day confirmation, history filters, vehicle issue/report, contact editing, notifications, support/privacy, sign-out and authorised workspace confirmation. The new DR-02 delivery sheet completes the already-configured DEL-M5-01 branch; it creates no additional primary screen or new business-policy family. Old staged boundary authoring frames are preserved, but active46–51 links no longer enter those placeholders.

## Connected workflow results

**Kofi / COL-M5-01.** Reused the previously observed full assigned-job → selected navigation → arrival → DMP-M02/DMP-M03 identity → separate onsite-emptying sequence. The saved current action graph also runs this complete sequence. Identification alone does not empty a bin. M02 is taken for washing, M03 stays at the premises. No replacement is required in the ordinary fixture; the paid-replacement alternative separately gates TMP-M02 identity and physical delivery. Initial pickup acceptance leaves washing and original return open. New playback resumes at an explicitly seeded recorded-collection review, records the first-visit custody steps, accepts pickup, attempts depot receipt without location, recovers after confirmation, and reopens Kofi from Assigned Jobs. Media stays unavailable. A further focused check confirms completed-job navigation and correct depot custody. No actual media file was deleted or restored.

**Ama / RET-FEB-02.** New connected playback opens the assigned independent return, identifies DMP-M01 without claiming handback, records physical original return, checks history while TMP-M01 is still owed, returns through Account/Tasks and observes the retained partial handover. It then independently identifies and retrieves TMP-M01, records its new rubbish under the existing fee, and submits the return. The pending state precedes acceptance. Only then does the current dated row appear; tapping its customer-name area, outside the View button, opens the correct read-only return record. No second rubbish charge, new booking, plan-credit debit or inferred subscription rule is added. Earlier wrong-bin, failed/partial return and multi-original evidence remains valid.

**Remaining work and access.** Reused history filtering, vehicle/fuel/report validation, contact editing, sign-out and dual-authorised switching evidence where unchanged. Newly played47 →60 and46 →60, correct completed pickup re-entry, and DEL-M5-01 identification versus physical delivery; Today changes from one remaining/four completed to zero remaining/five completed after delivery, while collection/washing/return remain distinct activities. The second playback starts from an explicitly configured already-accepted Kofi/Ama snapshot, not a claim that those actions occurred again. Review key R now invalidates the synthetic Driver permission before showing revoked access. No actual staff access was changed.

Offline/failed/pending/retry/conflict/day-close behaviour uses the retained prototype scenarios plus focused current action-graph checks. An offline delivery displays “Saved on device · Not accepted”; its explicit handover action can be retried after the mock connection recovers. This is not a real durable offline queue or an approved O8 policy.

## Findings and corrections

Severity follows the owner's definitions. All listed findings are closed in v0.2; no unresolved Critical or Major prototype finding remains from this audit. No unrelated redesign was made.

| ID / severity | Observed defect | Focused correction and evidence |
|---|---|---|
|C01 Critical — DR-04/DR-12|Selecting Kofi again ran older fixture setup and restored pickup-photo availability after accepted completion.|Completed-event lock on all13 Job Details roots. Current graph check and new playback04 show unavailable media;14–15 verify completed action/destination. No real deletion claim.|
|C02 Critical — DR-14/DR-19|Current history initially marked Ama's return completed before the physical handovers or acceptance; Kofi also appeared before its current acceptance.|Gate current rows by accepted events; Ama additionally requires all applicable handovers. Earlier12Feb records remain identified historical snapshots. New playback06–11 proves absent/partial/accepted and correct detail.|
|M01 Major — DR-01/02/20|22 Account actions still led to an earlier staged boundary.|Guarded links now open60, preserving current work; playback05 and19 and current graph checks.|
|M02 Major — DR-19|History entries reacted only to small View controls.|All eight normal/compact row containers now carry the same guarded destination. Playback11 taps the name area; saved geometry confirms row targets ≥48 logical units.|
|M03 Major — DR-02/04|Configured DEL-M5-01 opened an unfinished delivery boundary.|Contextual assigned delivery sheet with separate identity/physical handover and repeat-safe acceptance. Normal, compact and enlarged layouts; playback16–18, focused renders and offline/duplicate graph checks. No O2 terms invented.|
|M04 Major — DR-15|A premature receipt attempt set mismatch feedback which correct-location confirmation never cleared.|Correct location clears that validation mismatch only when the assigned original ID is valid. Normal/enlarged sheets corrected; playback02–03 and graph check. Incorrect identity still cannot receive.|
|M05 Major — DR-20|Revocation review key changed the view but left synthetic Driver authorisation true.|It now sets authorisation false before revoked view. Playback19; graph check denies privileged job navigation and confirms Customer role selection grants nothing.|
|M06 Major — DR-01/02/04/18|Today and assignment labels retained the earlier “assigned” snapshot; day totals missed some delivery-completion combinations.|Bind retained labels to current events, account for all eight completion combinations, retain partial handover context and label completed pickup action accurately. Playback12–18 and eight-permutation check.|
|M07 Major — DR-11/15|Accepted pickup still displayed M02 “With driver” after recorded depot receipt.|Custody now reads “Received at assigned depot”; washing/original return remain outstanding. Playback20 and focused DR-11 PNG supersede the earlier label visible in15.|

Minor presentation: kept typography, colours, rounding, borders and existing layouts. The delivery identification control is secondary and physical delivery primary. No remaining non-blocking spacing issue was observed in the changed captures. This is not a claim of exhaustive native accessibility compliance.

## Evidence and review method

Reused the actual three approved overview PNGs and the existing batch reviews: [46–51 v0.2](../design/M5-46-51-review.md), [52–57 v0.1](../design/M5-52-57-review.md), [58–60 v0.1](../design/M5-58-60-review.md). Their playback directories retain full arrival/scanning/per-bin work, custody/replacement/return, exceptions/offline and Account/vehicle evidence. In52–57, D15/D22 are superseded by that batch's final queue/back checks; in58–60,01–08 prove transitions, while09–13 show the final navigation. The old58 populated overview is a separate accepted-history snapshot, not proof of current-timeline eligibility.

New evidence:20 focused Windows FigCraft-window captures, three native PNG exports, [16 passing saved-action/geometry checks](../design/automation/driver-acceptance/checks.json), [eight completion-count permutations and completed-action destination](../design/automation/driver-acceptance/retained-status-checks.json), coverage and preservation comparisons. These are different evidence types. Action-model checks evaluate saved FigCraft conditional actions; they are not UI playback, implementation unit tests, or device tests. New capture09 is pending submission, not acceptance. Capture04 proves media only and precedes the final status label correction;15 precedes the depot-label correction, superseded by20. The index marks these limits explicitly.

Static review checked changed type/labels, hierarchy, wrapping, contrast against retained surfaces, alignment, control sizes, scroll/fixed-action clearance and normal/compact/enlarged intent. New delivery sheets are375/390 wide, with56/64 controls; compact enlarged sheet height552 fits667-height study with reserved top/bottom room. Existing long pages use clipped scroll regions above fixed actions/navigation, with lower inset. Prior compact/enlarged scrolling evidence is reused; it was not rerun for every screen. Three exported PNGs were opened and checked for clipping/readability. All23 new raster evidence files carry factual origin metadata; scans found none missing. No website detector score or independent review-agent verdict is claimed for this focused native-prototype audit.

| Installed skill | Definition and version | Concrete use |
|---|---|---|
|`design-taste-frontend`|`C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version|Preserved the reference-led Poppins hierarchy, spacing/alignment, black/charcoal system and purposeful copy; no website/marketing defaults.|
|`ui-ux-pro-max`|`C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version|Mobile/pro-rules and quick-reference guidance: whole-row touch targets, consistent navigation, separate identity/action feedback, recovery and compact/enlarged controls.|
|`impeccable`|`C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`;4.10.0|Operate/craft-floor and relevant native audit guidance: inspect actual results, preserve incumbent design, remove misleading state, distinguish prototype from native functionality. Code-level native scorecard is inapplicable until an app exists.|

No skill was reinstalled. No design-system refresh was performed. Pre-existing historical stage wording in DESIGN.md/sidecar remains recorded drift; current owner instructions and the updated stage records control.

## Open policies and implementation risks

These are unresolved, not accepted business rules or silent prototype blockers being declared solved:

| Policy | Still unresolved |
|---|---|
|O1|Billing periods, fifth weekdays, mid-period activation, weekly/higher-frequency entitlements, skips/expiry and combined-return credit attribution. The described monthly package still has exactly four collections.|
|O2|Ordinary-bin issuance/deposit/delivery/rental/damage/cancellation recovery and customer-owned-bin support. Company ownership remains fixed. DEL-M5-01 is an existing configured assignment, not approval of those terms.|
|O3|Moved versus additional visits, failed-access/cancellation/missed-service remedies, cutoffs, refunds/credits and partial outcomes. Reports create no automatic charge.|
|O4|Accepted materials, quantities/mixed loads, vehicle compatibility, capacity/holds and service windows. No new capability is inferred from a prototype vehicle.|
|O5|Washing turnaround, return appointments, failed returns and coincident return/collection attribution. Temporary-bin rubbish inclusion remains fixed.|
|O6|Paystack methods, renewal authority, cash, pending payments and refund/reconciliation handling.|
|O7|Opening balances, inventory/fuel costing, allocation/reporting basis, salaries and corrections. Office fuel issued is not consumption and must not be double-counted.|
|O8|Offline completion authority, downloaded media/cache cleanup, conflict resolution and stale/reassigned work. Local progress and accepted completion remain visibly distinct prototype alternatives.|

Legal/retention wording, staff deactivation and dual-role identity handling, support contacts and office configuration also remain unresolved. Sample dates, identifiers, contacts, litres and outcomes are fixtures. No business rates, permanent offline restrictions, access policy or legal terms were approved through this audit.

**Not run:** real React Native/Expo Android/iOS execution; OS keyboard/IME or system text scaling; TalkBack/VoiceOver, focus order or accessibility certification; native safe-area/gesture/Back behaviour; GPS/Google Maps intent/browser fallback; actual QR camera, camera/location/call permissions; durable offline storage/restart/sync, multi-device concurrency or idempotency; server-enforced authorisation/revocation; real media deletion/cache prevention; provider/backend, payments, office stock, payroll or accounting effects. Form taps and filters use fixed prototype fixtures. The frontend stage must implement and test these behaviours on their target platforms after the complete prototype set is approved.

**Acceptance boundary:** READY FOR OWNER ACCEPTANCE, with the listed policies isolated and native implementation tests outstanding. The owner must accept the complete Driver prototype. This audit does not open Admin or change the agreement: all prototypes approved → all frontends accepted with mock data → backend/provider integration.
