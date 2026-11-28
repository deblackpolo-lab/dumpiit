# Current owner decision —18 November2026

19–24 v0.3 visual direction is accepted subject to the two requested export checks, now passed. Actual19 has no green rectangular customer outline or accidental oversized placeholder. Actual20 full-scroll exposes GH₵20 collection +15 special date +7 washing =42 and original-bin return Mon30Nov09:00–12:00 before payment. Existing overview annotations are legible and outside phone UI. Evidence: automation/mobile-m3-25-30/acceptance-checks.json. No redesign was necessary. This is visual-direction acceptance, not native-runtime, provider or complete Customer acceptance. The authorised next batch is25–30;31+ and later roles/stages remain held. Historical review below remains preserved.

# Customer 19–24 v0.3 — owner visual approval pending

18 November 2026. The owner reviewed v0.2 as improved and requested focused final corrections. This revision does not establish approval of this batch or complete Customer acceptance. Frame 25 onward, Driver, Admin, frontends and backend/provider integration remain held.

[Editable v0.3 document](DumpIt-mobile-M2-19-24-v0.3.figcraft) · [clean six-screen overview](exports/mobile-M2-19-24-v0.3/M2-19-24-six-screen-overview.png) · [complete Review](exports/mobile-M2-19-24-v0.3/focused/20-full-scroll-overview.png) · [accessible receipt](exports/mobile-M2-19-24-v0.3/focused/24-accessible-receipt-main.png).

|Screen / ID|Primary preview|Revision|
|---|---|---|
|19 / BK-09|[Photos & videos](exports/mobile-M2-19-24-v0.3/19-bk-09.png)|Primary layout preserved. Compact photo/video thumbnails, preview/removal, relevant progress, failure/retry and Skip checked.|
|20 / BK-10|[Review booking](exports/mobile-M2-19-24-v0.3/20-bk-10.png)|Aligned price labels/amounts, subtle divider and emphasised scrolling Total payable. The full configuration remains scrollable above the fixed total/action.|
|21 / BK-12|[Payment](exports/mobile-M2-19-24-v0.3/21-bk-12.png)|Amount/provider/status kept in a compact stack above bottom primary/secondary actions. Heading retained; no filler added. Pending, failed, cancelled and retry definitions preserved.|
|22 / BK-13|[Booking confirmed](exports/mobile-M2-19-24-v0.3/22-bk-13.png)|Primary layout, concise confirmation and green success check preserved; no assignment information.|
|23 / HI-01|[My bookings](exports/mobile-M2-19-24-v0.3/23-hi-01.png)|Date leads; location is secondary and separate; reference is findable; collection status has stronger type than washing/return. Entire entry is an interactive target, with a quiet chevron and separators. Empty account remains separate.|
|24 / HI-02|[Booking details](exports/mobile-M2-19-24-v0.3/24-hi-02.png)|Existing stages preserved; 24-point section gaps make the ordinary receipt action fully visible in the first viewport. Long, compact and enlarged variants retain scroll access and a 48-point final inset.|

## Supporting exports

101 PNGs are saved under exports/mobile-M2-19-24-v0.3/. They include the six main frames, numbered/compact/enlarged overviews, required states and sheets, upper/lower studies, three full Review diagrams, later washing/return states and three new receipt-focus captures.

- [Compact complete Review](exports/mobile-M2-19-24-v0.3/focused/20-full-scroll-compact.png) · [enlarged complete Review](exports/mobile-M2-19-24-v0.3/focused/20-full-scroll-large.png).
- [Compact receipt](exports/mobile-M2-19-24-v0.3/focused/24-accessible-receipt-compact.png) · [enlarged receipt](exports/mobile-M2-19-24-v0.3/focused/24-accessible-receipt-large.png).
- [Selected media](exports/mobile-M2-19-24-v0.3/states/19-bk-09-selected.png) · [upload failure](exports/mobile-M2-19-24-v0.3/states/19-bk-09-upload-failed.png) · [payment failure](exports/mobile-M2-19-24-v0.3/states/21-bk-12-failed.png).
- [Populated bookings](exports/mobile-M2-19-24-v0.3/23-hi-01.png) · [empty account](exports/mobile-M2-19-24-v0.3/states/23-hi-01-empty.png) · [later collection complete/washing pending](exports/mobile-M2-19-24-v0.3/focused/24-full-scroll-collection-complete-washing-pending.png).

