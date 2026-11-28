# Customer 31–36 v0.1 — owner visual review

18 November 2026. The owner approved **25–30 v0.2 visual direction** and authorised this six-screen extension. **31–36 remains pending owner visual approval.** Frame37 onward, Driver, Admin, coded frontends and backend remain held. The agreement remains all prototypes approved → all frontends accepted with mock data → backend integration.

Editable source: [DumpIt-mobile-M3-31-36-v0.1.figcraft](DumpIt-mobile-M3-31-36-v0.1.figcraft). Existing visible FigCraft **0.18.1**, native Windows, attached port **7979**, was reused. No reinstall, connection replacement or backend integration. All earlier native files, original assets and 25–30 v0.2 PNGs are preserved; see [preservation and layout audit](automation/mobile-m3-31-36/final-audit.json).

[Numbered six-screen overview](exports/mobile-M3-31-36-v0.1/M3-31-36-six-screen-overview.png)

| Frame / ID | Editable root | Individual preview |
|---|---:|---|
|31 / PL-04 — My subscription|21523|[Preview](exports/mobile-M3-31-36-v0.1/31-primary.png)|
|32 / PL-06 — Renew subscription|21594|[Preview](exports/mobile-M3-31-36-v0.1/32-primary.png)|
|33 / BN-01 — My bins|21636|[Preview](exports/mobile-M3-31-36-v0.1/33-primary.png)|
|34 / BN-02 — Bin details|21688|[Preview](exports/mobile-M3-31-36-v0.1/34-primary.png)|
|35 / BN-03 — Bin return|21737|[Preview](exports/mobile-M3-31-36-v0.1/35-primary.png)|
|36 / CU-02 — Notifications|21785|[Preview](exports/mobile-M3-31-36-v0.1/36-primary.png)|

The export set contains **104 PNGs**: six primary previews,50 state variants,12 compact/enlarged studies,23 full-content studies, six sheets, six external boundaries and the overview. The six overview copies and inspection studies do not add main-screen IDs. The registers remain **60 main screens /22 additional sheet-dialog families**.

Useful evidence: [complete plan](exports/mobile-M3-31-36-v0.1/focused/31-main-full.png), [complete renewal](exports/mobile-M3-31-36-v0.1/focused/32-main-full.png), [both returns complete](exports/mobile-M3-31-36-v0.1/focused/35-state-both-returned.png), [partial originals](exports/mobile-M3-31-36-v0.1/focused/35-state-partial-multiple.png), [pending renewal](exports/mobile-M3-31-36-v0.1/state/32-pending.png), [failed renewal](exports/mobile-M3-31-36-v0.1/state/32-failed.png), [empty inbox](exports/mobile-M3-31-36-v0.1/state/36-empty.png).

## Fixture and business truth

The main synthetic snapshot is **15 February 2027**. The four configured Friday collections are **5/12/19/26 February**: two completed, two upcoming and two remaining. Newly active/unused external annotations use29January; all-used/inactive variants are later snapshots after26February. These are illustrative dates, with no holiday availability or commercial scheduling guarantee.

One medium original **DMP-M01** is associated with Home, **Spintex / Baatsona**,22BaatsonaRoad. Waste was emptied onsite12February; the main original was washed15February and is awaiting its illustrative agreed15February09:00–12:00 return. Optional **TMP-M01** is separately at Home and still owed for retrieval. Later fixtures record original return10:10 and temporary retrieval10:15 as separate events. Partial/missing/damaged/delivery/no-bin and no-temporary variants remain distinct. Returns stay owed without a further paid collection. The temporary fee includes rubbish inside at retrieval; no second collection charge is introduced.

All money is **mock data**. The existing example package is4×20=GH₵80; optional washing7 and temporary8 are separate recorded service examples, not approved business rates. Renewal is manual via a simulated Paystack boundary. A provider return first awaits confirmation; only checked success records one paid next package. Its service dates remain unconfirmed under **O1** and the current four-visit allowance is unchanged. Failed/cancelled/unverified attempts activate nothing. Pending checks reuse the existing attempt; repeated confirmed actions open the same payment record. This is prototype guarding, not production payment idempotency or reconciliation.

PL-05 presents proposed pause/skip/move/change/cancel and unresolved consequence review; it applies no credit restoration, cutoff, refund, cancellation or return abandonment. Configured QR artwork contains only public synthetic bin IDs and has no completion authority. The additional M02 example has no configured QR, so its identification region is hidden. No capacity in litres, purchase/deposit charge, renewal anchor, auto-debit support or fifth-weekday policy was invented. O1–O8 remain open.

Notifications use divided time-ordered service rows, read/unread markers, filtering and matching record links. Completed-return/retrieval messages appear only in those later fixtures. Support and OS settings remain explicit external/held boundaries; no frame37+ interface or real OS permission flow was created. Customer views contain no assignment/dispatch activity.

## Skills and concrete layout decisions

| Installed skill | Exact definition / version | Applied decision |
|---|---|---|
|`ui-ux-pro-max`|`C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version|Read mobile `references/pro-rules.md`:48-point targets, clear state/feedback, retained Back context, independently scrolling content and safe-area planning.|
|`design-taste-frontend`|`C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version|Applied reference/preserve principles to type, alignment and grouping. Its exclusion of multi-step product UI is respected; no website composition, generic palette or marketing copy was imported.|
|`impeccable`|`C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md`; **4.0.4**|Read new-work, craft-floor and relevant Android/iOS guidance; extend the approved world, inspect actual PNGs, correct material truth/navigation issues and use fresh finish review/documentation.|

