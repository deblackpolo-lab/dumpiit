# M2 review — Customer 13–18 / BK-07, approved v0.4

Owner approved the v0.4 visual design and inspected prototype interactions on 17 November 2026. This is not native-runtime/backend testing or complete Customer acceptance. The following v0.4 delivery record remains historical evidence; later owner approval supersedes its pending/hold language. Current work is 19–24 only; 25 onward and later roles/stages remain held.

[Editable v0.4 document](DumpIt-mobile-M2-13-18-v0.4.figcraft) · [Updated six-screen overview](exports/mobile-M2-13-18-v0.4/M2-13-18-six-screen-overview.png) · [Preserved v0.3 review](checkpoints/2026-11-17-before-13-18-v04/M2-13-18-review.md).

## Exact changes

|Area|Revision|
|---|---|
|Choose bins scrolling|Kept the 148/172-high cards and 18/22 price-to-stepper gaps. Moved scrolling content 24 points upward after removing the repeated service line; added 24 bottom content padding. The scroll viewport ends 14 points before the fixed subtotal bar. All three bin options and each quantity control are reachable.|
|Overview / full Large preview|13 in the overview is explicitly labelled **scrolled list**. At a real 60-point scroll position it shows all three complete bin cards. This is a review capture; the live main 13 still starts at its Bins/Loose load segment. The segment was not deleted.|
|Washing presets|Connected a selected Primary All bins presentation to existing AllWashing (99) and the existing All action. Updated all 11 washing main/state/layout/overview scenes. Zero highlights No washing; all eligible quantities highlights All bins; partial selects neither. One Medium eligible/one washed now visibly highlights All bins.|
|Heading context|Removed the repeated funding/service line from 13–18. Quiet Home/Shop and Spintex / Baatsona remain; Shop retains Mensah Stores. Original Funding and full Context variables are preserved. No service or pricing rule was removed.|
|Vehicle cards|Artwork slots grow 104 → 128 wide at their original component aspect ratio; normal rows reduce 160 → 144 high and enlarged rows 184 → 176. Names, included/upgrade text and radio positions share aligned columns. Coloured artwork, exact labels and illustrative +24 upgrade remain.|
|Design language|Black/charcoal, white type, readable secondary text, green/yellow/red bins, coloured trucks, rounded corners, subtle borders, contained subtotal and Continue remain. No new decorative card, gradient, illustration or promotional copy.|

Booking funding remains in state and must be clearly shown in **BK-10 / Review booking** when its later batch is authorised. BK-10 is still held; this revision does not create that screen. Included-plan Covered/Extras display and existing eligibility, optional washing/replacement, same-original return and all-new-rubbish inclusion remain intact.

## Six main screens and focused previews

|Number / inventory ID|Purpose|Live root|Preview|
|---|---|---:|---|
|13 / BK-02|Choose bins|4882|[PNG](exports/mobile-M2-13-18-v0.4/13-bk-02.png)|
|14 / BK-03|Waste contents|4945|[PNG](exports/mobile-M2-13-18-v0.4/14-bk-03.png)|
|15 / BK-04|Collection vehicle|4992|[PNG](exports/mobile-M2-13-18-v0.4/15-bk-04.png)|
|16 / BK-05|Collection date|5033|[PNG](exports/mobile-M2-13-18-v0.4/16-bk-05.png)|
|17 / BK-06|Bin washing|5078|[PNG](exports/mobile-M2-13-18-v0.4/17-bk-06.png)|
|18 / BK-08|Return appointment|5144|[PNG](exports/mobile-M2-13-18-v0.4/18-bk-08.png)|

Focused evidence: [Entire Large card / all three bin cards](exports/mobile-M2-13-18-v0.4/focused/13-large-bin-full.png) · [One-of-one All bins selected](exports/mobile-M2-13-18-v0.4/focused/17-all-bins-selected.png) · [Partial selection](exports/mobile-M2-13-18-v0.4/focused/17-partial-selection.png) · [No washing selected](exports/mobile-M2-13-18-v0.4/focused/17-no-washing-selected.png).

[Compact overview](exports/mobile-M2-13-18-v0.4/M2-compact-overview.png) · [Enlarged-text overview](exports/mobile-M2-13-18-v0.4/M2-large-overview.png) · [Compact lower bin view](exports/mobile-M2-13-18-v0.4/compact/13-bk-02-compact-lower-scroll-study.png) · [Enlarged lower bin view](exports/mobile-M2-13-18-v0.4/large-text/13-bk-02-large-lower-scroll-study.png).

Overview remains one Medium binned progression13 →14 →16 →17 →18 at 20 →20 →35 →42 →42, with 15 separately labelled as a six-item loose-load branch at 60. Selected paid choices are simulated customer decisions, never entry defaults. Main 13 remains 4882; main 17 remains 5078. The normal lower review copy remains 8625. Compact 6815 and enlarged 7114 are existing layout studies with newly connected quantity/scroll playback, not new main screens or full alternate journeys.

Coverage remains 6 main + 33 states + 9 compact + 9 enlarged, 7 scenes of the single BK-07 family, 6 overview copies and one normal lower-position study. Programme counts remain 60 main screens and 22 sheet families. 71 updated PNGs were exported. [Native register](automation/mobile-m2-13-18-v04/screen-ids.json).

## Actual inspection and playback