The primary Review shows the first phone viewport; full-scroll diagrams deliberately use a taller review canvas. Neither claims that every booking detail fits the initial viewport. All information is reachable above the fixed action area. Sample values remain: Medium collection GH₵20, custom date GH₵15, washing GH₵7, total GH₵42, no temporary replacement and original return Mon 30 Nov, 09:00–12:00. No commercial rate or policy approval is implied.

## Skills and concrete decisions

- **ui-ux-pro-max** — [installed definition](<C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md>), no version declared; relevant references/pro-rules.md. Applied mobile target sizes, safe-area/fixed-scroll separation, predictable back paths, full-entry interaction and distinct feedback/recovery. Payment actions reserve 36 logical points below the action stack and 16 between actions; normal controls are 56/48 points, enlarged controls 64/56. These are design dimensions, not measured device insets.
- **design-taste-frontend** — [installed definition](<C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md>), no version declared. Applied only compatible preserve-mode typography, spacing, alignment and existing-brand discipline. Its native/multistep exclusion is respected: no website layout, new font, palette or decorative defaults were imported.
- **impeccable 4.0.4** — [installed definition](<C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md>), relevant layout, polish, craft-floor and Android guidance. Used semantic proximity, readable hierarchy, measured rhythm, whole-path inspection and narrow correction of actual render defects. Existing Poppins, black/charcoal, white actions and restrained green remain authoritative. The source layout detector reported no findings before/after; that regex result is not native document or accessibility certification.

## Observed issues and corrections

The pre-edit full-scroll v0.2 export already contained the return appointment and all three charges. The missing element was a clearly emphasised total within that scrolling breakdown. This revision adds one transparent aligned total row after a quiet divider, retaining the contained fixed summary and action. No per-charge cards were introduced.

The first v0.3 render exposed a default white fill on the new total row and a chevron whose SVG origin extended past the history content edge. The total frame is now transparent; the chevron is normalised to its own origin and kept inside the row. Corrected native PNGs confirm readable white totals and an intact chevron. The receipt previously ended 18 points below the standard viewport; the revised section rhythm puts its complete 56-point action 14 points above the viewport end. Enlarged variants reserve an 80-point receipt target and scroll normally.

Overview labels and external disclosures are aligned in two rows and clear FigCraft’s automatic frame names. A supporting lower-scroll capture was moved to the studies page, leaving exactly six phone captures on the overview page. No phone content or original asset was changed by this canvas cleanup.

## Checks actually performed

