# M2 review — Customer 13–18 / BK-07, arrangement revision v0.3

Updated 17 November 2026 UTC. **Pending owner visual approval.** This is the requested layout revision; it does not authorise frame 19 onward, Driver, Admin or implementation. All prototypes approved → all frontends accepted with mock data → backend integration.

[Editable native document](DumpIt-mobile-M2-13-18-v0.3.figcraft) · [Six-screen overview](exports/mobile-M2-13-18-v0.3/M2-13-18-six-screen-overview.png) · [Preserved v0.2 review](checkpoints/2026-11-17-before-13-18-v03/M2-13-18-review.md).

## What changed

| Area | Concrete revision |
|---|---|
|13 / bin cards|Image left; name, simple GH₵12 / bin (20/32), and stepper in one aligned column. Stepper below price, 18-point gap normally/22 enlarged. 148-high normal and 172-high enlarged cards provide balanced image and content space.|
|Copy|Removed Collection prefixes and “Company-owned bins · collection only.” without replacement. No ownership, pricing or service policy changed.|
|17 / washing and BK-07|Same image/name/price/stepper structure and spacing, retaining existing washing/replacement rates, optional choices, stock feedback and retrieval-rubbish inclusion.|
|Context|Home/Shop, Spintex / Baatsona and Pay as you go remain, at quieter 12/16 normal or 14/20 enlarged type. Purpose headings lead.|
|Summary/action area|Contained 60-high charcoal bar, quiet outline, smaller Subtotal label and prominent right-aligned amount. 12-point gap before fixed Continue. Included-plan Covered/Extras display remains supported; original pricing unchanged.|
|15 / vehicles|More space around the left image, aligned title and included/upgrade price, consistent radio on the right. Enlarged names wrap in taller rows. Ordinary binned collection still skips 15; loose loads retain the separate vehicle branch.|
|Product colour|Small forest green, Medium ochre yellow, Large clay red. Open-bed truck subdued teal; Box truck slate blue. Only product materials gain colour; dark UI, white type and restrained success accent remain.|
|14/16/18|Compatible heading/context, section spacing and summary/action refinements. 16 keeps chronological date cards and hides its redundant selected-date echo. 18 retains the same original-bin IDs, return selection and no-further-paid-collection information.|

The five new [transparent artwork derivatives](assets/booking-catalogue-color-v1/PROMPTS.md) were edited with the built-in image_gen tool from the preserved originals. Nominal pigments: #3C8663/#C0A24B/#A65B53/#507C7B/#62748B; shading changes individual pixels. Labels, rates, quantities and selection controls remain editable native elements. These are raster illustrations inside reusable native components, not vector artwork. Original monochrome files and native masters remain preserved.

## Six main screens

|Number / inventory ID|Purpose|Live root|Preview|
|---|---|---:|---|
|13 / BK-02|Choose bins|4882|[PNG](exports/mobile-M2-13-18-v0.3/13-bk-02.png)|
|14 / BK-03|Waste contents|4945|[PNG](exports/mobile-M2-13-18-v0.3/14-bk-03.png)|
|15 / BK-04|Collection vehicle|4992|[PNG](exports/mobile-M2-13-18-v0.3/15-bk-04.png)|
|16 / BK-05|Collection date|5033|[PNG](exports/mobile-M2-13-18-v0.3/16-bk-05.png)|
|17 / BK-06|Bin washing|5078|[PNG](exports/mobile-M2-13-18-v0.3/17-bk-06.png)|
|18 / BK-08|Return appointment|5144|[PNG](exports/mobile-M2-13-18-v0.3/18-bk-08.png)|

Overview copies 7816/7879/7926/7967/8012/8081 show progressive binned selections through 13 → 14 → 16 → 17 → 18 at 20 → 20 → 35 → 42 → 42. 15 is explicitly labelled as the separate six-item loose-load branch at 60. Paid choices in these frozen stage captures are simulated selections, never entry defaults. Main bindings remain interactive. 12 still enters 13 and the existing outside-phone 19 boundary remains the stopping point; no 19 product screen was designed.