Preserved Poppins, black/charcoal surfaces, white actions, grey dividers and approved coloured-bin artwork. Normal390×844 and compact375×667 layouts use24/20-point gutters; enlarged authored studies use20-point body type and64-point actions. Normal actions are56points high,36points from the bottom. Scroll viewports end16points before the action region with64normal/compact or80enlarged end padding. Small bin records are140points high,174enlarged; identity/status/ownership remain separate. Notifications are rows, not decorative cards. Decorative branding remains Splash-only.

The detector ran once on changed authoring sources. Its three advisories concern intentional pure black/white QR modules and the inherited neutral overlay scrim. It is not a native-accessibility audit. Fresh finish reviewer used shipped/fallback role instructions in an isolated agent; documenter records the observed system. No later-role work was delegated.

## Actual inspection and playback

**Static/native:** opened both approved reference images and the approved v0.2 overview. Inspected six actual new primary exports at readable scale; compact/enlarged samples, full31/34/35/36 content, partial/complete returns, empty/pending/failure states and the corrected overview. Native geometry/target/binding checks supplement visual inspection. Not all104PNGfiles received individual visual inspection. State/compact/enlarged captures are authored studies, not a native app.

**Visible FigCraft playback performed:**

| Path | Observed result |
|---|---|
|Active plan → renewal|Four dates;2completed/2remaining. Current paid package is separate from proposed next package.|
|Renew → failed return → Check payment|Return first awaited confirmation; check showed Payment failed / no additional package.|
|Retry → pending return → Check payment|Stayed awaiting confirmation with the same DEMO-RENEW-PAY-01 reference. No new checkout was started by Check payment.|
|Success return → Check payment → repeated action|Awaiting confirmation first; checked success showed one paid next package / scheduling pending. Repeated action opened the renewal receipt; Back retained the confirmed renewal.|
|Original/temp inventory → original details → return → Back|DMP-M01 remained at washing location, TMP-M01 separately at Home; collection completed while washing/return remained outstanding. Identity/custody survived Back.|
|Temporary inventory record|Opened TMP-M01 and its own ID-only QR, at Home/customer premises.|
|Recorded original-return + temporary-retrieval fixture|Separate10:10/10:15 records; opening original showed Home/customer premises; Back retained the return state.|
|Return notification → detail → View record → Back|Opened matching DMP-M01 appointment/return. Read count changed3→2 and remained2 on Back.|
|Unread filter → Mark all as read|Only unread messages shown; count became0, empty state appeared; the corrected live transition removes the redundant footer.|
|Compact33 / enlarged34 scroll|Complete temporary record/ownership and enlarged history/report action were reachable above the fixed footer. These are frozen authored layout studies.|
|Second original in partial fixture|Opened DMP-M02 with its own outstanding status/history and no empty or incorrect identification panel.|

The first playback screenshot helper saved a stale window state. Those27JPGs are retained under `automation/mobile-m3-31-36/playback-stale-captures/` and **excluded from evidence**. Live window observations above were actually performed; two fresh target-state images were written directly from fresh capture results and opened to verify their contents: [live empty transition](automation/mobile-m3-31-36/playback/01-live-empty-unread-no-footer.jpg), [M02 identification correction](automation/mobile-m3-31-36/playback/02-second-original-no-unsupported-qr.jpg). No stale image is presented as verification.

**Not performed:** Android/iOS runtime, OS keyboard, OS Back/swipe, actual device safe areas/Dynamic Type, screen-reader traversal/announcements, live QR scanning, OS settings/permissions, real Paystack or other provider integration. Accessible roles/labels are prototype planning metadata, not screen-reader certification. No real charge, custody change, notification transmission, deletion or entitlement was made.

## Issues corrected and finish verdict

Own render/playback pass corrected the empty inbox count, notification chronology, per-bin status/counts and retry affordances; kept source records and Back origins separate. The independent review then required the following specific corrections:

| Finding | Final score |
|---|---|
|R1 Prior26 November navigation|Resolved — restored original Contact support label/destination.|
|R2 Newly active / unused chronology|Resolved — external snapshot29January.|
|R3 M02 identification|Resolved — unsupported region hidden; fresh visible capture checked.|
|R4 Full-scroll31 evidence|Resolved — actual View my bins control included in the regenerated full view.|
|R5 Current scope documents|Resolved — latest approval/current scope; older checkpoints labelled historical.|
|R6 Live empty inbox action|Resolved — no redundant action after the live unread list becomes empty.|

Reviewer disposition: **ship** — ready for owner visual review. This is not owner acceptance, native-runtime certification or a claim that every interaction/state has been exhaustively tested.

The final file reopened cleanly with `dirty: false`; primary/overview PNGs were exported again from it. The audit confirms154 earlier native/asset/reference/v0.2 PNG files unchanged, no previous nodes removed, no previous variable defaults changed and all146 new defaults restored after inspection fixtures. Only seven earlier nodes have compatible interaction edits in the new copy. The original booking/receipt Back action arrays are preserved exactly outside the new notification/receipt origins; those prior journeys were not exhaustively replayed.

The fresh reviewer used the shipped role plus its fallback reference because role instructions were not preloaded. The documenter used the shipped role and merged observed patterns into DESIGN.md and its sidecar, preserving the normative tokens.

No remaining material issue was observed in the bounded reviewed views. **O1–O8 remain unresolved**, including renewal/scheduling, bin issuance/commercial policy, management remedies/refunds, configured capacities, washing/return timing and payment authority. The primary linked fixture is one medium bin; frozen variant studies demonstrate additional states, rather than a complete coded application. Review and approve this batch before any extension to frame37.
