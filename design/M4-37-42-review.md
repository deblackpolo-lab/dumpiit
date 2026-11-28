# Customer acceptance remediation — frame40 eligibility, 19 November 2026

The approved37–42 v0.2 source remains preserved. In the integrated [v0.3](DumpIt-mobile-M4-43-45-v0.3.figcraft), concern33754 and related-record33786 now filter by record type, synthetic ownership/context and availability; context changes clear stale links, and submission revalidates. Fresh accounts and Shop cannot select unrelated household February bins. Category matches concern; a general service question can have no record. Empty/loading/failure/unavailable/retry states are included. [Eligibility overview](exports/customer-acceptance-v0.2/Record-eligibility-overview.png) · [acceptance audit v0.2](../docs/DumpIt-Customer-Prototype-Acceptance-v0.2.md).

Actual playback checked owned original selection through receipt/detail, fresh empty results, changed Shop context and stale-record rejection, visible validation and failure/retry. Read-only actions also cover booking/payment/plan identity. Real membership, cross-site/dual-role permission policy and backend enforcement remain unresolved; no authentication or permission integration was created. This closes the fixture-isolation prototype blocker, not real security testing. Customer is ready for owner acceptance; later stages remain held.

---

## Historical review — preserved checkpoint

> Owner progression update ·18 November2026:37–42 v0.2 visual direction is accepted for progression to exactly43–45. Fresh carry-forward playback confirmed the final issue is selectable above Report and all Account actions clear navigation. No37–42 layout redesign was required. This does not accept the complete Customer experience. The historical review below describes the v0.2 delivery.

# Customer37–42 v0.2 — focused refinement for owner approval

The owner reviewed v0.1 as acceptable in visual direction and requested layout/content corrections. **Final owner visual approval remains pending.** Only37–42 and affected variants/interactions changed.43 onward, Driver, Admin and implementation remain held. Delivery remains all prototypes approved → all frontends accepted with mock data → backend integration.

[Editable v0.2](DumpIt-mobile-M4-37-42-v0.2.figcraft) · [six-screen overview](exports/mobile-M4-37-42-v0.2/M4-37-42-six-screen-overview.png) · [50-PNG manifest](automation/mobile-m4-37-42-v02/export-manifest.json) · [audit](automation/mobile-m4-37-42-v02/final-audit.json). [Previous review checkpoint](checkpoints/2026-11-18-before-37-42-v02/design__M4-37-42-review.md).

|Screen / ID|Updated primary|
|---|---|
|37 / AC-01 — Account|[Preview](exports/mobile-M4-37-42-v0.2/37-primary.png)|
|38 / AC-03 — Preferences|[Preview](exports/mobile-M4-37-42-v0.2/38-primary.png)|
|39 / AC-04 — Help & support|[Preview](exports/mobile-M4-37-42-v0.2/39-primary.png)|
|40 / AC-05 — Report an issue|[Preview](exports/mobile-M4-37-42-v0.2/40-primary.png)|
|41 / AC-06 — My issues|[Preview](exports/mobile-M4-37-42-v0.2/41-primary.png)|
|42 / AC-06 — Issue details|[Preview](exports/mobile-M4-37-42-v0.2/42-primary.png)|

[Full Account](exports/mobile-M4-37-42-v0.2/full/37-main.png) · [full Issue Details](exports/mobile-M4-37-42-v0.2/full/42-main.png) · [complete defined Next action](exports/mobile-M4-37-42-v0.2/full/42-state.png) · [ten-item list](exports/mobile-M4-37-42-v0.2/long/41-list-main.png) · [full ten-item list](exports/mobile-M4-37-42-v0.2/full/41-long-list-main.png) · [full additional updates](exports/mobile-M4-37-42-v0.2/full/42-long-updates-main.png).

Compact/enlarged previews cover all six screens. Error/empty/denied/next-action, full-scroll and long-description studies are additional obligations, not new main IDs. Counts remain60 mains/22 sheet families.

## Corrections

**37 Account.** The fixed-height clipped vertical viewport ends24 points above navigation. Its content column grows independently, with112 normal/compact or128 enlarged end padding. A black footer band separates content from fixed controls. The initial view no longer leaves a clipped Help label beside navigation. Services and Support groupings, row style, type and touch sizes are preserved. Help, Privacy, deletion and Sign out are accessible. Household/business and authorised-access variants remain;43–45 destinations remain marked boundaries.

**42 Issue Details.** Removed the extra received-event timestamp line, retaining submitted date and current-update time. The entire Next action group and separator appear only when meaningful action/instructions exist. The default received report has no empty heading. Awaiting-information retains its complete instruction and Respond to request control, accessible together after scrolling. A separate longer-history fixture adds customer-visible updates while keeping original return outstanding. No recovery appointment, refund or promised resolution was created.

