# Dumpiit — Customer prototype acceptance audit v0.2

19 November 2026 · **READY FOR OWNER ACCEPTANCE** · owner acceptance pending.

The three prototype blockers M1–M3 are resolved within the synthetic FigCraft scope, and the redundant section on 44 is corrected. Actual playback verified the affected paths; the disposition is not based only on new previews. All 45 canonical Shared/Customer main screens remain. No new main number, Driver design, Admin design, coded frontend or backend was created. All earlier owner-approved visual directions remain the authority.

Dumpiit is the company-operated waste collection service around Spintex, Ghana: Customer and authorised Driver workspaces in one Android/iOS app, with internal assignment in a separate Admin web dashboard. Delivery remains **all prototypes approved → all frontends accepted with mock data → backend/provider integration**. Customer acceptance does not occur automatically through this report. Stop at 45; Driver 46–60 and all later stages remain held.

## Saved revision and evidence

- [Editable integrated v0.3](../design/DumpIt-mobile-M4-43-45-v0.3.figcraft), **38,191,749 bytes**, SHA-256 11dfa67b069888fe2dfe6686ec902c698fd28a6bd5df15ec2210b96abe025366. Saved and actually reopened from disk through FigCraft; reopened document 5, dirty false, 55 pages, 726 variables, 14 embedded images. The visible application is left on the Home-state overview.
- Reused **FigCraft 0.18.1**, native Windows, attached port **7979**, at C:/Users/Nana Kwadwo/AppData/Local/Programs/ArtCraft/FigCraft/figcraft.exe and figcraft-cli.exe. Existing attached MCP performed drawing, variable/interactions work, inspection, rendering, saving, reopening and PNG exports. No reinstall, application relaunch, Codex settings replacement or restart was needed. An auxiliary standalone CLI attempt encountered a sandbox-local socket restriction; the working MCP completed the task.
- [63 fresh PNGs and index](../design/exports/customer-acceptance-v0.2/index.md): [Home overview](../design/exports/customer-acceptance-v0.2/Home-states-overview.png), [enlarged entry overview](../design/exports/customer-acceptance-v0.2/Enlarged-entry-overview.png), [record eligibility overview](../design/exports/customer-acceptance-v0.2/Record-eligibility-overview.png). These are real FigCraft exports; the native overview copies are editable review boards, not additional main screens or app destinations.
- [60 actual playback captures](../design/automation/customer-remediation-v03/playback/) and [capture guide](../design/automation/customer-remediation-v03/playback/index.md). Review-only scenario launchers deliberately load synthetic state. They are outside the customer flow and grant no real identity, payment, entitlement or physical handover.
- [Final preservation audit](../design/automation/customer-remediation-v03/final-audit.json), [PNG/capture hashes](../design/automation/customer-remediation-v03/export-manifest.json), [canonical 45-screen register](../design/automation/customer-remediation-v03/primary-register.json). **28/28** checked earlier native/asset/audit files match their checkpoints, including v0.2 and the original acceptance audit. Original style definitions and all 693 prior variable defaults are unchanged. The held Driver root 66 and Admin root 97 subtrees are unchanged. This is a bounded preservation check, not a claim to have hashed every file in the workspace.

The [v0.1 acceptance audit](DumpIt-Customer-Prototype-Acceptance-v0.1.md), all earlier native revisions, original artwork and prior exports remain historical evidence. Changed components and interactions are consolidated in v0.3; old document files were not overwritten.

## Blocker M1 — 06 / CU-01 Home states — PASS

**Initial finding:** roots 572 and 12587 covered newly registered empty Home and an upcoming confirmed pay-as-you-go booking. Active-plan, no-next-pickup, washing, original-return and payment-issue Home coverage was missing.

**Correction:** retain those two existing states and add seven state families in normal 390×844, compact 375×667 and enlarged-text 390×844 studies. Each remains a variant of 06. Actions use the matching existing record/plan/bin destinations; fixed tabs stay separate from scroll content. State presentations follow existing synthetic fields rather than create paid entitlement.