## Spacing comparisons and layout coverage

|Focus|Before|After|
|---|---|---|
|13 Medium card|[v0.2 crop](exports/mobile-M2-13-18-v0.3/comparisons/before-13-medium-card.png)|[v0.3 crop](exports/mobile-M2-13-18-v0.3/comparisons/after-13-medium-card.png)|
|15 Open-bed truck|[v0.2 crop](exports/mobile-M2-13-18-v0.3/comparisons/before-15-open-bed-card.png)|[v0.3 crop](exports/mobile-M2-13-18-v0.3/comparisons/after-15-open-bed-card.png)|
|17 washing card|[v0.2 crop](exports/mobile-M2-13-18-v0.3/comparisons/before-17-medium-card.png)|[v0.3 crop](exports/mobile-M2-13-18-v0.3/comparisons/after-17-medium-card.png)|
|Subtotal|[v0.2 loose line](exports/mobile-M2-13-18-v0.3/comparisons/before-subtotal.png)|[v0.3 bar](exports/mobile-M2-13-18-v0.3/comparisons/after-subtotal.png)|
|Context|[v0.2 crop](exports/mobile-M2-13-18-v0.3/comparisons/before-context.png)|[v0.3 quiet metadata](exports/mobile-M2-13-18-v0.3/comparisons/after-context.png)|

[Compact overview](exports/mobile-M2-13-18-v0.3/M2-compact-overview.png) · [Enlarged-text overview](exports/mobile-M2-13-18-v0.3/M2-large-overview.png) · [Normal 13 lower scroll](exports/mobile-M2-13-18-v0.3/comparisons/13-normal-lower-scroll.png) · [Enlarged 13 lower scroll](exports/mobile-M2-13-18-v0.3/large-text/13-bk-02-large-lower-scroll-study.png).

Coverage remains 6 main, 33 states, 9 compact, 9 enlarged, 7 BK-07 scenes and 6 overview copies, plus one additional normal 13 lower-position study. Long lists intentionally extend through a clipped scroll viewport; upper screenshots do not show every option at once. Existing lower-position studies expose lower bin/content/washing controls. Layout overviews contain independent fixtures, not another consecutive price walkthrough. Programme ledgers remain60 main screens and 22 sheet families.

BK-07 separately retains [optional](exports/mobile-M2-13-18-v0.3/sheets/bk-07-optional.png), [selected](exports/mobile-M2-13-18-v0.3/sheets/bk-07-selected.png), [declined](exports/mobile-M2-13-18-v0.3/sheets/bk-07-declined.png), [unavailable](exports/mobile-M2-13-18-v0.3/sheets/bk-07-unavailable.png), [partial stock](exports/mobile-M2-13-18-v0.3/sheets/bk-07-partial-availability.png), [compact](exports/mobile-M2-13-18-v0.3/sheets/bk-07-compact-selected.png) and [enlarged](exports/mobile-M2-13-18-v0.3/sheets/bk-07-enlarged-selected.png). Its fee still includes **any new rubbish inside the temporary bin when collected back**. No selection means no fee; washing without replacement remains allowed, and the same originals must return without requiring a new paid collection.

## Review and observed corrections

**Static inspection:** inspected actual main/overview exports, before/after card and subtotal crops, normal lower 13, compact/enlarged overviews, lower enlarged 13 and enlarged BK-07. Checked hierarchy, price/stepper gap, image-to-text alignment, text wrapping, selection rings, quiet metadata, action clearance and retained context. Final16 and six-screen overview were inspected again after the date-line correction.

**Issues observed and corrected:** the first-pass fixed viewport reserved validation space even without feedback, unnecessarily cutting useful contents/date information. Live viewports now expand with no feedback and contract to reserve readable feedback; static variants and lower-position studies were adjusted to match. Actual unavailable-date playback then exposed a partially cut redundant chosen-date echo. It is hidden on all 11 date scenes; date cards, selected indicator, month/year, surcharge, validation and date variable remain. No replacement helper was added. Cards now keep 18/22 between price and stepper; transparent plus/minus targets were moved with the controls.