|Check|Observed result|
|---|---|
|Static native exports|Rendered primary/overview, compact/enlarged, full Review, receipt focus, media, payment and service-state variants. Inspected actual PNGs for type, grouping, contrast, clipping and fixed-area clearance. Final export set has 101 PNGs; all headers/dimensions and review links are audited.|
|Connected GH₵42 journey|B02–B13: Review → full charges/return/total → bottom Payment controls → Review booking retains choices → simulated Paystack → awaiting check → checked success → DEMO-0042 confirmation → Details with fully visible receipt → held receipt boundary → Details → Back to populated My bookings → tap the reference area of the full entry → same Details. Reference, date, Spintex / Baatsona location, one Medium, washing/original return and GH₵42 retained. [Full breakdown](automation/mobile-m2-19-24-v03/playback/B03-full-scroll-total-42.jpg) · [confirmation](automation/mobile-m2-19-24-v03/playback/B09-booking-confirmed-DEMO0042.jpg) · [history](automation/mobile-m2-19-24-v03/playback/B12-populated-history-DEMO0042.jpg) · [full-entry tap](automation/mobile-m2-19-24-v03/playback/B13-full-entry-tap-opens-same-details.jpg).|
|Receipt action|Whole action visible and clickable in the initial ordinary Details viewport; opened the existing held destination without designing frame 25. [Visible receipt](automation/mobile-m2-19-24-v03/playback/B10-details-receipt-in-initial-viewport.jpg) · [boundary](automation/mobile-m2-19-24-v03/playback/B11-receipt-action-held-boundary.jpg).|
|Compact/enlarged scrolling|Actual FigCraft presentation scrolled both editable Review studies to the bottom. Appointment, 20/15/7 charges and emphasised total remained above fixed total/Continue. [Compact](automation/mobile-m2-19-24-v03/playback/compact20-bottom-total-clear.jpg) · [enlarged](automation/mobile-m2-19-24-v03/playback/large20-bottom-total-clear.jpg). These are layout studies, not OS Dynamic Type.|
|Ordinary media path|Add sample photo → compact thumbnail/progress → Check uploads clears progress → individual preview → remove last photo → one Skip action. Skip then entered Review with the same draft. No real file was picked or uploaded.|
|Seeded media failure|Explicit temporary synthetic fixture with photo + video and upload error. Continue stayed on 19 with Retry/Remove/Skip recovery; Retry showed progress; removing Photo retained Video and progress; video poster preview opened; removing the last Video cleared progress and restored single Skip. [Fixture](automation/mobile-m2-19-24-v03/playback/media05-injected-failure-photo-video.jpg) · [blocked Continue](automation/mobile-m2-19-24-v03/playback/media06-failure-blocks-continue.jpg) · [retry](automation/mobile-m2-19-24-v03/playback/media07-retry-shows-progress.jpg) · [last removal](automation/mobile-m2-19-24-v03/playback/media10-last-video-removal-clears-progress.jpg). Temporary fixture defaults were restored before final save.|
|Payment state preservation|Pending/checked-success played in the connected run. Failed/cancelled/retry state definitions and action programs are preserved; static failed-payment render inspected. Failure and covered-collection end-to-end scenarios were previously played in v0.2; they were not replayed in this revision. No real Paystack call or charge.|
|Save and preservation|New editable v0.3 saved and reopened in the existing attached Windows FigCraft 0.18.1 connection on 7979. Final canvas-label adjustments saved cleanly afterward. Preservation hashes, node/source checks, reset defaults, PNG count and native inspection are recorded in [final audit](automation/mobile-m2-19-24-v03/final-audit.json). Checkpoint: checkpoints/2026-11-18-before-19-24-v03/.|

Final audit passed: all **48** pre-existing native documents/assets/references in the manifest are unchanged; all **101** PNG headers/dimensions and **36** current review links are valid. Earlier native pages are unchanged. The primary 19 and 22 PNGs are byte-identical to v0.2; their content, styles, bindings and programs are preserved. FigCraft cached different positions for invisible media children and instance override metadata during the recovery test; this has no primary artwork difference. Every prototype variable value was restored to its pre-test default. The final saved document is clean, with 22 pages, 14 image assets, 242 variables and 14,835 editable nodes. The register remains 60 unique main screens and 22 sheet families.

## Limits and remaining approval

Static rendering and installed FigCraft playback are the performed checks. No native Android/iOS product runtime, OS keyboard/picker/camera, platform text scaling, TalkBack/VoiceOver, actual video playback, real upload/deletion, provider transaction, entitlement consumption or backend tests are claimed. The seeded media error exercises prototype recovery; it is not an observed network failure. The payment/receipt external boundaries remain explicit review scaffolding.

O1–O8, media configuration and quote-hold timing remain unresolved/proposed. No observed material layout defect remains from the scoped inspection. Owner visual approval of **19–24 v0.3 is pending**. Frame 25 onward, Driver, Admin and implementation remain held. All prototypes approved → all frontends accepted with mock data → backend integration.

---

## Preserved v0.2 review — historical, superseded by v0.3 above

# Customer 19–24 v0.2 — owner visual approval pending

17 November 2026. The owner accepts the v0.1 visual language as the foundation and requests targeted refinement; this is not approval of 19–24. Frame 25 onward, Driver, Admin, frontend coding and backend/provider integration remain held. Earlier batches remain approved only within their recorded scope.