|State|Normal / compact / enlarged roots|Evidence and actual playback|
|---|---|---|
|Active monthly plan|43217 / 43272 / 43327|[Preview](../design/exports/customer-acceptance-v0.2/Home-06-plan-normal.png); 2 completed, 2 remaining, next 19 February. Playback 02b–04 opens the same four-date subscription and returns with progress retained. Newly activated 0/4 uses the same family: [preview](../design/exports/customer-acceptance-v0.2/Home-06-plan-newly-active.png).|
|Waste collected; washing outstanding|43382 / 43438 / 43494|[Preview](../design/exports/customer-acceptance-v0.2/Home-06-washing-normal.png); COL-FEB-02 and DMP-M01, collection completed, washing in progress. Playback 05–07 opens the matching washing record and returns to Home without closing the obligation.|
|Original bin awaiting return|43550 / 43607 / 43664|[Preview](../design/exports/customer-acceptance-v0.2/Home-06-return-normal.png); DMP-M01 ready, TMP-M01 at Home, separate 15 February 09:00–12:00 return context. Playback 30–32 operates compact scrolling and opens the correct return record.|
|Temporary bin with customer|43721 / 43777 / 43833|[Preview](../design/exports/customer-acceptance-v0.2/Home-06-temporary-normal.png); original already returned, TMP-M01 retrieval outstanding. Playback 33–34 opens that temporary bin's custody details.|
|No upcoming collection; original still owed|43889 / 43943 / 43997|[Preview](../design/exports/customer-acceptance-v0.2/Home-06-noUpcomingReturn-normal.png); no active package/future collection is fabricated. Playback 35–36 keeps return actionable without another paid collection.|
|Existing customer, no next pickup|44051 / 44099 / 44147|[Preview](../design/exports/customer-acceptance-v0.2/Home-06-none-normal.png); completed package 4 completed/0 remaining. Playback 39–41 opens the completed subscription and returns without reusing a completed date as the next collection.|
|Payment issue|44195 / 44249 / 44303|[Preview](../design/exports/customer-acceptance-v0.2/Home-06-payment-normal.png); existing failed renewal attempt, current package still 2/4. Playback 37–38 opens the same attempt without changing the current allowance.|

Preserved: [newly registered](../design/exports/customer-acceptance-v0.2/Home-06-newly-registered.png) and [upcoming paygo](../design/exports/customer-acceptance-v0.2/Home-06-upcoming-paygo.png). Fresh first-use playback 24–25 still ends at empty Home. Home context routing does not expose household-bin or household-plan fixtures in Shop; a subsequently purchased Shop plan must match its selected location.

**Files:** editable v0.3; Home-06-* PNGs and overview; resolved-screens.json, static-checks.json and playback in customer-remediation-v03. Scenario launcher root 44938 is review-only. **Checks:** seven route assertions, record-specific live navigation, retained Back state, compact scroll/book action above tabs, 0/4 and 2/4 and 4/0 consistency. **Limits:** synthetic snapshots, not scheduling guarantees or real billing/physical outcomes. Not every size/state combination was clicked end-to-end. No internal driver-assignment status was introduced. These limits do not leave the requested prototype coverage missing.

## Blocker M2 — enlarged 02 / 04 / 05 — PASS

**Initial finding:** compact 02/04/05 existed, but explicit enlarged-text studies and enlarged error/recovery coverage were absent.

**Correction:** add 16 editable enlarged and compact/enlarged frames. Enlarged body/actions use 20/30 type, headings 32/44 and 64-high primary actions. Content grows and scrolls above gesture reserves; it is not shrunk to force a single viewport. The unbranded illustration on Welcome is 260 square in these studies so entry actions remain reachable. Black/charcoal/Poppins/white hierarchy, official Splash-only logo and existing art remain.

|Screen / states|Enlarged roots|Compact/enlarged roots|Preview|
|---|---|---|---|
|02 / SH-02 Welcome|44357|44647|[Compact/enlarged](../design/exports/customer-acceptance-v0.2/Entry-02-compact-large.png)|
|04 / SH-04 empty, entered, wrong, expired, failure, resent|44384, 44423, 44462, 44502, 44542, 44582|44674, 44713, 44752, 44792, 44832, 44872|[Wrong code](../design/exports/customer-acceptance-v0.2/Entry-04-wrong-compact-large.png), [expired](../design/exports/customer-acceptance-v0.2/Entry-04-expired-compact-large.png)|
|05 / SH-05 reduced-motion/static success|44622|44912|[Static success](../design/exports/customer-acceptance-v0.2/Entry-05-compact-large.png)|

Empty/resent Verify is disabled; a wrong code stays on the error state until corrected, and expiry requires recovery. Paste/correction, resend, Change email and retry remain reachable. Six code controls fit without overlap; the planned single-code input semantics are design intent, not screen-reader certification. Static success has the illustration, green check, Email verified and Open Home; it does not create a booking, package or payment. Existing animated/reduced-motion alternatives remain preserved.

**Files:** editable v0.3; Entry-* PNGs and overview; entry launcher 44969 and current playback. **Checks:** actual compact/enlarged Welcome scroll shows Get started, Customer sign in and authorised Driver entry (22–23); Get started reaches registration and finishes empty Home (24–25). Actual wrong-code Verify does not advance, corrected code reaches static success, and Open Home works (26–29). Read-only actions verify disabled empty code and wrong-code guard. Static exports inspect headings, six code cells, recovery, spacing, safe-region reservations and full content. Driver entry is only the existing authorised staff sign-in/boundary, never Admin and never a grant of permission.

