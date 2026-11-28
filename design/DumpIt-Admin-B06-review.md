# Dumpiit — Admin B06 A28–A33 review

**OWNER APPROVED — visual direction · v0.1 · 23 November 2026.**

Owner source 946dd94a-90c7-4a5e-861a-bb66aa7f37ca approves B06 and authorises B07 only. Earlier pending/held statements below are historical.

Owner attachment2a058bcc-a507-4333-8a77-ee9583cac2d7 approved B05 visual direction and authorised exactly B06. Customer01–45, Driver46–60 and B01–B05 acceptance remain preserved. A34 onward, public companion construction, frontend coding and backend/provider integrations remain held.

Native file: [DumpIt-Admin-B06-A28-33-v0.1.figcraft](DumpIt-Admin-B06-A28-33-v0.1.figcraft). [Numbered six-screen overview](exports/admin-B06-v0.1/B06-A28-33-overview.png). Main screens are editable FigCraft layers, component instances, native variables and prototype interactions. Overview thumbnails reference actual main exports.

|Screen|Registered name|Main preview|
|---|---|---|
|A28 / AW-11.01|Company bin register|[A28](exports/admin-B06-v0.1/A28.png)|
|A29 / AW-11.02|Bin identity and custody timeline|[A29](exports/admin-B06-v0.1/A29.png)|
|A30 / AW-12.01|Washing queue|[A30](exports/admin-B06-v0.1/A30.png)|
|A31 / AW-12.02|Per-bin wash details|[A31](exports/admin-B06-v0.1/A31.png)|
|A32 / AW-12.03|Return and retrieval planner|[A32](exports/admin-B06-v0.1/A32.png)|
|A33 / AW-12.04|Return task details|[A33](exports/admin-B06-v0.1/A33.png)|

## Design and components

Inherited approved black/charcoal Admin shell, white/grey text, Segoe UI28/40 headings,20/28 sections,14/20 body,12/18 supporting text,40px controls,72px table rows,8px button and12px panel corners,32px gutters. No green theme, gradients, decorative artwork or marketing subtitles. Temporary monochrome text identifier remains permitted; final Admin-logo treatment unresolved.

Reused primary/secondary/quiet/disabled/focus/loading buttons, fields, table header/cell, navigation, top bar and icons.31 inherited masters compare unchanged; one additive B06 sidebar variant selects Bins & washing. No global token or DESIGN.md/sidecar rewrite. At1024 use inherited navigation rail, stacked details and contained table overflow with explicit column-navigation controls. Content scrolls vertically with48px bottom clearance; no fixed action footer obscures the final outcomes.

Six primaries,12 separate1366/1024 layout studies,13 essential dialog families and a synthetic scenario launcher. Dialogs cover physical handover, actual wash stage, label/QR identity, incident/correction, replacement eligibility, appointment, route, denied access, dirty draft, contextual filters, review scenarios, exception recovery and read-only source collection. These are additional states, not extra registered primary screens.

Installed skills actually read and applied:

|Exact name|Installed definition|Version|Concrete use|
|---|---|---|---|
|design-taste-frontend|C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md|Not declared|Reference/brief fidelity and restrained alignment; its own dashboard/table exclusion prevents importing website defaults.|
|ui-ux-pro-max|C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md|Not declared|Quick-reference guidance for visible form labels, recovery feedback, retained context, contained table overflow and clear action controls.|
|impeccable|C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md|4.10.0|New-work ordinary-extension path, Operate typography/density, craft-floor render inspection, fresh reviewer and scoped system documenter.|

## Fixtures and business consistency

All records synthetic, baseline15 February2027, Spintex / Baatsona. DMP-M01 remains Ama's normally assigned company-owned original at office wash depot, washed and ready. TMP-M01 is independently with Ama. RET-FEB-02,22 Baatsona Road, Yaw/DRV-007/SPF-01 and the existing09:00–12:00 appointment remain consistent. Original means normally assigned, never customer-owned. Ama's source pickup reference is explicitly not loaded rather than invented.

Kofi DMP-M02 starts Washing in progress after accepted COL-M5-01; optional temporary replacement declined. Washing/return remains owed without another paid booking. Additional DMP-M04 is an explicitly synthetic multiple-original study taken by Yaw but not received at depot. TMP-M02 reserved/not issued, TMP-M03 available, damaged/quarantined and missing/unconfirmed fixtures demonstrate distinct stock/custody states. Reserved/retrieved-awaiting-intake bins do not become available automatically.

QR encodes the displayed physical bin ID; scanning identifies only. Native physical confirmations validate expected ID,quantity1, actual custody/readiness and permission. Assignment, scans, pending updates and completed washing cannot record customer handback. Original return, temporary retrieval and included rubbish are independently accepted. Same original comes back; partial outcomes preserve each remaining obligation. No second rubbish charge, new collection, entitlement debit, refund, salary deduction, deposit, damage penalty or new pricing rule is created.