**FigCraft playback:** actual controls were clicked in the visible installed FigCraft 0.18.1 Windows presenter. One Medium/custom-date fixture retained 35, washing added 7 → 42, optional replacement added 8 → 50; 18 retained DMP-M01 and the chosen return. Declining replacement returned 42. Removing washing returned 35 and cleared dependent replacement/return; Back retained custom 24 Nov and Forward skipped 18. Separate loose-load 13 → 14 → 15 retained six items, 60 cm, No bins and subtotal 60; custom 24 Nov made 75 and continued directly to the held boundary. Unavailable 21 Nov retained the prior valid date/35 with feedback. [Exact observations and limits](automation/mobile-m2-13-18-v03/playback-observations.json).

The final removal of the redundant date echo was statically rechecked after playback, not followed by another complete click replay. Not every stock/included-plan/Shop branch was clicked again; v0.2 evidence remains historical. No native-runtime, OS-keyboard, Dynamic Type or screen-reader tests were performed.

**Save/reopen and preservation:** saved and reloaded v0.3 as clean native document 13; 17,809,478 bytes, 16 pages, 8,605 nodes, 13 embedded images. All 36 preservation-manifest file hashes are unchanged, all original nodes remain, and the owner's captured unsaved prototype settings match. The checkpoint is in checkpoints/2026-11-17-before-13-18-v03/. 79 PNGs exist, including six main, overview/layout/state/sheet exports and 11 comparison/lower-study images. [Audit](automation/mobile-m2-13-18-v03/final-audit.json) · [Native register](automation/mobile-m2-13-18-v03/screen-ids.json).

Every original interaction tree compares unchanged after removing only the three new display-variable actions and their empty wrappers. Existing variable definitions/defaults are unchanged. Seven amount character bindings intentionally move from the old combined PriceText to SummaryAmount; all other original bindings remain. New SummaryLabel/SummaryAmount/ContentHeight variables control presentation only, not prices or eligibility.

## Installed skills and concrete decisions

|Exact skill|Actual location / version|Applied guidance|
|---|---|---|
|design-taste-frontend|C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md; no version declared|Compatible reference preservation, shared alignment, typography hierarchy and deliberate spacing. Its scope excludes native/multistep UI; no marketing layout or palette defaults imported.|
|ui-ux-pro-max|C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; no version declared; references/pro-rules.md|Mobile controls, predictable Back/state retention, larger targets, visible selections/prices and clearance between scrolling content, validation and fixed actions.|
|impeccable|C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md; 4.0.4; reference/polish.md and craft-floor.md|Focused critique/refinement: simplify unnecessary copy, align price/stepper groups, use consistent summary containers, render/inspect/correct observed problems, then confirm. No new independent-agent review claimed.|

The explicit owner arrangement and product-only colour direction controls this revision. [DESIGN.md](../DESIGN.md) and the [native observed system](automation/mobile-m2-13-18-v03/observed-system.json) record it. Logo remains Splash-only; purpose headings and essential-copy rules remain.

## Remaining issues and policy limits

**Owner visual approval is pending.** No technical blocker remains for this batch. Static scrolling/layout studies require later mobile runtime validation, including OS insets/keyboard, native text scaling, touch targets and TalkBack/VoiceOver semantics. FigCraft playback cannot establish those results.

[Mock configuration](automation/mobile-m2-13-18-v03/mock-config.json) retains all previous illustrative prices, load/vehicle limits and appointment data unchanged; these are not approved commercial policies. O1–O8 remain unresolved, including included-plan/custom-date handling, proposed O4 compatibility limits and O5 return timing/availability. The four-collection monthly entitlement, optional replacement, same-original return and new-rubbish inclusion remain confirmed. No live services, bookings, payments or backend effects were introduced.

Frame 19 onward, Driver, Admin and implementation remain held until the applicable owner acceptance gates.