**Limits:** 20/30 enlarged studies are not the full OS font range. Registration in this enlarged-entry journey reuses existing 03; not every OTP recovery alternative was replayed live. No OS keyboard, email delivery, autofill or native focus was tested. No visible overlapping code cells or displaced primary controls were observed in the inspected layouts.

## Blocker M3 — 40 / AC-05 record eligibility — PASS within prototype scope

**Initial finding:** concern selector 33754 and related-record selector 33786 offered seeded February records to a fresh account and did not isolate selection by record type/context.

**Correction:** the concern selector changes only the issue type and clears stale category/record state. Related records are filtered by issue type, current synthetic customer/business/location scope, availability and actual fixture entitlement. A record is rechecked when opening/selecting/submitting; an invalid or unavailable record is cleared and cannot submit. Changing service/business/fresh-account context invalidates a stale key while keeping the report description. Hidden old mixed options have no actions. Category choices also match the concern; a valid record cannot bypass a mismatched category. Fresh general service questions need no fabricated record.

|Concern|Permitted synthetic examples|Exclusions / checks|
|---|---|---|
|Bin washing/return|DMP-M01 original or TMP-M01 temporary in their owning household context|No household bins in Shop; no seeded physical bin for a fresh account. Type and record revalidated on submit.|
|Booking|Owned COL-FEB-02, or the customer's current confirmed booking when context matches|No unrelated bin/payment/plan choice; the booking-origin report retains its selected reference/address/date.|
|Payment|Existing owned package or booking payment fixture appropriate to its context|No new transaction is created by the picker; unmatched/unavailable payment cannot submit.|
|Subscription|Existing owned four-collection package, or a subsequently paid matching-location package|Fresh account cannot select a seeded package; changing Shop/Home clears a mismatched package.|
|General service question|No linked record required|Category and description are still required; no invented bin is attached.|

**Evidence:** [eligibility overview](../design/exports/customer-acceptance-v0.2/Record-eligibility-overview.png), [owned bins](../design/exports/customer-acceptance-v0.2/Picker-Owned-bins.png), [fresh empty](../design/exports/customer-acceptance-v0.2/Picker-Fresh-account-empty.png), [authorised Shop empty bins](../design/exports/customer-acceptance-v0.2/Picker-Authorised-Shop-empty-bins.png), [stale Home record in Shop](../design/exports/customer-acceptance-v0.2/Picker-Stale-Home-bin-in-Shop.png), [loading](../design/exports/customer-acceptance-v0.2/Picker-Loading.png), [failure](../design/exports/customer-acceptance-v0.2/Picker-Load-failure.png), [unavailable](../design/exports/customer-acceptance-v0.2/Picker-Unavailable-record.png). Owned booking/payment/plan PNGs are in the export index. Review-only launcher 45051 exposes these ten cases outside the customer interface.

**Actual playback:** 10–14 selects the owned original, preserves COL-FEB-02/return context, reveals required-category validation, submits after correction and opens the matching issue. 15 shows a fresh account's empty result. 16–19 changes to Shop, clears the stale household bin and rejects submission even after a valid category, with no household bins offered. 20–21 retries load failure into only eligible booking records. The selected record, entered description and customer identity fixture remain consistent; changing a context does not grant a role.

**Files:** editable v0.3, Picker-* exports, current static-checks.json and playback. **Read-only checks:** typed bin/booking/payment/plan selections survive to the report/receipt; unavailable, fresh and stale-context branches reject invalid submission; no dangling destinations. **Limits/policy:** this enforces a bounded set of synthetic own-record fixtures, not real authentication, backend queries, database permissions or cross-organisation security. Final business membership/cross-site access and dual-role identity policy are unresolved. No unapproved permission grant is inferred; absent entitlement has an empty/unavailable result. Loading/unavailable alternatives were rendered and inspected; not every recovery branch was clicked live. The original fixture-isolation blocker is closed; real permission implementation is explicitly deferred by scope.

## 44 / AC-08 redundant section — PASS

The empty Return & retrieval heading and redundant sentence were removed from the main, compact, enlarged, full-content and affected return-state copies. Essential information stays under Company-owned bins: the company must return DMP-M01 and retrieve TMP-M01. Location/window and the fact that no new paid collection is required remain separate functional details. No filler or replacement heading was added.