Collection media unavailable after accepted pickup is a prototype state, not an actual deletion claim. Structured custody/wash records remain independent of those media. Read/write/washing/plan/dispatch/audited-correction capability fixtures do not settle the final staff-access policy.

## Actual checks

**Static:** Actual exports inspected at1440,1366 and1024, including long business name, reserved/missing bins, QR, intake-required, no-replacement wash, owed return, wrong ID, pending/failure, inaccessible customer, independent partials and complete exchange. Narrow tables intentionally show a clipped horizontal viewport with controls to reach remaining columns; below-fold detail is scrollable. The overview is an index; individual PNGs carry readable detail.

**FigCraft playback:** In the visible installed presenter, opened inventory→DMP-M01→linked wash→planner→RET-FEB-02. Scan alone did not accept. Explicitly accepted depot release, same-original customer return, temporary retrieval and included rubbish separately; saw Partial until every applicable outcome was accepted, then Complete. Scrolled all8 inventory rows and all3 task outcomes with bottom clearance. Kofi's performed washing work advanced Washing→Washed→Ready for return while customer handback remained owed, appointment not agreed and replacement declined. [Playback log](automation/admin-b06/playback.md).

**Compiled native interaction graph:**32/32 checks passed from inspected native action AST, covering IDs/quantity, custody/intake prerequisites, independent/duplicate/partial outcomes, pending/failure/retry/conflict, authority lost while pending, scoped permissions, no-temp and multiple-original branches, reservation eligibility, contextual filters/search, dirty draft and loading/empty/denied/recovery. Inherited payment, salary and entitlement variables unchanged. This is deterministic graph evidence, separate from manual playback. [Check results](automation/admin-b06/check-results.json).

**Not performed:** Browser-product/native-product runtime, OS-keyboard, screen-reader, real camera/QR hardware, network/provider/backend and real deletion tests. Prototype fixture controls do not certify free-form production inputs or actual staff authorisation. Not every graph branch was manually played.

## Corrections and persistence

Before final capture, corrected custody prerequisites (including original depot release), duplicate outcomes and pending-authority handling; kept Kofi's no-replacement context through navigation; made queue/search filters contextual; linked a read-only collection source without media; corrected QR quiet-zone spacing; exposed bin IDs in planner rows; selected an additive B06 navigation variant; and gave full-content partial/completion exports opaque backgrounds. These are corrections to B06, not changes to prior approved source files.

Visible work was preserved in [recovery checkpoint](DumpIt-Admin-B06-A28-33-recovery-checkpoint.figcraft) before reconnecting the same installed FigCraft0.18.1 on port7979. No reinstall or Codex setting change. FigCraft briefly stalled during large presenter transitions, then displayed accepted results. An earlier recovery open skipped an oversized archival version; final saved native reload was clean with26pages/1049variables and no warning. Reopened A28 is compared against the delivered A28 PNG. Preservation hashes and delivery manifest record the final result.

Fresh finish review recorded two material fixes. A30 at 1366px clipped its return-status text because its 1100px table exceeded the 1062px content viewport. Rebalanced only that layout to columns 199/308/275/280, with 1062px table/header/rows and preserved 72px row height. Also made bin size explicit in the queue itself: DMP-M01 · Medium, DMP-M02 · Medium and DMP-M04 · Medium at 1440, 1366 and 1024px. Recaptured those three A30 previews with All washing stages selected and refreshed the overview from the actual updated A30 export. No actions or business rules changed. The reviewer scored **both fixes resolved**, disposition **ship**, at that fix-list scope. [Initial review](../.impeccable/review/admin-b06/finish-review.md), [fix verdict](../.impeccable/review/admin-b06/finish-verdict.md), [system preservation](../.impeccable/review/admin-b06/system-preservation.md). This does not confer owner visual approval.

Final clean reload after the correction confirmed26pages,1049variables and the corrected1062px table persisted. All2449 baseline earlier files remain byte-identical. Delivered A28 and its reopened export have identical PNG image data.29 public PNGs contain the six mains, overview and22 essential state/narrow captures;13 internal PNGs contain12size studies and reopen proof. All42 new PNGs have origin metadata; scan reports0missing. [Delivery manifest](automation/admin-b06/delivery-manifest.json), [preservation result](automation/admin-b06/preservation-after.json), [reload evidence](automation/admin-b06/reopen-evidence.json).

## Remaining policy gaps and review gate

O1 billing/entitlements, O2 ordinary-bin issuance/deposit/delivery/damage/recovery, O3 moved/missed/cancelled visits/refunds, O4 material/capacity/window eligibility, O5 one-off return timing/access and combined-service entitlement attribution, O6 payment methods/authorisations/pending/refunds, O7 opening balances/cost allocation, O8 offline authority/media/cache/sync conflict remain unresolved. Staff capability scope, employment/legal identity/retention and final Admin-logo treatment remain unresolved. No prototype fixture resolves them.

Return B06 for owner visual approval. All prototypes approved → all frontends accepted with mock data → backend integration. Stop before A34.
