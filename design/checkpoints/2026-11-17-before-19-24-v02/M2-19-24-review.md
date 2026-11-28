# Customer 19–24 v0.1 — owner visual review pending

17 November 2026. The owner approved 13–18 v0.4 visual design and inspected prototype interactions. This batch extends that approved system to exactly 19–24. It does not establish complete Customer acceptance.25 onward, Driver, Admin, coded frontends and backend/provider integration remain held.

## Native file and review entry

[Editable FigCraft document](DumpIt-mobile-M2-19-24-v0.1.figcraft) · [Numbered overview](exports/mobile-M2-19-24-v0.1/M2-19-24-six-screen-overview.png) · [Compact overview](exports/mobile-M2-19-24-v0.1/M2-compact-overview.png) · [Enlarged-text overview](exports/mobile-M2-19-24-v0.1/M2-large-overview.png).

Existing visible FigCraft 0.18.1 attached on 7979 reused on native Windows. Installed application and CLI remain in AppData/Local/Programs/ArtCraft/FigCraft. No reinstall, relaunch or Codex configuration replacement. New document created with Save As; prior files and original assets preserved. Checkpoint: checkpoints/2026-11-17-before-19-24/. Final preservation results and native inspection are recorded in automation/mobile-m2-19-24/final-audit.json.

|Number / ID|Native root|Purpose|Export|
|---|---:|---|---|
|19 / BK-09|8701|Optional photos/videos|[Preview](exports/mobile-M2-19-24-v0.1/19-bk-09.png)|
|20 / BK-10|8751|Review booking|[Preview](exports/mobile-M2-19-24-v0.1/20-bk-10.png)|
|21 / BK-12|8832|Payment|[Preview](exports/mobile-M2-19-24-v0.1/21-bk-12.png)|
|22 / BK-13|8860|Booking confirmation|[Preview](exports/mobile-M2-19-24-v0.1/22-bk-13.png)|
|23 / HI-01|8892|My bookings|[Preview](exports/mobile-M2-19-24-v0.1/23-hi-01.png)|
|24 / HI-02|8998|Booking details|[Preview](exports/mobile-M2-19-24-v0.1/24-hi-02.png)|

The six main exports are frozen review captures of the stated fixture, not six successive moments of one live run. In particular24 depicts a later completed-collection state with washing still in progress; the overview explicitly labels this. The live confirmed booking begins Scheduled. Normal phone390×844, compact375×667 and enlarged-text390×844 are native editable study frames. Scroll lower studies and focused price/details exports show content beyond the first viewport. Fixed action regions have reserved clearance; platform inset representations are design studies, not device measurement.

## Scope and behaviour

- 19 media is optional. Add photos or short video → device/camera choice → explicit external OS boundary → synthetic photo/video-poster fixture. Preview, individual removal, progress, failure/retry, unsupported/oversized, denied/cancelled and Skip exist. No file is captured/uploaded, no video actually plays and no storage/deletion runs. Retention copy preserves automatic removal after initial pickup completion. Formats/bytes/duration remain unset proposed configuration.
- 20 uses grouped text, quiet dividers and readable price rows rather than a card for every detail. Location, date/service arrangement, bin/loose load, waste, vehicle where needed, washing, temporary bins and same-original return are available with Change paths. A persistent contained total and white Continue anchor the screen. Price/capacity and dependent choices are rechecked; missing return/entitlement/capacity/expired-price states prevent confirmation. Quotes have no invented hold duration.
- 21 is app-owned Paystack handoff/return simulation. The outside-phone boundary does not imitate a hosted checkout or collect credentials. Returning success still requires Check payment before View confirmation. Pending does not confirm or start another attempt; known failure/cancellation retains selections and can retry. A fully covered eligible regular collection confirms without paid checkout. No entitlement is consumed.
- 22 shows DEMO reference/date/location/service summary after checked simulated success or covered validation. View booking and Return Home are linked. No internal dispatch or customer-facing driver assignment. A pending/error guard is included as a review state.
- 23 is a divided booking list with a compact status selector and Filters action. Upcoming/completed/cancelled/payment-pending/empty states, date/service/location filters and details links exist. Confirmed booking snapshot is kept separate from a new editable draft. Review fixtures do not populate a new customer's account silently.
- 24 prioritises separate collection, original-bin washing and return stages, then location/map/access, load/waste/services and payment/media. Original and optional temporary-bin returns remain separate, including partial per-bin outcomes. Collection completion makes media unavailable independently of washing. Receipt/payment and support entries stop at the explicit held destination;25/support interface is not designed.

## Synthetic scenarios and configuration