**Static inspection:** inspected actual main13/15 renders, full-Large and All/partial washing previews, compact/enlarged overviews and the final overview/No-washing capture. Reviewed grouping, preserved price/stepper spacing, scroll clearance, radio alignment, truck-name wrapping and amounts. The first export still cut the Large card in the overview's upper scroll capture; the confirmation capture now uses the labelled 60-point scroll position, without shrinking cards or changing the live entry layout.

**Actual FigCraft playback:** clicked existing controls and used wheel scrolling in the visible installed Windows FigCraft 0.18.1 presenter. These are observed prototype results:

|Check|Observed result|
|---|---|
|Normal bin quantities|Small0→1→0 gave20→32→20; Medium1→2→1 gave20→40→20. Scrolled to Large, operated plus/minus0→1→0:20→52→20. Complete Large card stayed above the fixed footer.|
|Forward / Back retention|One Medium/general waste retained through 13→14; ordinary path skipped15. Custom24Nov made35. Washing one Medium made42 and All active. Back16 kept the custom date/42; Forward17 kept wash1/All/42.|
|Zero / one-of-one|Initial17 had No washing active, quantity0 and35. The washing plus produced quantity1, fee7, subtotal42 and All bins active.|
|Partial / all / zero|Existing multi-bin reviewer fixture: Small1/Medium2, wash0/1, neither preset, fee7 and59. All selected qty1/2, fee18 and70. No washing cleared both quantities, highlighted No washing and returned52. Re-selecting All confirmed quantities/fee/70 agree.|
|Compact and enlarged|Actual scrolling reached the full Large card in both existing size studies. Large plus/minus worked in each and changed20→52→20. Fixed controls remained separate from scrolling content.|
|Vehicle composition|Actual normal, compact and enlarged exports inspected for image presence, title/price grouping, radio alignment and readability. Original transport actions/price expressions were source-compared; a new full loose-load click replay was not performed.|

[Detailed playback record](automation/mobile-m2-13-18-v04/playback-observations.json). Not every stock, error, included-plan, Shop or return branch was clicked again. Earlier v0.3/v0.2 evidence is historical. Compact/enlarged studies exercise quantity actions and scrolling only; they are not complete native mobile journeys. No Android/iOS runtime, OS keyboard, Dynamic Type, TalkBack/VoiceOver or screen-reader testing was performed.

## Native geometry, preservation and save/reopen

|13 layout|Viewport height|Content height / maximum scroll|Clearance at scroll end|
|---|---:|---|---|
|Normal 390×844|482|552 /70|24 content padding +14 before subtotal|
|Compact 375×667|305|552 /247|24 content padding +14 before subtotal|
|Enlarged 390×844|474|624 /150|24 content padding +14 before subtotal|

All use vertical overflow and independent fixed subtotal/Continue. Original card padding, image/text alignment and below-price quantities remain. Native geometry/binding inspection is the mechanical check here; an HTML/CSS detector cannot certify this native FigCraft artifact. A separate read-only [layout assessment](automation/mobile-m2-13-18-v04/layout-assessment.md) informed the targeted fixes; no new complete independent acceptance review is claimed.

Saved and reloaded clean as native document 14: 17,869,240 bytes, 16 pages, 8,607 nodes, 13 embedded images. All 43 preserved native/asset/reference files match their before hashes, including v0.3 and all earlier revisions. All original nodes and captured prototype settings remain. The checkpoint is in checkpoints/2026-11-17-before-13-18-v04/.

Every original pricing/eligibility/navigation interaction compares unchanged after excluding display-only actions 118–123. The 12 newly added study quantity actions and selected-All action reuse original operations. Original Funding and full Context variables are unchanged. Seven live heading bindings intentionally move from Context 64 to location-only121; no other original binding is lost. Only the existing display viewport-height default changes 458 → 482. [Final audit](automation/mobile-m2-13-18-v04/final-audit.json).

## Installed guidance applied

|Exact skill / actual location|Version / concrete decision|
|---|---|
|ui-ux-pro-max — C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; references/pro-rules.md|No version declared. Mobile scroll/fixed-bar insets, stable touch targets, truthful selection feedback and retained Back state. Applied to actual native geometry and playback.|
|impeccable — C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md; reference/layout.md, polish.md, craft-floor.md and android.md|4.0.4. Preserve the visual world; diagnose grouping/overflow and missing state presentation; inspect renders and correct in one confirmation pass.|
|design-taste-frontend — C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md|No version declared. Only compatible incumbent alignment/spacing principles. Its explicit native/multistep exclusion means no website layout or palette defaults were imported.|

## Remaining limits and approval

**M2 remains pending owner visual approval.** No technical blocker remains for this batch. Runtime scrolling, OS insets/keyboard, platform targets, system text scaling and assistive-technology semantics still require later frontend testing. Final booking review must explicitly present the retained service/funding choice when BK-10 is authorised.

[Mock configuration](automation/mobile-m2-13-18-v04/mock-config.json) is copied unchanged: all prices, vehicle/load limits and appointment examples remain illustrative, not approved business rates. O1–O8 remain unresolved, including included-plan/custom-date handling, proposed compatibility limits and return timing/availability. No fees, booking, payment, live provider or backend effect was introduced.

Frame 19 onward, Driver, Admin and backend development remain held. All prototypes approved → all frontends accepted with mock data → backend integration.