[Main](../design/exports/customer-acceptance-v0.2/Delete-44-main.png) · [full content](../design/exports/customer-acceptance-v0.2/Delete-44-full.png) · [compact](../design/exports/customer-acceptance-v0.2/Delete-44-compact-Outstanding-services.png) · [enlarged full content](../design/exports/customer-acceptance-v0.2/Delete-44-large-full.png).

Actual playback 53–54 checks the corrected sections and scrolling, with Request deletion available despite outstanding services. 55–58 verifies identity-confirmed is not yet submitted, then Submit/pending, Request received with Account deletion is not yet complete, and Check status with the same DEL-027 and still-outstanding services. Account deletion remains separate from subscription cancellation. No real request, cancellation or deletion occurred. Existing wrong/expired/failure AC-09 states and prior failure/retry playback are preserved; not all were re-clicked here.

## Six earlier critical fixes — preserved and checked

|Finding|Current stored-action check and actual playback|Result|
|---|---|---|
|C1 Shop downstream address|Current Shop booking action 19 →20 uses Mensah Stores, 8 Market Lane, Spintex / Baatsona. [Actual final capture 43](../design/automation/customer-remediation-v03/playback/43-C1-shop-address-retained-by-live-booking-action.png). Home remains 22 Baatsona Road.|PASS|
|C2 held destinations / selected report record|24 →40 retains DEMO-0042/address/date, and Back returns to the same24. [47](../design/automation/customer-remediation-v03/playback/47-C2-report-retains-selected-booking.png) and48. 20 guards/21 Help retain their repaired existing destinations in read-only actions.|PASS|
|C3 washing exit lost origin|24 →26 →24 keeps DEMO-0042 rather than substituting COL-FEB-02. [45](../design/automation/customer-remediation-v03/playback/45-C3-washing-preserves-demo0042.png) and46; new Home-origin washing Back keeps Home, and its return action reaches35.|PASS|
|C4 first-use fixture leakage|Actual registration/verification 24–25 reaches empty Home; read-only traversal confirms no paid plan/physical bins/notices/booking, generic support and correct later-paid-plan deletion snapshot. Prior v0.1 audit's separate Account/bin checks remain preserved.|PASS|
|C5 paid-plan handoff|An explicitly preconfigured checked-payment fixture opens a newly active 0/4 plan with four reviewed dates and amount80, then no assigned bins. [49](../design/automation/customer-remediation-v03/playback/49-C5-paid-plan-keeps-four-reviewed-dates.png) and50. Current read-only actions preserve reviewed configuration and do not set physical bin/custody progress.|PASS|
|C6 support notification identity|ISS-021, 15 February12:20 notification opens the same issue/reference/date. [51](../design/automation/customer-remediation-v03/playback/51-C6-owned-support-notification.png) and52.|PASS|

The C5 setup did not repeat a payment transaction and is not provider evidence. Capture42 was a pre-recalculation Home-fixture render despite its filename; use final43 for C1. Capture44 preceded the actual washing transition; use45–46 for C3. Other captures include launchers and intermediate screens; 60 files do not mean 60 independent tests.

## Test methods, coverage and limits

**Static inspection/export:** all three new overview PNGs were opened and inspected, alongside selected individual/full-content/compact exports and focused FigCraft screenshots. The current 44 full layout and compact Home were inspected; enlarged entry and errors were inspected as rendered layouts. Corrected issues: initially misaligned Home tab labels, an all-used package reusing a completed date, Home washing/temporary navigation labels and return destination, active empty-code Verify, a wrong-code fixture matching the valid value, crowded compact Welcome art, overlapping review-launcher heading, and below-fold report validation (now scrolled into view). No new palette, typography system, decorative card treatment or repeated branding was introduced. Not all 63 PNGs were individually opened.

**Actual FigCraft playback:** the numbered live checks above cover Home record navigation/Back, compact Home scroll, enlarged Welcome scroll and entry, wrong/corrected code/static success, eligibility selection/submission/context invalidation/load retry, six critical regressions and deletion initiation/status. This is visible desktop prototype playback, with synthetic fixtures and deterministic transitions. It is separate from the checks below.

**Read-only saved-action evaluation:** [36 focused assertions](../design/automation/customer-remediation-v03/static-checks.json) and [18 broader assertions](../design/automation/customer-remediation-v03/static-journey-results.json) pass. The evaluator reads the saved native interaction AST; it is not a second UI engine or runtime test. Broad checks retain the prior thirteen journey groups: first use, returning sign-in/recovery, Shop through booking, loose load, optional washing/temp/return/price, verified booking payment, history/details, plan purchase/configuration, allowance/renewal guard, separate physical bin outcomes, thirteen notification destinations, account/help/issues and deletion. A stored destination existing alone does not prove semantic correctness; affected destinations also received the record-specific live checks described above.