On the Sheets and boundaries page, present **19–24 · Review journeys** (root12573) and select A–E. These controls are outside-phone reviewer fixtures. Native main19 is the ordinary optional-media entry. The earlier16/17/18 continuation links in this new file now enter19 and review Change paths return20 after validation. Original source documents are preserved.

|Scenario|Illustrative choices|Expected amount/path|
|---|---|---|
|A|One Medium, regular date, no washing|GH₵20 → simulated payment → checked confirmation|
|B|Medium20 + custom date15 + washing7, no temporary|GH₵42; later collection completed, washing/return outstanding|
|C|B plus one Medium temporary replacement8|GH₵50; fee includes ANY new rubbish in temporary bin at retrieval|
|D|Unsuccessful simulated payment|Draft retained; no booking confirmation; retry/check path|
|E|Eligible existing included collection, regular date, no paid extras|Covered/GH₵0 calculated → Confirm collection; no paid checkout|

See automation/mobile-m2-19-24/mock-config.json, preserving the approved prototype's illustrative formulas. All rates, dates, capacities, limits and records are samples, not approved commercial terms. Included collection base is not charged twice; any eligible configured paid extras remain separate. No fifth-weekday, renewal-period, credit, deposit, refund or guaranteed-turnaround policy added.

## Coverage beyond six main screens

- 19: empty; selected; uploading; unsupported; oversized; upload-failed; permission-denied; picker-cancelled.
- 20: standard; with-temporary; covered; covered-extras; changed-price; expired; missing-return; no-entitlement.
- 21: processing; awaiting-confirmation; successful-return; failed; cancelled; existing-pending; late-payment-resolution.
- 22: covered-confirmed; pending-not-confirmed.
- 23: empty; upcoming; completed; cancelled; payment-pending.
- 24: collection-complete-washing-pending; with-temporary; payment-pending; cancelled; partial-bin-return; washed-not-returned; fully-returned; media-cleanup-retrying; original-returned-temporary-outstanding.

Additional sheets are BK09 media chooser/preview, SH08 camera explanation, CU03 authorised location choice, BK11 checking/expiring/expired/changed quote/capacity states and HI01 status/date/service/location filters. These are scenes within existing families, not new main-screen counts. The global ledgers remain 60 main screens and 22 sheet/dialog families. Driver portions of shared families remain incomplete and held.

## Skills applied and concrete decisions

- **ui-ux-pro-max**, C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md (no version declared), plus mobile guidance/pro-rules: logical forward/back paths; optional upload with accessible recovery; visible selected filters and distinct pending/error/success feedback; reusable44–56+ high targets; reserved fixed-action and gesture regions; compact/enlarged-text studies. No claim of OS semantics or assistive-technology testing.
- **design-taste-frontend**, C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md (no version declared): compatible typography/alignment/spacing restraint, one purpose heading, quiet secondary context, consistent material and useful imagery. Its website-oriented scope excludes native/multistep patterns, so those defaults did not control this mobile flow.
- **impeccable 4.0.4**, C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md; new-work, operate, craft-floor, android and polish references: Operate extension of the incumbent system, concise grouping, purposeful raster photo, one batched render inspection/correction and confirmation, fresh finish reviewer and documenter. No new visual identity. Preserved Poppins, black/charcoal, white actions and restrained green. Detector on authored mjs reported one advisory #303030 outside palette: that is the FigCraft page/canvas backdrop, not upload Track (which uses Divider424242) or new application token. This regex scan is not a native design analyzer.

## Observed issues and corrections

First batched render inspection found the multi-row booking-status controls consumed too much compact-phone space and the current selection was weak. Consolidated into one status selector and Filters action; the status picker has checkmarks. Reduced repetitive history location strings, moved separate service stages into the first details viewport, preserved lower-scroll access and action clearance. Enlarged two-action footer reserves a gap between primary/secondary controls. Cancelled ordinary-booking fixture hides washing/temporary stages.

Playback then exposed last-photo removal leaving upload progress visible. Fresh reviewer confirmed the narrow fix: direct and preview removal share conditional cleanup, clearing busy/failure/error only after the last attachment, preserving another attachment's state. Continue blocks failed selected media and offers Retry/Remove/Skip recovery; Skip remains available. Corresponding fix/recapture evidence is in automation/mobile-m2-19-24/. DESIGN.md's stale stage note was corrected by the fresh documenter; existing tokens and owner decisions preserved.

## Verification evidence and honest limits

Static FigCraft rendering: six mains, numbered/compact/enlarged overviews, upper/lower-scroll studies, payment states, covered review, media errors, quote/capacity sheets and original/temporary/partial-return variants were exported. Actual PNGs inspected for typography, alignment, grouping, readability, selected states, clipping and footer clearance. The fresh reviewer compared actual current PNGs to approved 13–18, with no further visual material fix.