[Editable v0.2 document](DumpIt-mobile-M2-19-24-v0.2.figcraft) · [clean six-screen overview](exports/mobile-M2-19-24-v0.2/M2-19-24-six-screen-overview.png) · [full Review scroll](exports/mobile-M2-19-24-v0.2/focused/20-full-scroll-overview.png).

|Screen|Updated primary preview|Concrete correction|
|---|---|---|
|19 / BK-09|[Photos & videos](exports/mobile-M2-19-24-v0.2/19-bk-09.png)|Compact empty state and one inline Skip action; side-by-side Add controls; 96-point thumbnails; relevant-only progress and recovery. Selected media retains preview/remove/Continue/Skip.|
|20 / BK-10|[Review booking](exports/mobile-M2-19-24-v0.2/20-bk-10.png)|Six content groups; washing facts above the standard fixed payment area; one section-level bins/contents Change path; itemised 20 + 15 + 7 = 42. Same-original return appointment retained.|
|21 / BK-12|[Payment](exports/mobile-M2-19-24-v0.2/21-bk-12.png)|Amount, provider and inline actions; Ready to pay and repeated explanation removed. Pending/failure/cancellation/check/retry states preserved. Simulation labels outside phone content.|
|22 / BK-13|[Booking confirmed](exports/mobile-M2-19-24-v0.2/22-bk-13.png)|Success check, reference/date/location/services and both actions retained; normal payment copy has no simulated label.|
|23 / HI-01|[My bookings](exports/mobile-M2-19-24-v0.2/23-hi-01.png)|Confirmed DEMO-0042 fixture is populated; collection, washing and return statuses are explicit. Empty account remains a separate variant; connected success uses the accepted record snapshot.|
|24 / HI-02|[Booking details](exports/mobile-M2-19-24-v0.2/24-hi-02.png)|Reference and location lead; grouped collection/washing/return/payment; repeated pin/address removed while useful landmark/access remains. Receipt is secondary and Report an issue tertiary.|

## Measured spacing and components

The incumbent system remains Poppins with Canvas #070707, Surface #191919, Text #F6F6F6, Supporting #B9B9B9, quiet borders and restrained success green. No palette, logo or font replacement. Existing spacing tokens are reused: 4/8 within a group,12 between media choices, 16 in media/action stacks, 24 between Review sections, 32 between Details stages and 32 at the end of scroll content. Gutters remain 24 normal and 20 compact. Change targets remain 104×48.

The established B Review body measured 926 points before refinement and 792 afterwards. Its standard viewport is 514 points; compact 337 and enlarged 502. The washing selection and No temporary bin fit the standard first viewport; long content remains scrollable. Full Review audits show the entire return appointment and 20/15/7 rows with GH₵42. They are deliberately taller review diagrams, not claims that all content fits an initial phone viewport. The scroll area ends above the fixed contained total/action, with a reserved gap and bottom padding.

Normal media cards changed from 264 to 136 points high; enlarged cards from 304 to 176. The empty state has a single inline Skip action rather than separated Continue/Skip footer actions. The saved media PNG and native media subtree contain no bright green outline. The green boundary reported by the owner is absent from exported artwork; it is consistent with an editor selection indicator, rather than an authored media border.

## Supporting previews

- [Compact full Review](exports/mobile-M2-19-24-v0.2/focused/20-full-scroll-compact.png) and [enlarged full Review](exports/mobile-M2-19-24-v0.2/focused/20-full-scroll-large.png).
- [Selected media](exports/mobile-M2-19-24-v0.2/states/19-bk-09-selected.png), [media failure](exports/mobile-M2-19-24-v0.2/states/19-bk-09-upload-failed.png) and [payment failure](exports/mobile-M2-19-24-v0.2/states/21-bk-12-failed.png).
- [Collection completed/washing pending](exports/mobile-M2-19-24-v0.2/focused/24-full-scroll-collection-complete-washing-pending.png) and [unsuccessful original return](exports/mobile-M2-19-24-v0.2/focused/24-full-scroll-unsuccessful-original-return.png).
- [Covered Review](exports/mobile-M2-19-24-v0.2/states/20-bk-10-covered.png), [empty account](exports/mobile-M2-19-24-v0.2/states/23-hi-01-empty.png), [partial-bin return](exports/mobile-M2-19-24-v0.2/states/24-hi-02-partial-bin-return.png) and [payment external annotation](exports/mobile-M2-19-24-v0.2/focused/21-payment-external-annotation.png).