**Preserved evidence:** unchanged full journeys from the v0.1 audit and earlier approved batch reviews remain applicable with their original limits. All required Customer sheet families and authored state coverage below remain present. Every frozen variant, error, maximum content case and alternative journey was not replayed; many size studies are not complete parallel linked flows. The requested missing states are now authored, rendered and have applicable live interactions checked. Sample prices and entitlements have not changed.

**Not run:** React Native/Expo or React browser frontend runtime; physical Android/iOS devices; actual Dynamic Type/font-scaling limits, OS safe-area APIs, OS keyboard/IME/paste/autofill, TalkBack/VoiceOver focus/traversal/announcements, Android system/predictive Back or iOS edge swipe, real location/camera/push permission settings, authentication/email/payment/support providers, backend queries/permissions/capacity, real account/media deletion, device caches or storage. Static safe regions, readable labels and designed targets are not native/accessibility certification.

## Canonical primary register — 45 present

All canonical primary roots remain in the reopened native document; prototype destination references have zero missing IDs. Preview links below point to preserved v0.1 exports for unchanged main views, except revised44. New Home/entry/picker previews are above. This revision does not falsely claim to have re-exported all unchanged primaries.

|Number / inventory ID|Native root|Preserved or revised preview|Authored coverage|
|---|---:|---|---|
|01 / SH-01|441|[Preview](../design/exports/customer-acceptance-v0.1/01-primary.png)|Restoration/unavailable session; compact.|
|02 / SH-02|456|[Preview](../design/exports/customer-acceptance-v0.1/02-primary.png)|Customer/staff entry; compact; enlarged and compact/enlarged studies added; see M2 below.|
|03 / SH-03|482|[Preview](../design/exports/customer-acceptance-v0.1/03-primary.png)|Required/invalid email, entered/sending/retry; compact/enlarged.|
|04 / SH-04|509|[Preview](../design/exports/customer-acceptance-v0.1/04-primary.png)|Entered/wrong/expired/resend/network code; compact; enlarged and compact/enlarged error/recovery studies added.|
|05 / SH-05|551|[Preview](../design/exports/customer-acceptance-v0.1/05-primary.png)|Release/drop/check; reduced-motion/artwork fallback; enlarged and compact/enlarged static success added.|
|06 / CU-01|572|[Preview](../design/exports/customer-acceptance-v0.1/06-primary.png)|Empty572 and confirmed-booking12587 preserved; seven additional state families and size studies; see M1 below.|
|07 / SH-03|1553|[Preview](../design/exports/customer-acceptance-v0.1/07-primary.png)|Empty/filled/invalid/sign-in code; compact/enlarged/keyboard plan.|
|08 / SH-06|1577|[Preview](../design/exports/customer-acceptance-v0.1/08-primary.png)|Expired/recovery/network/draft context; compact/enlarged.|
|09 / CU-07|1602|[Preview](../design/exports/customer-acceptance-v0.1/09-primary.png)|Partial/complete household/business profile, validation/discard; compact/enlarged.|
|10 / CU-03|1635|[Preview](../design/exports/customer-acceptance-v0.1/10-primary.png)|Empty/multiple/Home/Shop/selection; compact/enlarged.|
|11 / CU-04|1678|[Preview](../design/exports/customer-acceptance-v0.1/11-primary.png)|Map/manual, pin/location denial, coverage/error/access; compact/enlarged.|
|12 / BK-01|1728|[Preview](../design/exports/customer-acceptance-v0.1/12-primary.png)|Home/Shop, sole paygo summary, plan/additional/recovery contexts; compact/enlarged.|
|13 / BK-02|4882|[Preview](../design/exports/customer-acceptance-v0.1/13-primary.png)|Small/Medium/Large, zero/max/stock/loose load; compact/enlarged and lower-scroll studies.|
|14 / BK-03|4945|[Preview](../design/exports/customer-acceptance-v0.1/14-primary.png)|Waste choices, notes, unsupported/invalid content; compact/enlarged.|
|15 / BK-04|4992|[Preview](../design/exports/customer-acceptance-v0.1/15-primary.png)|Included/upgrade/incompatible/no compatible vehicle; compact/enlarged.|
|16 / BK-05|5033|[Preview](../design/exports/customer-acceptance-v0.1/16-primary.png)|Available/custom/unavailable/no-date; compact/enlarged.|
|17 / BK-06|5078|[Preview](../design/exports/customer-acceptance-v0.1/17-primary.png)|Default none, zero/partial/all washing and quantities; compact/enlarged.|
|18 / BK-08|5144|[Preview](../design/exports/customer-acceptance-v0.1/18-primary.png)|Return appointment/none available/no future booking; compact/enlarged.|
|19 / BK-09|8701|[Preview](../design/exports/customer-acceptance-v0.1/19-primary.png)|Skip/add/remove/photo/video, permission/picker/failure; compact/enlarged.|
|20 / BK-10|8751|[Preview](../design/exports/customer-acceptance-v0.1/20-primary.png)|Itemised20+15+7=42, covered/extras/temporary/return and change guards; compact/enlarged.|
|21 / BK-12|8832|[Preview](../design/exports/customer-acceptance-v0.1/21-primary.png)|Initial/pending/checked/failed/cancelled/interrupted/late payment; compact/enlarged.|
|22 / BK-13|8860|[Preview](../design/exports/customer-acceptance-v0.1/22-primary.png)|Confirmed/covered booking, reference and next actions; compact/enlarged.|
|23 / HI-01|8892|[Preview](../design/exports/customer-acceptance-v0.1/23-primary.png)|Empty/upcoming/completed/cancelled/pending, filters/full entry; compact/enlarged.|
|24 / HI-02|8998|[Preview](../design/exports/customer-acceptance-v0.1/24-primary.png)|Matching record, separate collection/wash/return/payment/media states; compact/enlarged.|
|25 / HI-03|14924|[Preview](../design/exports/customer-acceptance-v0.1/25-primary.png)|Payment/receipt/refund/coverage/failure contexts; compact/enlarged.|
|26 / HI-04|14990|[Preview](../design/exports/customer-acceptance-v0.1/26-primary.png)|Per-original wash stages, partial/return outcomes, media unavailable; compact/enlarged.|
|27 / BK-14|15059|[Preview](../design/exports/customer-acceptance-v0.1/27-primary.png)|Accepted/declined/ineligible/decrease/policy review and adjustment; compact/enlarged.|
|28 / PL-01|15114|[Preview](../design/exports/customer-acceptance-v0.1/28-primary.png)|Paygo/weekly unpublished/monthly/unavailable catalogue; compact/enlarged.|
|29 / PL-02|15186|[Preview](../design/exports/customer-acceptance-v0.1/29-primary.png)|Quantity/waste/weekday/wash/location/eligibility configuration; compact/enlarged.|
|30 / PL-03|15280|[Preview](../design/exports/customer-acceptance-v0.1/30-primary.png)|Four explicit dates/itemised quote, O1 alternatives and payment guards; compact/enlarged.|
|31 / PL-04|21523|[Preview](../design/exports/customer-acceptance-v0.1/31-primary.png)|New/active/used/inactive/no-plan/paused and remaining allowance; compact/enlarged.|
|32 / PL-06|21594|[Preview](../design/exports/customer-acceptance-v0.1/32-primary.png)|Unconfirmed dates blocked; separate four-reviewed-date/payment/retry fixtures; compact/enlarged.|
|33 / BN-01|21636|[Preview](../design/exports/customer-acceptance-v0.1/33-primary.png)|Original/temporary/none/multiple/delivery/damaged/missing; compact/enlarged.|
|34 / BN-02|21688|[Preview](../design/exports/customer-acceptance-v0.1/34-primary.png)|Original/temporary IDs, custody/history, identification; compact/enlarged.|
|35 / BN-03|21737|[Preview](../design/exports/customer-acceptance-v0.1/35-primary.png)|Original return and temporary retrieval independently pending/partial/failed/done; compact/enlarged.|
|36 / CU-02|21785|[Preview](../design/exports/customer-acceptance-v0.1/36-primary.png)|Unread/read/empty/denied/filter/deep links; compact/enlarged.|
|37 / AC-01|29834|[Preview](../design/exports/customer-acceptance-v0.1/37-primary.png)|Household/business/site/dual-role, contact edits and sign-out; compact/enlarged.|
|38 / AC-03|29960|[Preview](../design/exports/customer-acceptance-v0.1/38-primary.png)|Allowed/denied push, toggles/save error/motion/settings; compact/enlarged.|
|39 / AC-04|30042|[Preview](../design/exports/customer-acceptance-v0.1/39-primary.png)|Eight topics and in-app issue routes; support channel remains unconfigured; compact/enlarged.|
|40 / AC-05|30129|[Preview](../design/exports/customer-acceptance-v0.1/40-primary.png)|Required description/category, pending/failure/report receipt; filtered typed/contextual fixture selectors with submission guards (M3); compact/enlarged.|
|41 / AC-06|30168|[Preview](../design/exports/customer-acceptance-v0.1/41-primary.png)|Empty/loading/failure/status filters and long list; compact/enlarged.|
|42 / AC-06|30233|[Preview](../design/exports/customer-acceptance-v0.1/42-primary.png)|Open/review/information/recovery/resolved, response and long updates; compact/enlarged.|
|43 / AC-07|37503|[Preview](../design/exports/customer-acceptance-v0.1/43-primary.png)|Eight purpose-led entries/seven readers, no draft badge; compact/enlarged.|
|44 / AC-08|37578|[Preview](../design/exports/customer-acceptance-v0.2/Delete-44-main.png)|Outstanding/none/subscription/assigned/return/dual fixtures, clear company responsibilities without orphan Return & retrieval heading; compact/enlarged.|
|45 / AC-10|37626|[Preview](../design/exports/customer-acceptance-v0.1/45-primary.png)|Received/identity/processing/action/completed/failure/duplicate and scenario-specific receipts; compact/enlarged.|