**41 My Issues.** The divided list and statuses remain. Current-filter text plus a quiet **Filter** utility replaces the oversized All issues selector. Five meaningful options remain: All, Open, Awaiting information, Recovery scheduled and Resolved. Ten-item normal/compact/enlarged fixtures add synthetic historical receipt questions. The final row opens its matching record and Back returns to the longer list. Empty/error examples retain Report an issue; failure also has working Try again. Normal/compact row heights are171/197, with larger enlarged rows and distinct references/statuses.

**39 Help.** Layout/actions preserved. All eight interactions set matching topic title/body and open the shared content sheet. Original-bin return and Payments/subscriptions were clicked in playback. The real support channel remains unconfigured, with its honest boundary; no contact details or hours invented.

**38/40 preserved.** Device permission and app notification choices remain separate. Concern/category/related-record values and description survive navigation. Submission acknowledges receipt while DMP-M01's original return remains outstanding. The12February collection/15February appointment context is retained. [IME geometry](exports/mobile-M4-37-42-v0.2/compact/40-ime-study.png) and long-description studies propose native scroll/action behavior; they are not actual keyboard tests.

## Reusable layout rule

- Content begins at152 normal/compact or164 enlarged, below the existing status/navigation/heading shell.
- The viewport is fixed-height, clipped and vertically scrollable; its content column hugs height. More content extends scroll range, not viewport/footer position.
- Scroll bottom = fixed navigation/action top minus24. Fixed controls remain siblings outside scrolling content, with a matching canvas band.
- Retain76-high navigation and36 bottom reserve; primary actions56 normal/compact or64 enlarged, with36 bottom reserve. Without a footer, content ends36 above frame bottom.
- End padding is112 normal/compact,128 enlarged. Do not shrink text or controls to fit a screenshot.
- React Native implementation must derive boundaries from actual safe-area/IME insets; these design coordinates do not certify native behavior.

Recorded in DESIGN.md/sidecar for future designs. V0.1 supplementary studies remain labelled historical; current long/full-content evidence has a separate native page. Full-scroll exports are expanded inspection views, not initial phone viewports.

## Actual verification

Saved/reopened cleanly through the existing attached FigCraft0.18.1 connection on native Windows, port7979. All150 checked earlier native/assets/references/v0.1 PNG files are unchanged. Earlier variable defaults and pre-M4 geometry match. No tool installation/configuration changed.

**Static/export inspection:** reviewed actual37/41/42 primaries, compact Account, enlarged Issue Details, full Account/defined Next action/longer list, IME/long-description and Preferences allowed/denied views. Some preview displays appeared incomplete; all50 files were regenerated sequentially, then checked for PNG validity, dimensions, hashes and rendered header/title pixels. Fresh single-image inspection confirmed the questioned file. Not every image received individual visual review. [Render checks](automation/mobile-m4-37-42-v02/render-anchor-check.json).

**Visible FigCraft playback:**18 fresh captures in [playback](automation/mobile-m4-37-42-v02/playback/).

|Check|Observed result|
|---|---|
|Account scroll|All lower actions above navigation; Privacy opened held boundary; Sign out opened confirmation.|
|Compact/enlarged Account|Complete lower entries clear of navigation.|
|Two Help topics|Matching original-return/payment content opened.|
|Ten-item list|Final ISS-002 details fully above Report; correct detail opened; Back returned to longer list.|
|Defined Next action|Complete instruction and response control accessible together.|
|Additional updates|Final update readable; original return still owed; no empty Next heading.|
|Form → Back → reopen|Changed Booking/COL-FEB-02 selection and description retained.|
|Submit → View issue|Received/Open; original return outstanding, no automatic remedy.|
|Filter|Five choices opened; Awaiting information produced matching filtered issue.|
|Failed retrieval → Try again|Recovered to populated list.|

All eight Help destinations were native-inspected; two clicked. Preferences bindings/allowed-denied exports and validation/recovery were inspected; every v0.1 interaction path was not repeated. Previous contact-edit/permission/case-context playback remains historical evidence.

**Not run:** Android/iOS runtime, actual OS keyboard/IME, system Back/swipe, native safe areas/text scaling, screen-reader traversal, real device permission, providers or backend. Frozen layouts and planned labels are design evidence only. No real support, identity, payment, custody or media operation occurred.

## Installed skills

|Actual definition|Version|Applied guidance|
|---|---|---|
|ui-ux-pro-max — C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md|No declared version|Native pro-rules: footer clearance, touch targets, visible selection, app/device permission distinction and recovery.|
|design-taste-frontend — C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md|No declared version|Applicable preservation, typography, alignment and grouping; approved Poppins/dark identity retained.|
|impeccable — C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md|4.0.4|Polish/craft-floor: fix access and empty sections first, then local spacing and actual-render verification.|

Detector ran once on changed authoring sources. No new independent finish verdict is claimed for this focused polish pass; the previous v0.1 verdict does not approve v0.2.

## Remaining issues

No remaining material layout defect was observed in checked paths. Final owner visual approval is required. The real support channel, support-evidence retention and O1–O8 remain unresolved. All dates/receipts/extra cases are synthetic.43 onward, Driver, Admin and implementation remain held.
