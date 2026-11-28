# Owner approval —18 November2026

The owner approved31–36 v0.2 prototype visuals and authorised37–42. The historical review below is preserved; its pending/stop-at36 wording describes delivery before that approval. No native/accessibility/provider/backend test acceptance is implied.

---

# Customer 31–36 v0.2 — corrected batch for owner review

The owner accepts v0.1's overall visual direction and requested targeted corrections. **Final visual approval remains pending.** Exactly31–36, affected states/sheets, the shared26 sample and compatible links were revised. Frame37 onward, Driver, Admin and implementation remain held. All prototypes approved → all frontends accepted with mock data → backend integration remains the delivery order.

The existing visible FigCraft0.18.1 installation and attached port7979 were reused on native Windows. [Editable v0.2](DumpIt-mobile-M3-31-36-v0.2.figcraft) was saved and reopened with dirty:false. V0.1, earlier native documents, original assets/references and v0.1 exports remain preserved. The [audit](automation/mobile-m3-31-36-v02/final-audit.json) verifies156 earlier files by SHA-256. The prior review is [preserved here](checkpoints/2026-11-18-before-31-36-v02/M3-31-36-review.md).

[Six-screen overview](exports/mobile-M3-31-36-v0.2/M3-31-36-six-screen-overview.png)

[Full-scroll Bin details](exports/mobile-M3-31-36-v0.2/focused/34-main-full.png) · [Full shared washing record](exports/mobile-M3-31-36-v0.2/focused/26-main-full.png) · [Awaiting dates](exports/mobile-M3-31-36-v0.2/32-primary.png) · [Reviewed renewal-ready dates](exports/mobile-M3-31-36-v0.2/state/32-renewal-ready-dates-reviewed.png)

|Frame / ID|Preview|
|---|---|
|31 / PL-04 — My subscription|[Primary](exports/mobile-M3-31-36-v0.2/31-primary.png)|
|32 / PL-06 — Renew subscription|[Primary](exports/mobile-M3-31-36-v0.2/32-primary.png)|
|33 / BN-01 — My bins|[Primary](exports/mobile-M3-31-36-v0.2/33-primary.png)|
|34 / BN-02 — Bin details|[Primary](exports/mobile-M3-31-36-v0.2/34-primary.png)|
|35 / BN-03 — Bin return|[Primary](exports/mobile-M3-31-36-v0.2/35-primary.png)|
|36 / CU-02 — Notifications|[Primary](exports/mobile-M3-31-36-v0.2/36-primary.png)|

There are **116 canonical PNG exports** in the [manifest](automation/mobile-m3-31-36-v02/export-manifest.json), including required states, normal/compact/enlarged and full-scroll evidence, shared26 views, date-review sheets and a [clearly labelled bin progression](exports/mobile-M3-31-36-v0.2/bin-washing-return-progression.png). Extra scenes are variants/studies, not added main-screen IDs. Counts remain60 mains/22 additional sheet-dialog families.

## Exact corrections

**Shared bin status, including26.** The current sample is15February2027: original DMP-M01, temporary TMP-M01, waste collected12February, original return appointment15February09:00–12:00. Collection, taking for washing and washing are completed; the original is ready for return, return pending; the temporary remains at the customer's premises with retrieval outstanding. [26](exports/mobile-M3-31-36-v0.2/26-primary.png),33,34,35 and current notifications agree. Ready notification08:20 follows washing-completed08:15. New washing/return links use the same record COL-FEB-02. A leftover November collection date found in the first render was rebound to the correct shared value. Current26 says Washing / Completed; its original return stays Pending. Washing-in-progress and later handover completion are explicitly separate review scenarios, not competing descriptions of the shared snapshot. Older November-record variants remain labelled historical/separate.

**31.** Kept four progress segments, two completed/two remaining and exactly5/12/19/26February with their correct statuses. Moved the existing concise1medium/General waste/Friday summary before the dates. Grouped plan identity with8-point gaps and retained one quiet location line; no new large card or commercial policy.

**32.** Awaiting dates now uses a secondary Review dates action and an unavailable-date sheet; there is no payment path while four dates are unconfirmed. A [separate ready variant](exports/mobile-M3-31-36-v0.2/state/32-renewal-ready-dates-reviewed.png) has four explicit manually configured dates,5/12/19/26March2027, and GH₵80. The customer first reviews [all four dates and the total](exports/mobile-M3-31-36-v0.2/sheets/review-four-renewal-dates.png), then confirms them before Continue to payment is enabled. Its reviewed status is Ready to pay. Failed, pending, cancelled and successful simulated payment states remain and retain those dates. Checked success records one paid next package; failures/unverified returns grant none. The current February allowance stays separate. March dates are a standalone illustrative ready fixture, not a monthly anchor, automatic schedule,28-day period, fifth-weekday rule or approved availability promise. GH₵80 remains mock data. Added96-point normal/compact and112-point enlarged scroll end inset and tighter16-point grouping; lower status/payment-history content is reachable above the fixed action.

**33.** Preserved both medium-bin cards and their artwork. The fixed action is now View washing & return, leading to the matching return record. Each whole card independently opens its own identity/custody/history and has a distinct planned accessibility label. No bin sale, deposit or ownership transfer was introduced.