## Required Customer sheet and state families

Seventeen Customer-applicable sheet/dialog families remain01–12 and18–22. Driver-only13–17 remain held. Counts remain **60 mobile main screens /22 additional sheet families**. New Home variants, size studies and review boards do not alter those counts. The following is preserved coverage, with the missing Home/enlarged/eligibility work now supplied above; existence is not blanket runtime or owner acceptance.

|Family / ID|Native evidence|Coverage / limitation|
|---|---|---|
|01 / SH-07|Customer/staff entry and authorised-workspace boundary33710|Customer entry/dual-authorised condition exists; workspace transition ends at the held Driver boundary. No role is granted. A full later-role destination is deliberately not built.|
|02 / SH-08|3727 location;12498 camera; denied/manual states|Explanation, denial/recovery and OS-return boundaries; real OS prompts are external and untested.|
|03 / SH-09|3740/3752 discard;33674 dirty contact;33704 sign-out|Cancel/keep/discard/sign-out; no Driver offline policy decision.|
|04 / CU-05|3804/3839/3876/3913;4398 Shop|Contact/access notes, entered values, lower content and validation.|
|05 / CU-06|3790 chooser;34492 authorised site|Business/site context and revoked/unauthorised variants; no invented membership grant.|
|06 / BK-07|7413, compact/enlarged siblings|Optional quantities/decline/availability; adds its sample fee once and includes rubbish at retrieval.|
|07 / BK-11|12481 and expiry/reconfirmation variants|Hold/recheck/payment interruption guards; duration/capacity rules remain O4.|
|08 / BK-15|19694;27 amendment15059|Date/amendment/consequence review; policy-dependent cancellation/decrease branches stop for O3/O6 instead of inventing refunds.|
|09 / PL-05|26223/26237|Management/proposed affected-date review; completion remains isolated under O1/O3/O6.|
|10 / BN-04|26245 and34 identification/history|Identity/ownership context exists; final ordinary-bin issuance/retrieval terms and request outcome remain O2. Do not call that settled.|
|11 / AC-02|33655/33680/33692|Contact/email changes, verification, dirty/error/retry patterns; actual keyboards/providers untested.|
|12 / AC-09|38835/38848/38865/38879/38891 plus wrong/expired/failed verification|Authored normal/compact/enlarged; confirmation, identity, Cancel, Submit, pending/failure/retry checked in the preserved v0.1 audit and the new playback below.|
|18 / CU-02|26255 detail;26264 filter;38 preferences|Related-record navigation, unread/read and permission settings; all 13 deep-link branches evaluated statically.|
|19 / CU-03|3790/12490/19678|Existing location selection across booking/plan contexts; Spintex / Baatsona and Home/Shop retained.|
|20 / HI-01|12535/13533;23 filter controls|Location/status/history filters and meaningful empty results.|
|21 / BK-09|12464 and OS-picker boundary12543|Optional source/capture/media entry, cancellation/permission boundaries.|
|22 / BK-09|12474 preview, remove and completed-pickup unavailable states|Media removal/preview; collection completion hides pickup media independently of washing/return.|