## Skills applied

- **ui-ux-pro-max** — [installed definition](<C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md>); no version declared. Applied native/mobile pro-rules to proximity, clear actions/feedback, 48-point targets, scroll/fixed-area coexistence and compact/enlarged studies.
- **design-taste-frontend** — [installed definition](<C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md>); no version declared. Its native/multistep exclusion is respected. Only applicable preserve-mode brand, typography, spacing and alignment guidance was used; no website defaults or new visual identity.
- **impeccable 4.0.4** — [installed definition](<C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md>); polish, operate, craft-floor and Android references. Used for whole-path hierarchy, measured grouping, concise copy, bounded rendered inspection/correction and source review. The prior v0.1 reviewer verdict is historical and does not approve this revision.

## Observed issues corrected

The first rendered pass showed tight washing-to-return separation in one Details fixture and clipped text in a duplicated unsuccessful-return scene. Details uses the existing 32-point group token; the affected return text layers were rebuilt and re-rendered. Enlarged text-button labels were corrected to centered 20/28 type. A redundant history service line was removed because explicit washing/return statuses already provide it. The overview caption now distinguishes just-confirmed 22–24 from later service-state variants.

Actual edit-path playback found that the new bins→contents path cleared its edit flag before reaching contents, then continued to date selection. The flag is now retained through bins and cleared by the contents-to-Review return. Mock rates and dependent-choice calculations remain inherited. Singular washing quantity copy is now “1 bin” rather than “1 bin(s)”.

## Verification and limits

Native file checkpoint: design/checkpoints/2026-11-17-before-19-24-v02/. Existing attached Windows FigCraft 0.18.1 / port 7979 installation reused. No reinstall, relaunch, Codex-settings replacement or later-role work. Native drawing, component regrouping, rendering and PNG exports were performed through FigCraft MCP.

Static inspection covered all six primary frames, Review full-scroll/compact/enlarged upper/lower studies, selected media, payment errors and distinct service-state variants. Completed playback, final save/reopen and preservation results are recorded below. Phone-edge clipping in a scroll viewport is distinct from content hidden beneath a fixed action; lower-scroll audits and playback are used to verify reachability.

No native Android/iOS runtime, OS keyboard, OS picker/camera, platform Dynamic Type, TalkBack/VoiceOver, real video/storage/deletion, Paystack/provider transaction or backend tests are claimed. All records/prices/dates are synthetic. Included collection is not charged again. Temporary replacement fees still include new rubbish at retrieval. O1–O8, upload limits/formats/duration and quote-hold timing remain unresolved/proposed. Original-bin return remains owed after failed access or initial collection completion; no new fee, guarantee, refund or entitlement policy was introduced.

The batch remains pending owner visual approval. All prototypes approved → all frontends accepted with mock data → backend integration.

## Completed checks — 17 November 2026