FigCraft playback observations and final reviewer verdict are recorded below after the checks conclude. Source inspection verifies guarded payment confirmation, existing-attempt reuse, one snapshot per draft and changed-choice revalidation; source checks alone do not prove native runtime behaviour. proto.evaluate was not treated as a presenter-state override test.

Not performed: browser-product execution, Android/iOS runtime, Android system Back, OS keyboard/picker/camera, dynamic platform text scaling, real video playback, TalkBack/VoiceOver, actual upload/deletion, Paystack transactions/webhooks, concurrency, real entitlements, storage or backend tests. Native app and accessibility acceptance remain later-stage obligations.

## Unresolved policies

O1 billing/fifth weekdays/activation/entitlements; O2 issuance/deposit/damage/bin recovery; O3 moved/additional visits/cancel/refund; O4 materials/capacity/windows/hold timing; O5 return timing/access/credit attribution; O6 Paystack methods/renewal authority/pending/refund handling; O7 financial costing/allocation; O8 offline completion/media cleanup/conflicts remain unresolved. Media accepted formats, maximum size/duration and quote hold duration remain proposed/unset.

Receipt/support/Plans/Account destinations are held boundaries, not completed screens. This batch requires owner visual review before 25. Overall order remains all prototypes approved → all frontends accepted with mock data → backend integration.

## Final observed checks — 17 November 2026

|Check|Observed result and evidence|
|---|---|
|Native workflow|94 final export/reset/save/inspect calls returned without errors. Saved file reopened as clean document15:22 pages,13,592 editable nodes,236 variables,14 embedded images.|
|Preservation|All44 checkpointed original native files/assets/references match their SHA256 hashes. Earlier revisions preserved. final-audit.json lists every file and91 preview PNGs.|
|A — standard|Actual FigCraft clicks: regular20Nov → No washing → Skip media → Review GH₵20 → Paystack simulation → successful return remains unconfirmed → Check payment → confirmation DEMO-0042 → Home → Bookings. Same date/reference retained; Upcoming status selection works. Playback/A-01 through A-13.|
|B — washing|Actual media choice/device boundary/photo50%/preview/removal and Review GH₵42. Scrolled review shows20+15+7 and same-original return above fixed controls. Playback/B-01 through B-08. Later completed-collection/washing-pending details are static synthetic stage variants, not elapsed real work.|
|C — temporary|Actual fixture shows GH₵50 and scrolled20+15+7+8 breakdown. Included-rubbish wording visible with original return appointment. Playback/C-01 and C-02. An interrupted earlier C capture was invalidated by a native document edit/reset; it is labelled interrupted and is not passing evidence.|
|D — failure|Actual simulated failure return → Awaiting confirmation → Check payment → Payment failed/Retry. Review retained Home/Spintex/Baatsona,20Nov,oneMedium,General waste and GH₵20. Playback/D-01 through D-04.|
|E — covered|Actual Review shows Included collection/Covered/Confirm collection → direct confirmed DEMO-0042 with Covered by subscription; no paid checkout. Playback/E-01 and E-02.|
|Media correction|Explicit local two-attachment and failed-upload start fixtures, then real FigCraft UI clicks: preview removal retains remaining video50%; final direct removal clears progress; failed Continue stays19; recovery readable after scroll; Skip reaches20; Back19 is clean. Playback/fix-01 through fix-08. These are synthetic fixtures, not real OS/file/storage tests.|
|Source checks|Changed-choice revalidation/dependent cleanup inherited from approved13–18 plus review guards; pending-attempt reuse, one confirmation snapshot per draft, capacity/quote/entitlement guards, receipt/support boundary and preserved accepted-record fields inspected in authored interactions. Full duplicate-race, every change/filter/error combination and later-stage timelines were not exercised in playback.|

Supporting previews: [itemised prices](exports/mobile-M2-19-24-v0.1/focused/20-price-breakdown.png), [awaiting confirmation](exports/mobile-M2-19-24-v0.1/states/21-bk-12-awaiting-confirmation.png), [failed payment](exports/mobile-M2-19-24-v0.1/states/21-bk-12-failed.png), [covered review](exports/mobile-M2-19-24-v0.1/states/20-bk-10-covered.png), [collection completed/washing pending](exports/mobile-M2-19-24-v0.1/states/24-hi-02-collection-complete-washing-pending.png), [original returned/temporary outstanding](exports/mobile-M2-19-24-v0.1/states/24-hi-02-original-returned-temporary-outstanding.png).

Fresh Impeccable finish-review disposition: **ship**. The five material findings are resolved: stale stage documentation; remaining attachment progress; last-removal cleanup; failed Continue recovery; Skip clearing state. See [the final verdict](automation/mobile-m2-19-24/finish-verdict.md). This is a prototype craft verdict; owner approval of19–24 is still pending.