State-only SH-10 appears through loading/offline/retry/empty/denied/unavailable scenes on the hosts. The Home and enlarged-text gaps have been filled in this revision. Policy-bound alternatives are intentionally labelled externally; frozen layout studies are not fully linked alternative journeys.


## Business rules and visual-system verification

- Home22 Baatsona Road and Shop/Mensah Stores8 Market Lane remain distinct, both **Spintex / Baatsona**. Sector B/C are not configured subareas. Entered email/address/form values and meaningful state feedback remain; no global sample-value deletion was applied.
- Existing prices remain illustrative: Medium20 + custom-date15 + washing7 =42; optional temporary8 gives50, including rubbish at temporary retrieval. Four×20=80 is a sample quote, not an approved rate. No new deposit/refund, vehicle capability, fifth monthly visit or 28-day billing rule was introduced.
- Monthly fixtures retain exactly four dates5/12/19/26 February2027; active2/4, newly activated0/4 and all-used4/0 are coherent separate snapshots. Payment confirmation, booking confirmation and physical collection completion remain separate. A failed renewal does not change the current allowance.
- COL-FEB-02 and DEMO-0042 are separate records. DMP-M01 is company property and remains owed until physically returned; TMP-M01 custody/retrieval is independent. Collection completion does not complete washing/return, and a return remains owed without another paid collection. The customer cannot complete a physical handover by tapping these views.
- Completed pickup media remains unavailable independently of washing/return, checked in the broad stored-action assertions and preserved earlier scenes. Automatic media deletion is a later mock/lifecycle obligation, not a real deletion claim.
- Customer confirmation never waits for internal driver assignment. Staff entry remains authorised sign-in only. Account deletion can be initiated despite service coordination; request receipt is not completed deletion, and subscription cancellation is separate.