**34.** Preserved illustration, identifier, ownership, custody and QR. Tightened metadata group gaps from24 to16, retained the120-point illustration in a128-point identity area, and increased scroll end inset to96/112. All three history entries fit the normal initial view; compact/enlarged screens scroll to the full history and Report a problem above the fixed action. Text and touch controls were not shrunk. Added a functional link to the matching washing record. QR payloads remain synthetic bin IDs only; scanning has not been tested and cannot complete a service.

**35.** Kept washing completion distinct from return and temporary retrieval. The original return remains outstanding at its agreed appointment; TMP-M01 remains at Home awaiting retrieval. The illustrative8 temporary fee includes new rubbish inside at retrieval. No extra collection charge or new paid booking is created. A quiet View washing progress link opens26; no customer-facing completion or driver-assignment control was added.

**36.** The default now has exactly two unread messages and two corresponding indicators. Other current messages, including the renewal reminder, are read. Counts derive from message read/visibility state; opening messages and mark-all update them. Newest appears first, with ready08:20 after washed08:15. Washing messages open26; ready/return messages35; upcoming collection opens its scheduled19February booking COL-FEB-03; renewal messages32; plan/payment links retain their corresponding records. Settings moved to the top utility position. Mark all as read uses the inherited text action, not a dominant white primary; it disappears when nothing is unread. Empty and disabled-permission variants remain. No dispatch/driver-assignment messages.

## Actual checks

**Static/native inspection:** opened both approved reference images, actual v0.1 previews and the corrected exports. Reviewed all six new mains,26, ready-renewal/full-date evidence, full compact34, enlarged32/34/36, empty/permission inbox and the progression board. Native geometry confirms independent clipped vertical scrolling, fixed-action clearance and intended end insets. Not all116PNGs received individual visual inspection; the manifest checks file validity/dimensions/hashes. Full-scroll views are supplementary studies, not initial phone viewports.

**Visible FigCraft playback:**26 fresh capture files are under [playback](automation/mobile-m3-31-36-v02/playback/). Sample saved captures were opened to verify their contents. No stale v0.1 capture is reused as v0.2 evidence.

|Check|Observed result|
|---|---|
|31 active plan|Four February visits; two completed/two remaining; service summary and Friday visible.|
|Unconfirmed dates|Review dates opened Four dates awaiting confirmation; no checkout or paid package.|
|Ready date review|Four March dates and80 shown; Confirm dates & total precedes Continue to payment.|
|Failed payment / retry / checked success|Return first awaited checking; failure granted no package. Checked success retained reviewed dates and left the February allowance unchanged.|
|Bin cards / history|Original opened ready/company custody; temporary independently opened Home/customer premises with retrieval outstanding. Full history/lower actions accessible.|
|34 →26 →35 →Back|Same February record, ready original and outstanding handovers; Back retained identity/status.|
|Unread and timestamps|Two indicators/count2; opening washing then ready messages reduced2→1→0;08:20 follows08:15.|
|Notification record links|Washing opened26; ready opened35; upcoming opened COL-FEB-03 scheduled19February; renewal reminder opened the blocked-date32 state. Back retained read state.|
|Secondary mark-all|Cleared both unread messages/count and removed its utility action.|
|Compact/enlarged scrolling|Full34 history/report action and compact32 lower information reachable above fixed actions. These frozen studies do not certify interactive OS font scaling.|

Playback also exposed a clipped Included in paid package total value in the linked booking detail. The amount field now says **Included**, with the full payment description retained separately; confirmation playback showed it fully readable.

**Not run:** Android/iOS runtime, OS keyboard/Back/swipe, real safe areas/Dynamic Type, screen-reader traversal, live QR scanning, OS settings/permissions or Paystack/provider integration. Planned accessibility metadata is not certification. No real payment, entitlement, notification transmission, bin custody movement or media deletion occurred. Pending/cancelled states are preserved and statically inspected; their entire interaction paths were not repeated in this targeted pass.

## Installed guidance used

|Skill|Actual definition / version|Concrete use|
|---|---|---|
|ui-ux-pro-max|C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; no declared version|Mobile pro-rules: scroll/fixed-action coexistence,48-point targets, truthful feedback, independently actionable cards and retained navigation.|
|design-taste-frontend|C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md; no declared version|Applicable preserve/reference typography, alignment and grouping; its marketing/multi-step-UI scope exclusion was respected.|
|impeccable|C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md;4.0.4|Polish/craft-floor guidance: correct misleading state and blocked tasks first, then local spacing and utilities. No visual-world replacement.|

The detector ran once on changed authoring sources; its sole advisory was the inherited neutral overlay scrim. No new palette was introduced. This focused revision has no new independent finish-review verdict; the earlier v0.1 verdict does not approve v0.2. The owner's approved black/charcoal/Poppins/white-action/coloured-bin identity and Splash-only wordmark rule remain.

## Remaining decisions

No remaining material defect was observed in the bounded checked views/paths. **Final owner visual approval is still required.** O1–O8 remain open, especially renewal anchors, which four dates belong to a package, fifth weekdays/mid-month starts, management remedies, bin issuance, return timing and payment authority. Proposed March dates,80 renewal,8 temporary fee and appointments are illustrative, not approved business terms. This does not accept the complete Customer experience. Stop at36.