|Check|Observed result and evidence|
|---|---|
|Static FigCraft artwork|Six primary frames, clean overview, full Review, compact/enlarged upper/lower studies, media/payment states and later collection/washing/return variants exported and visually inspected. Fixed Review summary starts 14 logical points below its scroll viewport in all three layouts; the content has 32 points of end padding. No authored green outline in the media subtree or clean PNG.|
|Change bins and contents|Actual playback exposed the premature edit-flag reset. After correction, two Medium bins returned through contents to Review at GH₵62; restoring one Medium returned to GH₵42 with the washing selection and return appointment retained. [Updated amount](automation/mobile-m2-19-24-v02/playback/B-06-review-updated-62.jpg) · [restored 42](automation/mobile-m2-19-24-v02/playback/B-07-review-restored-42.jpg). Earlier B01–B04 captures predate this functional correction; the passing continuation is B05–B17.|
|Successful simulated payment|Review GH₵42 → externally labelled Paystack simulation → success return still awaiting verification → Check payment → payment confirmed → DEMO-0042 confirmation → same details/reference/location/date/services/42 → Back to populated My bookings → reopen same details. [Checked payment](automation/mobile-m2-19-24-v02/playback/B-12-payment-checked-confirmed-42.jpg) · [confirmation](automation/mobile-m2-19-24-v02/playback/B-13-confirmation-DEMO-0042.jpg) · [populated history](automation/mobile-m2-19-24-v02/playback/B-16-populated-history-DEMO-0042.jpg).|
|Failed payment|D01–D03 showed failed payment with Retry/Review recovery and retained the unconfirmed GH₵20 draft. No booking confirmation was reached; native action inspection confirms that the failed-payment branch cannot create the confirmed snapshot. [Failure](automation/mobile-m2-19-24-v02/playback/D-02-failed-no-confirmation.jpg) · [retained draft](automation/mobile-m2-19-24-v02/playback/D-03-draft-retained-after-failure.jpg).|
|Included collection|E01–E02 showed Covered → Confirm collection → confirmed, without entering the Paystack handoff. [Covered confirmation](automation/mobile-m2-19-24-v02/playback/E-02-confirmed-without-payment-handoff.jpg). No live entitlement was consumed.|
|Actual scroll in FigCraft|Presented compact and enlarged-text Review studies were scrolled from top to bottom. The original-bin appointment and GH₵20/15/7 rows were reachable above the fixed GH₵42 and Continue area. [Compact bottom](automation/mobile-m2-19-24-v02/playback/compact-20-bottom-all-charges-clear.jpg) · [enlarged bottom](automation/mobile-m2-19-24-v02/playback/large-20-bottom-all-charges-clear.jpg). These are editable layout studies, not OS text-scaling tests.|
|Media interaction|Add sample photo showed a thumbnail and relevant progress; individual Preview opened; removing the last attachment returned to the compact empty state and single Skip action, with no stale progress. [Selected/progress](automation/mobile-m2-19-24-v02/playback/media-01-thumbnail-progress.jpg) · [individual preview](automation/mobile-m2-19-24-v02/playback/media-02-individual-preview.jpg) · [removed](automation/mobile-m2-19-24-v02/playback/media-03-last-removal-single-skip.jpg). No actual upload or device picker was run.|
|Native save and reopen|Saved v0.2, reopened it through the attached installed FigCraft copy and inspected the reopened document: clean, 22 pages, 14 image assets, 242 prototype variables and 14,419 editable nodes. Final operation sequence completed 103 tool calls with no tool errors, including 98 PNG exports.|
|Preservation and coverage|All 47 pre-existing native documents, source assets and references in the pre-edit SHA-256 manifest remain unchanged. All 98 final PNGs have valid non-empty headers/dimensions. The register remains 60 unique main screens: 7 Shared + 38 Customer + 15 Driver, plus 22 sheet/dialog families. Illustrative numeric configuration is unchanged. [Final audit](automation/mobile-m2-19-24-v02/final-audit.json).|

The direct My bookings review frame intentionally displays the labelled DEMO-0042 fixture. The saved default does **not** set HasConfirmedBooking; actual navigation derives history from a confirmed snapshot. A new-account verification path therefore does not acquire a fictional booking. The playback success scenario creates only its in-memory synthetic record. Scenario controls and prototype-only payment disclosures remain outside the customer phone interface.

The bounded Impeccable source detector returned no findings for the refinement authoring source ([detector result](automation/mobile-m2-19-24-v02/detector.json)); that regex scan does not validate the native document or certify accessibility. No fresh independent agent approval is claimed. Static rendering and installed FigCraft playback are the checks performed here; native runtime, OS keyboard, screen reader, real services and policies remain subject to the limits above.

**Remaining:** owner visual approval of 19–24 v0.2, unresolved O1–O8/proposed media and quote configuration, and later native/accessibility acceptance. No observed material layout issue remains from this inspection. Frame 25 onward, Driver, Admin and implementation remain held.

---

## Preserved v0.1 review — historical, superseded by v0.2 above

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