Both approved local references were opened: workouts-style-reference.jpg and approved-dumpit-concept.png. Black/charcoal, Poppins white hierarchy, restrained grey borders, rounded controls, monochrome character artwork and green success accent were retained. Existing coloured bins/vehicles were untouched. Official decorative wordmark stays Splash-only; new screens use purpose headings without promotional filler.

|Actual installed skill|Version and exact definition|Applicable reference and concrete decision|
|---|---|---|
|design-taste-frontend|No version declared; C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md|Read installed guidance; apply brief/reference preservation, consistent typography/spacing/alignment and local refinement. Respect its website/multi-step-product exclusion; no website scaffold, marketing layout or alternate palette.|
|ui-ux-pro-max|No version declared; C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md|references/pro-rules.md and relevant mobile/quick-reference guidance: scroll above fixed controls, native-safe-region reservations, enlarged labels/actions, retained form context, empty/retry feedback and typed eligibility. This informed the new scroll regions, OTP recovery and record filtering.|
|impeccable|4.0.4; C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md|reference/harden.md, adapt.native.md, craft-floor.md and applicable iOS/Android guidance, plus preserved polish/audit.native guidance: remove the orphan section, simplify purpose-led content, critique actual renders, separate fixture states and correct observed alignment/feedback. No code-level native score or accessibility pass was fabricated.|

## Unresolved policies

|Policy|Unresolved scope|
|---|---|
|O1|Billing boundaries, mid-period/fifth-weekday/weekly counts, skips/expiry and renewal/combined-return credits. Exactly four monthly collections is fixed.|
|O2|Ordinary-bin issuance/delivery/deposit/damage/recovery/customer-owned-bin terms. Company ownership is fixed.|
|O3|Extra versus moved visits, cancellation/access/missed-service cutoffs and refund/credit remedies.|
|O4|Accepted loads, quantities/vehicle compatibility, capacities/holds and service windows.|
|O5|Washing turnaround, one-off/failed return coordination and combined collection/retrieval attribution.|
|O6|Paystack methods, renewal authority/cash/pending/refund handling. Paystack selection is fixed.|
|O7|Accounting, balances, inventory/fuel costing/allocations, salaries and record retention.|
|O8|Offline authority, media/cache cleanup and sync/stale conflicts.|
|Additional|Final legal/privacy/service copy, retention periods, dual-role identity scope, deletion/service coordination, real support contact/hours and public deletion route. No legal policy is approved by this audit.|

Unapproved legal text remains externally identified in this report and the individual M4 review. Removing the customer-facing draft label is not legal approval. Statuses are synthetic scenarios, not operational promises. Weekly launch scope remains; unpublished/configuration-pending examples do not remove that requirement.


Final business-membership/cross-site record eligibility is also unresolved. The current picker demonstrates only authorised synthetic scopes and rejects unmatched records; it does not settle real membership policy or implement permissions. These policy boundaries remain externally documented and do not silently become approved rules through visual review.

## Remaining issues and disposition

No required prototype blocker M1–M3 remains open in the bounded evidence above. The frame44 redundant heading is removed. Minor N1 from v0.1 is corrected by scrolling new validation feedback into view. **N2 remains a non-blocking inherited behaviour:** on15, tapping the selected vehicle can deselect it, after which Continue shows compatibility validation. This was not broadly redesigned in the blocker-remediation scope; recommended later refinement is to retain a selected radio choice on a repeated tap. Existing approved layout, price and vehicle rules remain.

Policy-bound completions, real permissions and device/provider validation remain unresolved or untested as stated, not waived. New and corrected visuals await owner review. **READY FOR OWNER ACCEPTANCE** means the requested Customer prototype blockers have been remediated and the complete Customer experience can now be reviewed; it does not mean accepted. Driver46–60, Super Admin, public web construction, coded frontends and backend remain held. Stop after this report.
