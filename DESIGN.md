---
name: DumpIt mobile prototype
description: Accepted Shared/Customer mobile visual system through45; Driver M5 46–51 extends the same system and awaits owner visual review.
colors:
  canvas: "#070707"
  surface: "#191919"
  raised: "#242424"
  text: "#F6F6F6"
  supporting: "#B9B9B9"
  placeholder: "#A3A3A3"
  control-outline: "#6F6F6F"
  divider: "#424242"
  success: "#67D578"
typography:
  page-title:
    fontFamily: Poppins
    fontSize: "30px"
    fontWeight: 700
    lineHeight: "40px"
  heading:
    fontFamily: Poppins
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "36px"
  section:
    fontFamily: Poppins
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "30px"
  body:
    fontFamily: Poppins
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  action:
    fontFamily: Poppins
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "24px"
  label:
    fontFamily: Poppins
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  supporting:
    fontFamily: Poppins
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  tab:
    fontFamily: Poppins
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "18px"
  segment:
    fontFamily: Poppins
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
  enlarged-body:
    fontFamily: Poppins
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "30px"
  enlarged-action:
    fontFamily: Poppins
    fontSize: "20px"
    fontWeight: 600
    lineHeight: "28px"
rounded:
  stepper: "12px"
  field: "14px"
  action: "16px"
  panel: "24px"
spacing:
  unit: "4px"
  close: "8px"
  small: "12px"
  related: "16px"
  compact-gutter: "20px"
  gutter: "24px"
  group: "32px"
  section: "40px"
  major: "48px"
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "{colors.canvas}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
    height: "56px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
    height: "56px"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    height: "56px"
  button-primary-enlarged:
    backgroundColor: "{colors.text}"
    textColor: "{colors.canvas}"
    typography: "{typography.enlarged-action}"
    rounded: "{rounded.action}"
    height: "64px"
  segment-control:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.segment}"
    rounded: "{rounded.field}"
    height: "48px"
  location-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.action}"
    height: "112px"
  sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
  quantity-stepper:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text}"
    typography: "{typography.action}"
    rounded: "{rounded.stepper}"
    height: "44px"
    width: "148px"
  quantity-stepper-enlarged:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text}"
    typography: "{typography.enlarged-action}"
    rounded: "{rounded.stepper}"
    height: "52px"
    width: "148px"
  selection-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.action}"
---

# Design System: DumpIt mobile

**Current authority — 20 November 2026:** the owner confirms Shared/Customer01–45 and Driver46–60 have completed prototype design and acceptance. The active task is Super Admin foundation and screen planning only. The [Admin register](docs/DumpIt-Admin-Screen-Register-v0.1.md) awaits owner approval before any new FigCraft Admin screen. The mobile frontmatter and historical observed rules below remain mobile-only. The Admin-specific foundation at the end of this file does not recolour or restyle any mobile document.

## Overview

**Historical mobile checkpoint (superseded by current authority above): Shared/Customer01–45 is owner accepted; Driver M5 exactly46–51 awaited owner visual review.** The active editable artifact is [M5 v0.1](design/DumpIt-mobile-M5-46-51-v0.1.figcraft). [Owner acceptance](docs/DumpIt-Customer-Owner-Acceptance.md) preserves the accepted Customer v0.3 baseline and audit v0.2. [M5 brief](docs/DumpIt-Driver-M5-brief.md) controls the operational Driver extension. Stop51.52–60, Admin/public web construction, coded frontends and backend remain held. Preserve the existing visual system, original files/assets and evidence. O1–O8 and the documented Customer vehicle-selection minor issue remain open. No native/device/accessibility/provider acceptance is implied. Older sections retain their historical checkpoint context.

**Mobile branding:** use the supplied [official dumpiit logo](design/assets/dumpiit-official-logo-source.png) on Splash only. Preserve its white lettering, green dustbin “u,” colours and 3:1 proportions; use the native `M1/Brand/Official dumpiit logo` component instead of retyping the wordmark. Later Customer and Driver screens use purpose headings and unbranded illustrations. Welcome says “Welcome”; success says “Email verified”; Home has one page title, “Home.” This supersedes repeated branding and promotional copy in the earlier references.

**Permanent copy rule:** every future Shared/Customer, Driver, Admin and website screen uses concise purpose headings and essential content. Do not automatically add subtitles, introductions, promotion or redundant explanations. Keep useful labels/requirements, actions/navigation, prices/dates/collection details, meaningful statuses, validation/recovery and required consent/privacy/accessibility information. Judge purpose, not text colour; add no filler replacements. The owner rule controls over generic skill defaults.

The owner's [workouts reference](design/references/workouts-style-reference.jpg) and [approved concept](design/references/approved-dumpit-concept.png) establish a black canvas, white rounded lettering, quiet charcoal surfaces and shaded monochrome character artwork. Clear tasks and generous grouping carry the interface. Green marks successful verification sparingly; the supplied official logo retains its own approved green.

**Key characteristics:**

- One Poppins family and an ordered hierarchy.
- Tonal panels and restrained grey outlines.
- Visible field labels, recoverable feedback and spacious actions.
- A character-led verification moment with a static alternative.

The frontmatter expresses observed FigCraft logical sizes in portable `px` notation. It is a record of a static prototype, not CSS, a React Native theme or proof of runtime scaling. Earlier evidence remains in [M1-review.md](design/M1-review.md), [M2-07-12-review.md](design/M2-07-12-review.md), [M2-13-18-review.md](design/M2-13-18-review.md), [M2-19-24-review.md](design/M2-19-24-review.md) and their preserved native records. The [.impeccable/design.json](.impeccable/design.json) carries native IDs, source evidence and limits without duplicating primitives or generating HTML/CSS.

**Current observed extension — Customer 43–45 v0.1:** use the [native registry](design/automation/mobile-m4-43-45/screen-ids.json), [authoring direction contract](design/automation/mobile-m4-43-45/build.mjs), [focused corrections](design/automation/mobile-m4-43-45/finish-fixes.mjs) and [export manifest](design/automation/mobile-m4-43-45/export-manifest.json). Three primaries, seven draft readers, required states, compact/enlarged studies, AC-09 sheet instances, overview and full-content copies are separate evidence counts; the manifest has 88 entries. This extension reuses the palette, Poppins hierarchy and existing controls. Actual primary, verified/pending-sheet and enlarged-information exports, plus selective live native nodes, support the observations below. Documentation does not execute the click journey or determine the independent finish verdict. Owner visual review remains pending.

**Historical checkpoint — Customer 37–42 v0.1:** use the [native registry](design/automation/mobile-m4-37-42/screen-ids.json), [refined snapshot](design/automation/mobile-m4-37-42/native-refined.json), [six-screen overview](design/exports/mobile-M4-37-42-v0.1/M4-37-42-six-screen-overview.png) and [documenter evidence](design/automation/mobile-m4-37-42/documenter-report.md). Six interactive primaries, 36 frozen state studies, 12 compact/enlarged studies, six frozen overview copies and 18 full-content studies are distinct counts. Plain contact/settings/support/issue rows extend the approved world; no new palette, logo or decorative card language is introduced. The 15 February 2027 snapshot leaves DMP-M01 ready for physical return and optional TMP-M01 retrieval outstanding. The resolved 16 February study is a separate later fixture. The subsequent 37–42 v0.2 direction was accepted for progression; earlier pending-review and frame-43 hold wording is historical.

**Historical checkpoint — Customer 31–36:** the preserved [v0.1 registry](design/automation/mobile-m3-31-36/screen-ids.json), [v0.1 snapshot](design/automation/mobile-m3-31-36/native-final.json), [v0.1 overview](design/exports/mobile-M3-31-36-v0.1/M3-31-36-six-screen-overview.png) and [documenter evidence](design/automation/mobile-m3-31-36/documenter-report.md) record six interactive primaries, 50 state studies, 12 compact/enlarged studies, six overview copies, 23 full-content studies and 104 PNGs. Six focused sheets and six external reviewer boundaries supported that checkpoint. Fresh empty-unread and second-original captures in its playback folder supersede invalid `playback-stale-captures`. The owner subsequently approved v0.2 prototype visuals; older pending-review and frame-37 hold wording is historical. Static rendering and FigCraft playback remain separate from Android/iOS runtime, real OS keyboard, screen-reader, provider and accessibility certification.

**Historical checkpoint — Customer 25–30 v0.2:** its [native registry](design/automation/mobile-m3-25-30-v02/screen-ids.json), [native snapshot](design/automation/mobile-m3-25-30-v02/native-final.json), [PNG exports](design/exports/mobile-M3-25-30-v0.2/) and [review evidence](design/M3-25-30-review.md) remain preserved. Its visual direction was approved on 18 November 2026. Older documenter and v0.1 records remain historical; their pending-approval and frame-31 hold wording is superseded by the current Overview and PRODUCT.md.

## Colors

Neutral tones carry the tasks; the success accent is reserved for a meaningful result. Exact values are in the frontmatter, the M1 native styles and the [M2 native inspection](design/automation/mobile-m2-v02/native-inspection.json). M2 keeps forms and eligibility/loading feedback neutral; a location permission or selected service is not represented as completed collection/payment.

### Primary

- **Success green:** verified-result check and success feedback. White remains the primary action fill.

### Neutral

- **Canvas:** the near-black screen background.
- **Surface / raised:** fields, navigation and grouped controls; the lighter tone distinguishes state or elevation.
- **Text / supporting / placeholder:** primary reading, subordinate explanations and unentered values respectively. Placeholder text does not replace a label.
- **Control outline:** an actionable boundary against charcoal. **Divider:** quieter structural separation.

The authoring page backdrop uses an additional charcoal shade (#303030), outside the phone UI. It is presentation canvas geometry, not a new application palette token. The synthetic media-upload track uses the existing Divider tone with a light progress amount. The 25–30 overlay authoring also uses a translucent black scrim (#00000099) to dim underlying content. These two literal neutral values appear as detector advisories; they do not introduce another accent or warrant recolouring the approved interface. The scrim is recorded as native overlay metadata in the sidecar. The 31–36 identification artwork also uses pure black and white for readable synthetic QR modules and their quiet zone. These functional artwork literals are not a new UI accent or reason to recolour the approved system. A source advisory is not a native analyser or accessibility result.

**The Meaningful Accent Rule.** Green communicates success; it does not decorate every action. Errors combine readable copy and an alert icon, so recovery does not depend on hue.

## Typography

**Display and body font:** Poppins. No implementation fallback stack has been established in this prototype.

The frontmatter records the recurring native type roles: page title, heading, section, body, action, label, supporting and tab. Bold headings establish purpose; action text uses SemiBold and labels use Medium. Body/action text retains its size in compact studies. Supporting text is used only when it helps complete the task or understand consequences. The official logo is supplied artwork and has no substitute font token.

Booking choices reuse the heading, action and supporting roles. Editable native text carries each catalogue label, quantity, fee, date and retained load summary; the bin and vehicle images contain no interface copy. Enlarged booking studies use larger text and taller quantity controls while preserving the same hierarchy.

The enlarged-text studies reflow body text to the enlarged-body role and actions to the enlarged-action role; M1 tab labels use 15/22. M2 also enlarges visible field labels and selected controls with six reusable enlarged components. These are explicit static studies, not automatic Dynamic Type results. Splash display lettering and screen-specific heading adjustments are compositions rather than additional reusable type tokens. The 31–36 normal titles reuse the heading role; their authored enlarged titles use 32/44 Bold across all six studies. This observed enlarged treatment extends the static study vocabulary without changing the existing primitive roles.

Frames 37–42 retain the 28/36 Bold purpose heading and 32/44 enlarged heading. Task-group headings use 18/28 SemiBold, growing to 22/32; native body/action text remains 16/24, with 20/28 authored enlarged rows and 18/26 supporting labels where needed. These are observed local reflow treatments in the same Poppins hierarchy, not a replacement global type scale. Names, issue categories and status remain readable native text rather than artwork.

**The Visible Label Rule.** Email, code, profile and address labels remain visible before and after entry; necessary recovery copy stays close to the affected field.

## Layout

Standard frames are 390 × 844 with 24-point side gutters; compact studies are 375 × 667 with 20-point gutters. The recurring spacing rhythm is based on four and eight points, with larger gaps between separate tasks. Related form elements stay close. Panels group meaningful controls rather than enclosing every paragraph.

Primary actions use the standard control height; enlarged actions and input surfaces grow to 64 points. M2 drawn controls reserve at least 44-point targets, with larger 48-point back/segment controls and 56-point primary actions. Status and gesture areas are reserved in the compositions. Implementation must still provide platform-specific 44-point iOS/48-dp Android targets, native insets, keyboard avoidance and platform Back; static geometry does not certify them.

Sheets contain focused tasks: choose community/subarea, choose an authorised service location, confirm an edit/discard, or complete contact/access details. The long CU-05 sheet has an explicit scroll viewport and lower-position study; its action remains outside the scrolling content. Platform keyboard studies reserve an occluded region rather than draw an imitation OS keyboard. Their review labels sit outside phone frames.

Frames 13–18 keep the purpose heading and retained location/service context above a native clipped scroll viewport. Subtotal and Continue sit outside that viewport and above the drawn gesture area. BK-07 uses the same arrangement: quantities scroll while its fee, rubbish inclusion and two decisions remain visible. Compact and enlarged lower-scroll studies for bins, contents and washing show the lower controls without moving the fixed actions. The six-screen overview uses a coherent binned journey through 13/14/16/17/18, with 15 separately labelled as a loose-load branch outside customer UI. Frozen editable copies prevent later choices leaking into earlier previews; live primary frames remain interactive. Amounts use a contained Subtotal bar; bin prices use “GH₵12 / bin” without a Collection prefix or ownership helper, and return avoids repeating the selected card. Conditional temporary-bin retrieval remains essential service information.

Frames 19–24 inherit these phone dimensions, gutters, purpose headings and fixed-action clearance. Long media, review, history and detail content stays within clipped scroll viewports above actions or bottom navigation. Review groups related text and aligns prices in plain rows; history and service details use dividers rather than enclosing every fact in a decorative card. Compact/enlarged and lower-scroll exports document authored reflow, including price totals and lower service stages. They are layout studies, not OS text-scaling or safe-area certification. Wide external picker, checkout and held-destination annotations remain outside phone UI.

Frames 25–30 continue this system with purpose headings, clipped vertical content and fixed decisions above a 36-point drawn bottom allowance. Internal facts use four/eight-point spacing, actions use 16-point rhythm and separate sections use 24 points. Normal frames remain 390 × 844; compact studies remain 375 × 667; enlarged studies are authored at 390 × 844 with taller controls and wrapped text. New task targets reserve at least 48 points. Receipt, custody, comparison and plan dates use aligned text and quiet rules; rounded surfaces group selectable bin rows and the existing contained totals. Focused full-content exports disclose below-fold material rather than redefine the phone viewport. Review annotations stay outside customer UI. The enlarged 27 price labels use complete concise wording, “Accepted price” and “Revised price,” with aligned amounts and preserved actions.

Frames 31–36 reuse these dimensions and gutters. Their normal clipped viewport runs from y=152 to 736, with the 56-point action at y=752; enlarged content runs from y=164 to 728, with the 64-point action at y=744. Both leave a 16-point gap before the fixed action and a 36-point drawn bottom allowance. End inset is 64 normal/compact and 80 enlarged. Back and task targets reserve at least 48 points. Four/eight-point internal rhythm, 16-point action spacing and 24-point grouping keep plan dates, bin identities and service stages legible. Long histories and inbox rows scroll independently of the fixed decision. The full-content studies expose lower material without redefining a phone viewport or claiming native scaling. The inbox hides Mark all as read when no unread records remain, including an empty unread filter; its short state is preserved without an inactive footer.

Historical 37–42 v0.1 frames preserve the same normal/compact dimensions and 24/20-point gutters. Their clipped vertical content begins at y=152, or y=164 in enlarged studies. Report an issue and My issues keep their 56-point normal /64-point enlarged action outside the viewport, with a 16-point gap and 36-point drawn bottom allowance. Account content scrolls independently above the four-tab navigation; Preferences, Help and Issue details use the available reading height. End inset is 80 normal/compact and 96 enlarged. Back, switches and task actions reserve at least 48 points. Plain grouped rows, quiet dividers and 24-point separation organise contact, services, permissions and issue updates; only meaningful controls and focused sheets use charcoal containers. Full-content captures disclose lower rows without representing an initial device viewport. The marked IME-avoidance study is authored geometry, not an OS-keyboard test.

### Customer 43–45 — observed continuation

The same 24-point fixed-control gap and 36-point drawn bottom reserve continue through the information/deletion extension. Normal and authored enlarged frames remain 390 × 844; compact studies remain 375 × 667, with 24/20-point side gutters. The two-line information heading moves its reading viewport below the full title; content stays clipped and scrolls vertically. Delete account and the main received-status view keep 56-point actions at y752 with content ending at y728; enlarged actions are 64 points. Content end padding remains 112 normal/compact and 128 enlarged. The information list, long readers and obligation groups add scroll range rather than shrinking text or moving fixed controls. These observed logical coordinates and enlarged studies do not certify Android/iOS safe areas, OS keyboard, screen-reader or runtime behaviour.

**The Reflow Before Shrink Rule.** Compact layouts preserve readable body text. Enlarged-text layouts reflow and increase relevant bounds rather than squeezing labels into the original rectangles.

## Elevation & Depth

The interface uses tonal layering and light outlines rather than a shadow system. The shaded illustration provides pictorial depth; it is not a reusable UI elevation token. No CSS shadow or hover vocabulary is inferred from the native prototype.

## Shapes

Fields have gently rounded corners, actions are slightly softer, and meaningful grouped surfaces use the largest recurring radius. The exact recurring radii are in the frontmatter. Focus uses a two-point light outline. Thin grey boundaries and consistent control silhouettes keep dark surfaces legible.

Official [Tabler outline assets](design/assets/tabler-outline/) use a 24-point source grid and two-point stroke geometry. Small visible icons sit within larger targets. Their [MIT licence](design/assets/tabler-outline/LICENSE) is preserved.

Booking quantity controls use a tighter rounded silhouette, quiet outline and three aligned decrease/count/increase regions. Choice rows reuse the action radius; radio/checkbox geometry distinguishes selection without adding a new accent colour. Phone-frame corner clipping is presentation geometry, not an application component radius.

## Components

### Buttons

Native reusable Primary, Pressed, Loading, Disabled, Secondary, Text and Back components exist in the M1 library. Primary actions use a light fill and dark text; secondary actions use charcoal with a restrained boundary. State changes preserve control size. Static variants record appearance; native press, focus and accessibility behaviour has not been exercised.

### Inputs / Fields

Default, Focused and Error field components use charcoal surfaces and visible labels. Focus has the light outline. Error scenes preserve entered email/code and provide specific recovery copy with a fully visible alert icon.

The segmented verification component represents one future native input with paste/autofill support. Prototype taps lead to predefined synthetic entered states; the fields are not live editable controls.

### Selection and service location

The M2 two-option segment uses the field silhouette with a white selected half and charcoal unselected half. The same component grammar supports Household/Business and Map pin/Manual address. Selected location rows combine a filled radio centre and a light outline; labels distinguish Home/Personal from Shop/Mensah Stores. Edit has a separate target. Selection, editing and fallback paths retain the same location context. A blank selection leaves the next action disabled.

The editable map is a monochrome schematic with a pin, roads and subarea labels. It is a prototype fixture, not geographic or coverage-provider evidence. Permission-denied, unavailable, mismatch and outside-coverage scenes retain pin/manual alternatives and clear recovery text. Native OS permission/settings are external review boundaries.

### Sheets and recoverable forms

M2 sheets reuse charcoal, visible boundaries, the larger panel radius and a clear close/Done decision. Contact/access covers contact name, phone, landmark and collection-access information. Profile/location saves show neutral progress and retain values on failure. The draft summary in session recovery states what can resume without promising a completed booking.

### Collection choices and quantities

`Booking/Quantity stepper` (4868) and its enlarged sibling (7784) expose an editable Count property. Their outlined black shell sits inside charcoal bin/washing/temporary-bin rows; minus and plus are quantity operations. The [preserved original catalogue](design/assets/booking-catalogue-v1/PROMPTS.md) has monochrome shading. The active 13–18 [product-colour derivatives](design/assets/booking-catalogue-color-v1/PROMPTS.md) retain the unbranded shaded style and transparent backgrounds. Small/Medium/Large bins use muted forest green/ochre/clay red; Open-bed/Box trucks use subdued teal/slate blue. This explicit owner correction permits colour on product objects while preserving dark chrome, white text and the restrained success accent. Images remain separate from native labels, rates, quantities and selection indicators.

Contents use full-width checkbox rows; vehicle, collection-date and return choices use radio rows. Available and unavailable choices include text, so colour alone does not carry eligibility. Vehicle recovery appears once in the footer rather than repeating in the body. The included vehicle and paid upgrade remain distinct; a vehicle choice does not choose a driver. Pure loose loads state “No bins,” while mixed loads retain both bin and loose-load summaries. The live retained-bin text is node 8469, bound to `BinsText`. Loose measurement entry toggles between two fixture values, 60 cm moving boxes and 180 cm sofa; it is not a native keyboard measurement input.

**The Retained Context Rule.** Keep Home/Shop, Spintex / Baatsona and the selected load visible across dependent choices; retain funding/service choice in state and present it clearly at final booking review instead of repeating it under every 13–18 heading. Show invalidation beside the choice that needs attention. The prototype revalidates dependent vehicle, washing, replacement, date and return fixtures rather than carrying stale charges. These bindings are design evidence, not a production calculation service.

### Owner-requested product-card arrangement — v0.3

Bin, washing and replacement rows have a left image slot and a right-hand content column with a shared left edge for name, price and stepper. Normal rows are 148 high; enlarged rows 172. The price-to-stepper gap is 18 normal/22 enlarged, with the stepper below the price and aligned at x120. Normal stepper height 44 and enlarged 52 are retained. Minus/plus hit targets move with the visible controls. Vehicle rows group image, title and included/upgrade price with a consistent right-side radio; enlarged titles wrap within taller 184-high rows.

Location/service context uses12/16 supporting type normally and 14/20 in enlarged studies. Main headings remain28/36 normally and 32/44 enlarged. The 60-high subtotal bar uses charcoal, a quiet outline, a smaller label and an emphatic right-aligned amount, with 12 before the fixed 56-high Continue action. Earlier enlarged forms use their established 64-high action pattern. Live normal content expands when no feedback is present and contracts to reserve validation space. Long lists remain scrollable; lower-position studies show hidden lower controls. The duplicated selected-date echo is hidden on16; selection and surcharge remain on the date cards.

Nominal artwork pigments are #3C8663, #C0A24B, #A65B53, #507C7B and #62748B. These describe image materials, not new UI colours or status meanings. The original ownership/business rules remain in force even though the redundant ownership helper is removed from 13.

### Final 13–18 layout and selection refinement — v0.4

The location-only header removes the repeated service line; original funding and full service context remain in state for the later BK-10 review. Content begins at 184 normal/compact or 192 enlarged, 24 points earlier. Choose bins keeps its card interiors and adds 24 bottom content padding, with 14 between the viewport and fixed subtotal. At scroll end the complete Large card has 38 points of clearance before the summary. The overview uses a labelled 60-point scroll capture to show all three complete cards; live entry still exposes the Bins/Loose load segment.

Washing presets reflect quantity state: zero selects No washing, all positive eligible quantities selects All bins, partial selects neither. The selected All appearance uses the existing Primary component and AllWashing variable; rates/actions are unchanged. Vehicle slots are 128 wide at the source aspect ratio, in 144-high normal/ 176-high enlarged rows. The two existing upper bin layout studies have quantity/scroll playback; their remaining static controls are not complete alternate flows.

### Optional washing and temporary bins

No washing is the default. Eligible bins use the same quantity row for all or a subset; pure loose loads skip washing. BK-07 is an attached task sheet, with distinct Use replacements and Continue without actions. Its fee is adjacent to the confirmed inclusion: “Includes any new rubbish inside the temporary bin when we collect it.” Declining a replacement preserves washing and return of the same originals. Return appointments show the original-bin identifiers and support no future paid collection; sample appointment dates establish no turnaround promise.

### Optional pickup media — 19/BK-09

Add photos and Add short video are quiet secondary controls. Selected media uses a useful grayscale preview, an editable file label and separate Preview/Remove actions; no illustration is added for decoration. Continue and Skip for now remain distinct decisions. Uploading, unsupported/oversized media, failed upload, camera denial and cancelled selection have readable feedback and recovery. The device picker/camera annotation explicitly adds synthetic fixtures; video preview is a poster. No real capture, upload or file deletion occurred. The visible deletion rule refers to initial pickup completion, independently of washing and return. File limits remain unapproved fixture constraints.

### Booking review and payment — 20/BK-10, 21/BK-12, 22/BK-13

Review restores the retained location, date, funding, bins/loose load, contents, applicable transport, washing, originals and return context in grouped sections with targeted Change actions. Itemised plain price rows separate collection, transport, custom date, washing and temporary bins; the fixed amount due and primary decision retain emphasis. The included collection is marked covered, with any chargeable extras distinct. The no-charge covered path offers Confirm collection and bypasses payment; it does not add a collection charge.

The app-owned Payment surface uses one clear state, amount and recovery action. Paystack is named, and “Prototype checkout · no charge” marks simulation inside the phone. The external checkout annotation is a review boundary rather than a replica provider UI. Processing, awaiting confirmation, failed, cancelled, successful-return and late-resolution fixtures stay distinct. Pending explicitly says the booking is not confirmed; the successful simulated return reaches Booking confirmed only when the prototype's quote, capacity, total and required-choice checks still pass. Confirmation uses reference/date, a restrained check and View booking. It acknowledges the booking without a customer-facing wait for driver assignment and does not claim waste collection is complete. Provider verification, actual charges, reservation and entitlement consumption remain future work.

### History, accepted records and service stages — 23/HI-01, 24/HI-02

My bookings uses divided records with date/location, reference, essential service summary, status and View booking. The compact toolbar has a current status selector and a separate Filters action for date, service and location scope. The Booking status sheet lists All bookings, Upcoming, Completed, Cancelled and Payment pending, with an explicit selected check. Bookings navigation uses the inherited icon/text/light-marker grammar. Empty, filtered-empty, loading and failure scenes provide task recovery without dispatch details.

The prototype snapshots accepted booking values separately from the editable draft. History/detail bindings use the accepted record so a later new draft does not silently rewrite that booking. Pending payment remains a separate unconfirmed record. These synthetic state variables demonstrate the intended distinction; they are not storage or a production booking service.

Booking details prioritises service progress. Initial collection, original-bin washing, original-bin return and temporary-bin retrieval are separate sections/statuses. Per-bin partial handover, original returned with temporary retrieval outstanding, completed collection with washing outstanding and return owed without another paid collection remain distinct. The temporary-bin inclusion remains adjacent to its retrieval information. After collection, media can show unavailable in the fixture while washing/return stay outstanding; that is a mock state, not evidence of real deletion. Compatible links open 25 payment details, 26 per-bin washing and 27 amendment; the 37–42 extension supplies the authorised Report an issue destination. Customer screens expose no internal driver assignment or dispatch wait.

### Payment records, custody and amendments — 25–27

Payment details uses the existing purpose heading, reference/status stack and plain itemised price rows. A quiet divider introduces the stronger Total charged; recorded refunds and Net paid form a separate group. Pending, failed, processing, partial/full refund, covered extras and unavailable-receipt states preserve their different meanings. The primary Share receipt action opens an external review boundary; no native share sheet or generated receipt file is claimed. The illustrative original charge remains 20 + 15 + 7 = 42.

Bin washing identifies each original bin and its present custody before listing completed/current/not-started stages. The current stage uses a restrained light separator and stronger text rather than a new colour system. Initial collection, washing, original-bin return and optional temporary-bin retrieval remain independent, including partial washing, partial original return, delay and unsuccessful return. A completed pickup can still owe return; the media-unavailable fixture follows pickup completion. Return appointment and support remain reachable below the stage list. Temporary retrieval retains the rubbish-inclusion statement.

Change booking keeps the immutable original context above editable proposal controls. Accepted price, revised automatic price and additional payable use the same aligned rows and stronger total hierarchy as payment records. The sample 42 → 62 comparison yields 20 additional payable; lower-price, ineligible-bin, completed-collection and changed-availability states retain recovery/review instead of inventing a remedy. Confirmation and cancellation are explicit separate actions. Synthetic adjustment payment does not rewrite the original receipt. O3/O6 outcomes remain unresolved.

### Plans, configuration and four-date review — 28–30

Plans reuses divided options and the four-destination navigation, with Plans marked by the inherited light underline. Pay as you go, weekly and monthly remain distinct. The default weekly fixture is unpublished and offers an availability explanation. Monthly opens a configuration form that retains location and weekday, reuses the approved coloured-bin product rows and quantity controls, and offers waste-content selection and optional washing. Washing selection shows the chosen collection dates; temporary replacement is optional. White selected controls and charcoal unselected controls reuse established components. A fixed subtotal and Review plan action remain outside the scrolling form.

Review plan repeats the retained configuration and lists exactly four included dates as separate readable rows before charges and the fixed Payable now action region. The default illustrative monthly fixture is four Fridays, 5/12/19/26 February 2027, at 4 × 20 = 80. These values establish no billing period, renewal or approved rate. October fifth-Friday and rolling-mid-February alternatives are reviewer fixtures blocked pending schedule confirmation. Unavailable/invalid selections retain recovery. Simulated checkout and its result sheet do not establish a paid entitlement or any live provider behavior; O1–O8 remain open.

### Active package and guarded manual renewal — 31–32

My subscription presents the current package, a four-segment completed/remaining indicator and exactly four divided visit rows. Text statuses support the indicator, so progress is not carried by colour alone. Payment, renewal and plan management remain lower task groups. Normal and compact/enlarged views preserve the same hierarchy. The synthetic 15 February snapshot has 5/12 February completed and 19/26 February upcoming; zero-used and all-used studies use coherent earlier/later snapshots. These are fixture records, not schedule guarantees.

Renew subscription separates the current package from one next package, followed by a contained amount row and payment status. Manual renewal keeps failed, cancelled, checking, pending and paid-next-package states distinct. Checked mock success records one next package once without changing the current allowance; the next four service dates remain unconfirmed under O1. Pending retains the existing attempt. Manage-plan and proposed-change sheets expose review/recovery without silently granting pause, skip, reschedule or refund policy. Prices, payment attempts and dates are not visual tokens or approved service policy.

### Associated bins, identification and independent handovers — 33–35

Assigned original and optional temporary bins use the approved coloured Medium product artwork in charcoal selectable rows. Type, synthetic ID, present status and company ownership remain native text. Details separates identity, custody, location, identification and service history; the QR card has a clear ID-only label. QR artwork is configured only for DMP-M01 and TMP-M01. An unconfigured second original DMP-M02 hides the entire QR/identification region instead of showing another bin's code. Identification confers no collection, custody or handover completion authority.

Bin return uses plain labelled original-bin washing, appointment and return facts, a quiet divider, then separate temporary-bin retrieval facts. Company-recorded original return and temporary retrieval can finish independently; completion of both has no stale outstanding-return header. Failed, rescheduled, partial and return-owed-without-another-booking fixtures remain distinct. The temporary fee's rubbish inclusion stays next to retrieval and does not add a second waste collection charge. Customer actions inspect or report a problem; external reviewer event fixtures stay outside phone UI.

### Service inbox — 36

Notifications use chronological plain divided rows, native subject/detail/time labels and a small unread marker. All/Unread filtering and per-notice read state preserve the same source records; opening a notice sheet leads to its matching plan, payment, bin or return record. Mark all as read disappears once there is nothing to mark. Permission-disabled information leads to a system-settings boundary rather than imitating an OS permission dialog. Empty, loading and recovery remain task states; internal driver assignment and dispatch never appear in the customer inbox.

### Account and preferences — 37–38

Account starts with useful name, email, phone and household/business context, followed by an Edit contact details action. Services and Support & preferences use plain divided rows; no decorative profile card or repeated logo is added. Business/site context is conditional, as is the authorised Driver workspace entry. Editing, unsaved changes, save failure and email re-verification have focused sheets and retain entered fixture values. The 43–45 extension connects Privacy/service information and deletion to their authorised Customer destinations.

Preferences separates Device notifications from App notifications. Its monochrome On/Off switch components use a 72 × 48 target, a 56 × 32 track and a 24-point thumb; collection, service, payment and renewal preferences do not grant device permission. Denied permission retains booking and in-app service access. Open device settings is an external Android/iOS boundary. Reduced motion is an app preference with device-setting context; text size remains platform managed. Saved and failed changes use concise nearby feedback.

### Help and traceable issues — 39–42

Help places Report an issue and View my issues before a practical divided topic list. The support channel is genuinely unconfigured: its review boundary exposes that gap and invents no telephone number, address, hours or response promise. Report an issue uses visible labels for concern, category, related record and description, retained contextual facts and a fixed Submit issue action. Validation and failed submission preserve the draft. Input-fixture and response-fixture boundaries demonstrate synthetic entry; they are not native editable controls, an OS keyboard, a sent support request or a backend record. No pickup media is recreated and no attachment/retention policy is introduced.

My issues uses compact divided records with reference, category, related booking/bin, submitted date, status and a next action when relevant. Issue details preserves the selected issue identity, original report and customer-visible updates, separating those groups with quiet rules. Open, being reviewed, awaiting information, recovery scheduled and resolved remain distinct; status meaning is readable without colour. The selected report must supply its own related context and information request rather than inheriting another report's original-bin text. For DMP-M01, physical return remains owed after washing and scheduling; only the separate later physical-handback fixture resolves that return case. Temporary-bin retrieval and its included rubbish remain independent. These are mock records, not policy, compensation, dispatch details or service-time guarantees.

### Privacy information and deletion requests — 43–45

The information centre uses eight plain divided entries, including support, with seven draft document readers. Reader sections use the existing purpose, section and body hierarchy; legal-draft labels remain functional disclosures. Pickup photos/videos follow the confirmed pickup-completion deletion rule, separately from service, payment and company-bin records. No retention period or final legal policy is established by this copy.

Delete account separates account identity from applicable subscription, bin and original-return facts. The request action remains available while those services need coordination; no automatic deletion blocker is introduced. General confirmation wording also fits the no-outstanding-services fixture. Dual-role access has its own conditional context without deciding the unresolved identity policy.

AC-09 separates identity confirmation, final request submission, pending and recoverable failure. Cancel remains available before submission; the pending sheet presents one disabled Submitting control without a second Cancel or duplicate progress sentence. Request status uses readable status, reference/date and the matching service scenario. Reopening an already-submitted request preserves that reference and scenario rather than producing a second request. Receipt is distinct from completed deletion; the simulated completed outcome concerns account access and does not claim every record was erased. These are prototype distinctions, not provider, retention or backend guarantees.

### Navigation

Back controls use labelled native intent and adequate targets. Empty Customer Home has Home, Bookings, Plans and Account tabs; the selected Home tab has an icon, text and a light marker. M2 connects Welcome/registration sign-in entries to 07 and Home booking to profile completion when needed, then authorised locations and 12. The 25–30 extension preserves compatible Details receipt/washing/amendment links and connects Plans into configuration and four-date review. Back retains still-valid selections. Receipt sharing, provider checkout and unresolved-policy handling remain explicit external boundaries. The 31–36 extension connects subscription, manual renewal, bins, original return and notifications. The 37–42 extension adds Account/preferences/support/report/list/details and compatible earlier Customer links. The 43–45 extension adds draft information readers and the deletion-request journey; information Back returns to its Account or Preferences source. Later roles and the future public deletion entry remain held. Authorised-staff sign-in reuses shared verification but denies workspace access by default; only an explicitly selected reviewer fixture can reach the wide held-Driver boundary. It grants no real role.

### Character and verification result

The shaded [unbranded character PNG](design/assets/dumpit-verification-character-unbranded-v1.png) is a clean edited derivative used in M1 native artwork instances and foreground bin slices. The [original branded PNG](design/assets/dumpit-verification-character-v2.png) remains preserved. The character, bin, lighting and monochrome style are retained. The rubbish bag and success check are separately editable native layers; the entire illustration is not vector artwork.

The proposed smart-animate storyboard releases the bag, moves it into the bin behind the foreground lip, reveals a green check and proceeds to Home. The reduced-motion result skips the drop and offers **Open Home**. An artwork-unavailable result retains readable success feedback and that action. Verification confirms email only; it creates no booking or paid plan.

## Do's and Don'ts

### Do:

- **Do** reuse the actual M1 components and the owner's reference language while refining this checkpoint.
- **Do** use spacing and hierarchy to make the next task evident.
- **Do** retain entered values and pair errors with specific recovery copy.
- **Do** preserve a static success path and annotate future native accessibility behaviour honestly.

### Don't:

- **Don't** present the 43–45 batch or these extracted tokens as owner approval or complete Customer acceptance.
- **Don't** promote one-off splash/illustration geometry into a rule for every screen.
- **Don't** turn static examples into service prices, subscriptions, permission grants or approved O1–O8 policy.
- **Don't** treat preserved legacy Inter styles, Driver/Admin samples or unused old components as the corrected M1 system.
- **Don't** claim native runtime, keyboard, screen-reader, OS permission or Dynamic Type tests from PNG inspection.
- **Don't** canonize prototype catalogue prices, load scores, quantity limits, return dates or review-boundary geometry as visual-system tokens or approved business policy.

### M2 v0.2 service context refinement

The owner corrected the example hierarchy to Community **Spintex**, Subarea **Baatsona**. Display **Spintex / Baatsona** in the combined selector, eligible recovery draft and booking/service summaries. Baatsona Road and Market Lane remain address details. The schematic map uses Baatsona, with an Outside marker for blocked coverage fixtures; unsupported Sector B/C names are not configured options.

Where pay-as-you-go is the only eligible service, use a charcoal information row with a quiet divider outline, no radio and no interaction. Keep the existing Collection heading, location/Change and Choose bins actions. Multiple eligible included-plan/additional-service choices retain radios and their existing policy annotations. No new palette, type or spacing system is introduced. The v0.2 native record is [observed-system.json](design/automation/mobile-m2-v02/observed-system.json).


The preceding 19–24 refinement v0.2 preserves the palette, Poppins and existing component primitives. Local grouping uses4/8 within related content,16 in media/actions,24 between Review sections,32 between Details stages and32 final scroll padding. Media uses96-point thumbnails,136-point normal cards and176-point enlarged cards; empty media has one inline Skip action. Payment actions sit with the amount/provider. Full-scroll studies are review audits, not initial phone viewports. Receipt is secondary; Report an issue is tertiary. Prototype-only disclosures stay outside phone content. Native/runtime and complete Customer acceptance remain unestablished.


### Historical checkpoint: Customer 19–24 v0.3 — focused layout refinement, 18 November 2026

The existing near-black/Poppins system is preserved. Review ends with aligned charge rows, a quiet divider and an emphasised Total payable within its scrolling content; the contained fixed total/action remains available. Payment uses the existing amount/provider/status stack immediately above a fixed two-action region, with a 16-point gap between actions and 36-point bottom safe-area allowance. History uses a date-led, full-entry target with a secondary location, findable reference and stronger collection status; washing and return stay separate. Details uses the existing 24-point section token and 48-point final scroll inset; the standard receipt action is entirely visible before the system gesture area. Enlarged receipt controls reserve 80 points. No new decorative cards, palette, illustration or business policy. The primary 19 and 22 layouts remain unchanged. Author annotations clear both each other and FigCraft’s automatic frame titles.

The full-scroll and compact/enlarged exports are editable layout studies; they do not establish OS text-scaling, keyboard or screen-reader behaviour. The actual GH₵42 FigCraft journey, whole booking-entry target, historical receipt boundary and seeded media-error recovery are recorded in design/M2-19-24-review.md. The owner accepted 19–24 v0.3 after its two final export checks passed. At that historical checkpoint Customer 25–30 awaited visual review and frame 31 onward remained held. Subsequent owner decisions approved 25–30 v0.2 and 31–36 v0.2; current scope is recorded in Overview. The active extension preserves these preceding visual decisions rather than replacing the global system.

### Historical checkpoint: Customer 25–30 v0.2 — targeted refinement, 18 November 2026

At the refinement checkpoint the overall direction was accepted and final approval was pending; the owner subsequently approved 25–30 v0.2 visual direction on 18 November 2026. Payment details groups status/provider/date and transaction reference before unchanged charge rows/strong total. No green receipt stroke is present. Bin washing says Waste collected and leaves washing/custody/return separate. A positive amendment difference uses Continue to payment and the existing checked-success gate; Back retains the draft, while explicit cancellation is labelled concisely.

Configuration places the bin choices immediately after the location, then weekday, waste and washing. This local ordering exposes the full Medium card initially on the normal phone without shrinking the approved 148-point cards (184 enlarged) or 48-point stepper targets. The clipped viewport ends 14 points before the fixed subtotal; end inset is 64 normal/compact and 80 enlarged. Complete Large controls are available by scrolling. These are local content arrangements, not a replacement global spacing system.

Four-date examples use 5, 12, 19 and 26 February 2027; washing/return fixtures and O1 alternatives are updated consistently. Dates/rates are illustrative; holiday availability, weekly terms, billing/renewal and O1–O8 are unapproved. Weekly remains intended launch scope. Actual FigCraft playback and authored compact/enlarged inspection are recorded in the current review; no OS/runtime/provider certification is claimed. Earlier finish-review disposition belongs to v0.1, not automatic final approval of this revision.


<!-- Owner scope update, 18 November 2026; current observed extension documented above. -->
The owner accepted Customer 37–42 v0.2 visual direction for progression on 18 November 2026 and authorised exactly 43/AC-07, 44/AC-08, 45/AC-10 and associated AC-09 variants. The active document is design/DumpIt-mobile-M4-43-45-v0.1.figcraft, pending owner visual review. Preserve all earlier files/assets and stop after 45. Driver, Admin, public web construction, coded frontends and backend remain held. Counts remain 60 main screens and 22 additional sheet/dialog families. This prototype-only decision does not accept the complete Customer experience or establish native-device, accessibility, provider or backend test results.


### Customer31–36 v0.2 — focused owner correction

The owner approved v0.2 prototype visuals on 18 November 2026, superseding this checkpoint's earlier final-approval-pending status. The normative palette, Poppins and components remain preserved. The31 identity uses8-point gaps and places the concise bin/waste/Friday summary before its dates. Main32 uses16-point content gaps and96-point scroll end inset,112enlarged; awaiting dates has a secondary review action and no payment. The separate ready fixture requires reviewing four explicit proposed dates and total before payment. Main34 uses16-point group gaps, an unchanged120-point bin illustration inside a128-point identity region, and96/112 end insets. No font/control shrink was used. Settings moves to the36 top utility position; mark-all uses the inherited text-action component, and default count/markers agree. Shared26 now has the same February-ready record; historical progress scenes are explicitly separate. All O1–O8 remain open. See design/M3-31-36-review.md for actual static/FigCraft checks; no new independent finish-review verdict is claimed for this targeted polish revision.


### Historical M4 v0.1 finish disposition

Independent final verdict: **ship**; four material findings resolved in reviewed recaptures. This is an internal finish review, not owner visual approval. See design/automation/mobile-m4-37-42/finish-review.md and M4-37-42-review.md. Both role handoffs used installed4.0.4 degraded role definitions in fresh agents. The96 canonical PNGs supersede initial layout studies archived under automation; no runtime acceptance is claimed.


## M4 v0.2 — scroll and fixed-footer rule

Preserve Poppins, the approved palette, plain rows, group order and existing control sizes. Normal/compact content starts at152; enlarged at164. Scroll viewport is fixed-height, clipped and vertical; its content column hugs height. For fixed navigation, scroll bottom = navigation top −24. For a fixed primary action, scroll bottom = action top −24. Navigation remains76 high with36 bottom reserve; normal/large actions56/64 with36 bottom reserve. Screens without fixed controls end at height −36. Content end padding is112 normal/compact and128 enlarged. A matching canvas band separates scrolling content from fixed controls; the gesture region remains clear. More content increases scroll range, never the viewport or footer position. Future native implementation must derive these boundaries from actual safe-area and IME insets; prototype coordinates are not native-runtime validation.

Issue Details renders the whole next-action group and its divider only when meaningful action/instructions exist; none means no empty heading. Remove the extra received-event timestamp, keeping submitted date and current-update time. Issue lists retain five meaningful filters behind a quiet Filter utility and current-selection text. Ten-item and longer-update fixtures are supplemental sample cases, with original return still owed. Full-scroll previews are supplementary expanded documents, not initial phone viewports.

37–42 v0.2 was accepted for progression on 18 November 2026; its former approval-pending and frame-43 hold wording is historical. Prior v0.1 independent ship verdict applies to v0.1 only. The active 43–45 v0.1 batch awaits owner review; later roles, public web and implementation remain held. See design/M4-37-42-review.md.

### Driver M5 46–51 v0.1 — scoped observed extension, 20 November 2026

The [M5 observed system](design/M5-46-51-observed-system.md) records the saved Driver46–51 component, layout and state evidence. It preserves the accepted palette, Poppins and Customer guidance. Driver task panels, assigned-stop order, separate identity/recorded/serviced outcomes, persistent offline context and fixed-action scroll clearance are scoped observations, not replacement global tokens. Compact/enlarged and Android studies remain editable prototype evidence, not native-runtime or accessibility certification.

The independent finish-review disposition is **ship** for presentation; Driver46–51 still awaits owner visual approval. Shared/Customer01–45 is owner accepted.52–60, Admin, public web construction, coded frontends and backend remain held. The stale global Impeccable sidecar is preserved; this addendum does not perform unrequested project-wide metadata repair.

## Super Admin web foundation — owner reference, proposed tokens

20 November2026. **Planning only; no Admin screen has been created by this task.** Authority: owner attachment `24053957-2cf2-4925-85a5-f972743b6ff8/Pasted text.txt`. The owner has accepted both mobile prototype stages and supplied a distinct Admin reference. The [75-screen,14-batch proposal](docs/DumpIt-Admin-Screen-Register-v0.1.md) requires approval before drawing. This section owns Admin appearance; the YAML frontmatter above and `.impeccable/design.json` continue to describe the preserved mobile prototype. Do not apply their green success token, mobile card sizes or Poppins scale automatically to Admin.

**Design read:** a desktop operations console for the company owner and authorised office staff, using a restrained monochrome enterprise interface. Operate mode: finding records, resolving exceptions and recording accountable actions take priority over decoration.

### Reference located and inspected

Actual file: [Dumpiit Waste Services Dashboard.png](design/references/Dumpiit%20Waste%20Services%20Dashboard.png), **1672×941 pixels**; SHA-256 `b37663fa39c367d174076caf527ea785a319cd59bcad1ef5f134b29206095397`. Opened the original local image. This is the approved appearance reference, not a source of Dumpiit customer records, operating statistics or financial results.

The following are visual observations and approximate raster bounds, measured against this image's pixel grid. Anti-aliasing/soft shading makes edges approximate; these are not recovered CSS or FigCraft tokens. The exact font, weights and colour values cannot be identified reliably from the raster.

| Area | Observed characteristic / approximate bounds |
|---|---|
| Sidebar | Left rail runs from x0 to about278, roughly16.6% of image width. Dark charcoal, grouped headings/dividers and labelled monochrome icons. Dashboard active state is a lighter grey rounded row, not green. |
| Main region | Begins near x279. Content aligns near x309, ending around1646: about30px inset left and26px right at this image size. Broad content uses the available width. |
| Header | Divider near y74; search near x312,y16, about682×41. Notification/account controls sit to the right. Sidebar branding occupies its own upper block. |
| Hierarchy | Large bold page heading near y102; medium section headings; smaller regular labels; strongly emphasised KPI values. Actual font family and numeric point sizes are unknown. |
| Rhythm | Many neighbouring panels are separated by approximately16–20px; panel interiors have roughly18–28px clearance. Main section left edges align. |
| Summary row | Five bounded summary tiles, near y187–303, about255–264px wide. Icons support labels and values. Five is an observed composition, not a mandatory count for every page. |
| Main grid | Chart band near y326–582: a dominant roughly656px panel, then two roughly318/328px panels. Lower financial panel is about879px beside a roughly440px action panel. Unequal widths reflect information priority. |
| Shapes | Subtle one-pixel-looking outlines and modest rounded corners; apparent panel radius around14–18 raster pixels. Soft shading exists in the image; the owner's explicit ban on gradients/glow governs the actual Admin design. |
| Charts | White/light-grey and mid-grey series, quiet grid, nearby labels/legends. Values and dates are illustrative. Multiple grey tones alone are insufficient for accessible series identification. |
| Buttons | Compact header controls and larger quick-action cells. The image does not establish a universal control height or hover/focus behaviour. |
| Tables | **No substantial data table is shown.** Table row height, sorting, pagination, selection, keyboard handling and responsive columns must be proposed and reviewed, not claimed as extracted. |

Adaptation: use a purpose heading such as **Dashboard**, not the reference greeting or its introductory sentence. Keep the date/filter because it changes the data. Do not copy its figures, dates, generic activity percentages, names or currency lettering. Use **GH₵**, Ghana service context and **Spintex / Baatsona** in fixtures. Washing, collection and returns can overlap: do not put them into a parts-of-whole doughnut without a valid, explicitly disjoint denominator.

### Proposed Admin tokens — pending visual review

These are design proposals selected from the observed proportions, readability needs and installed guidance. They are not measurements asserted to exist in the image and are not approved implementation dependencies.

| Category | Proposal |
|---|---|
| Canvas / sidebar | `admin.canvas #080808`; `admin.sidebar #141414`. Flat surfaces, no gradients, glow or decorative shadow. |
| Panels / raised / hover | `admin.surface #121212`; `admin.raised #1C1C1C`; `admin.hover #262626`; `admin.selected #3D3D3D`. |
| Text | `admin.text #F5F5F5`; `admin.secondary #B8B8B8`; `admin.muted #969696`. Disabled presentation is distinct from read-only historical information. Essential information must remain readable. |
| Boundaries / focus | Decorative divider `#303030`; operable field outlines `#737373`; visible focus `#FFFFFF`, proposed2px plus2px offset. A faint divider is not the only identifier of a control. |
| Actions / statuses | Primary white fill with near-black label; secondary charcoal/outline; tertiary text. Success, warning, failure and destructive actions use explicit words/icons and appropriate confirmation, **without introducing green/red theme tokens**. Selected navigation uses grey fill and white text. |
| Charts | White `#F5F5F5`, light grey `#B8B8B8`, mid-grey `#8F8F8F`; distinguish series with dash/shape/direct labels as well as tone. Grid is subdued. No green charts or decorative curves/3D. |
| Font | **Segoe UI proposed for Admin**, locally present on this Windows laptop; the reference font is unidentified. Use one neutral sans family for headings, labels, tables and numbers. Future web system-font fallback needs browser review; no font package/download is authorised here. Mobile remains Poppins. |
| Type scale | Page28/36 semibold; section20/28 semibold; KPI28/36 semibold; body/form16/24; dense table/nav14/20; metadata/chart tick12/18 minimum. Weights400/500/600/700. Fixed scale, no marketing display headlines or fluid giant type. |
| Numeric presentation | Right-align financial/quantity columns, align decimals and currency consistently, tabular numerals where supported. Use GH₵ with two decimal places in records; litres and quantities retain their units. No precision invented for unrecorded consumption or incomplete profit. |
| Spacing |4px base;8/12 within controls,16 between related items,24 between groups,32 page gutter/major sections. Card padding20–24. Do not add redundant nested cards. |
| Shell | First review canvas1440×900, plus reference-width1672 study. Expanded sidebar240; top bar64; main gutters32; maximum readable workspace1600, with wide operational tables allowed. Search40 high and roughly480–640 wide when space permits. |
| Grid |12 logical columns,24 gutters for main sections; optional16 gap within compact KPI strip. Use hierarchy such as6/3/3 or8/4, not identical oversized cards everywhere. Five KPI tiles only when labels and meaning fit. |
| Components | Standard button/field40 high; compact table toolbar36; touch/tablet hit area44 where practical. Table header44 and typical row48 minimum, growing for wrapped information. Icon action target32 on desktop; touch equivalent44. Proposed web dimensions, not mobile pt/dp rules. |
| Radius / icon | Controls8; panels12; drawers/dialogs12. One restrained outline icon family, consistent visual size20 and stroke. Icons require labels/tooltips available to keyboard users; no decorative emoji or fabricated logo. |
| Overlay | Typical detail/form drawer480–640 wide, with labelled close and independent scroll; full-width at narrow sizes. Confirmation dialog440–560, focused on one decision. Long multi-line editors/import review are full screens. |

**No green theme:** no green navigation, cards, charts, badges or buttons. Keep existing approved mobile artwork and logo assets unchanged. The supplied official logo contains green, while the Admin raster shows different white lettering; the owner must settle Admin logo treatment before a branded shell is finalised. Reserve the slot; do not redraw, recolour or retype a facsimile, and do not use reference lettering as a replacement asset. Its green is never a theme token.

### Navigation, tables, forms and narrower layouts

Sidebar groups: **Operations, Services, People & resources, Finance, Inventory & fuel, Administration**; Dashboard is a standalone destination. Within groups, show module workspaces, not75 flat links. Detail screens sit under their parent list. Groups can collapse, active ancestry remains visible, and the navigation scrolls without overlapping its fixed branding/account regions. Settings is not a dumping ground for daily operational work. Global search presents permission-scoped results in an overlay with entity type/reference; it is not an extra primary screen or a public customer search.

Use substantial tables for bookings, dispatch, money, salaries, stock and fuel: clear column headers, search, explicit filters, sortable fields, result count, pagination and row actions. Preserve filter/page/scroll on detail Back. Row click and a labelled link may open detail; checkbox and menu actions must not accidentally navigate. Persistent multi-select and the exact affected set appear in bulk-action review. Financial amounts align right; do not sum different currencies/units, reset an unmatched balance to zero or truncate essential references without a full-value disclosure. Ordered, received, issued, paid and consumed are different columns/statuses.

Forms have visible labels, units, required indicators, field feedback and a linked error summary when needed. Read-only snapshots remain selectable/readable. Save is submitting until the mock result arrives; failure keeps values and offers retry. Dirty dismissal supports Keep editing/Discard. Reassignment, publish, refund, write-off and access changes show consequences and actor/reason; no approval threshold or second approver is invented. A forbidden action explains the boundary, without offering a role grant to bypass it.

At≥1280 use the expanded sidebar. Around1024–1279 a72px rail with keyboard-accessible labels may reclaim space; below1024 use a labelled navigation drawer. Review1024 and768 widths; critical390-width fallback must remain operable without shrinking text. Toolbars wrap; long drawers become full-width; charts stack; key columns remain visible with a clearly bounded horizontally scrollable table/column chooser. Do not turn every table into cards. Stacked record presentation is appropriate only where it preserves comparison. No whole-page horizontal overflow. Future200% browser zoom/focus and real responsive behaviour require frontend testing.

Plan keyboard operation, skip-to-content, visible focus, semantic headings/tables, non-hover-only menus/tooltips, focus containment/return for dialogs, and keyboard/pointer alternatives to stop dragging. Charts have units, period/basis, direct labels, text/table alternatives and recoverable no-data/load-failure states. Aim for readable text/controls and accessibility contrast targets; no compliance certification follows from this planning document. No ornamental animation; later short transitions convey state and respect reduced motion.

### Meaning and review contract

Dashboard counters link to filtered source records with identical period and status definitions. Collection-complete counts must not close washing/returns. Internal driver assignment stays Admin/authorised-Driver only. Accepted price snapshots are immutable; pricing configuration is automatic, with drafts/effective dates and an explicit preview. The described monthly package has exactly four collections, without invented weekly quotas, billing anchors or fifth-weekday fees.

Financial presentation separates **cash received, earned revenue, costs, assets/liabilities and provisional profit**. Missing/unapproved O7 basis is labelled, not replaced by a plausible total. Paystack success, refunds, fees and settlements remain separate records. Salary payment settles the obligation once. Office fuel bought, issued, remaining and actually consumed are distinct; quantities are measured litres. Counts/stock differences are not automatic theft/deductions. Temporary-bin rubbish is included in the existing fee; collection, washing, original return and temporary retrieval remain independently tracked.

Source fixtures and system-monitor states must agree with the accepted mobile scenarios. Pickup media remains unavailable after accepted completion; Admin can inspect deletion failures and safe retry status, never restore a completed-job gallery. Day/route close leaves unserved work and custody obligations open. O1–O8 and legal/identity/retention decisions remain unresolved.

Each future batch is reviewed for reference fidelity, purpose-only copy, desktop/narrow layouts, tables/forms/keyboard intent, all required states and linked business scenarios. First approve the register; then author the first batch through existing FigCraft MCP, inspect actual renders and playback, save/export only needed evidence, and obtain batch approval. Nothing here claims FigCraft screens, frontend behaviour, access enforcement, accounting or provider effects have been built or tested.

### Installed guidance used for this plan

- `ui-ux-pro-max`, no declared version: `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`, relevant `references/quick-reference.md` sections1/5/8/9/10. Applied information hierarchy, labelled/recoverable forms, keyboard/focus, table/chart alternatives and navigation preservation. Its local search was attempted through Python and the py fallback; both installed Windows aliases were inaccessible. This plan uses the actual static guidance, not a fabricated search match; no Python/package installation was attempted.
- `design-taste-frontend`, no declared version: `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`, brief inference, typography/spacing and preservation guidance. The definition explicitly excludes dashboards/data tables/multi-step product UI; only reference-first visual restraint and alignment principles apply. Its landing-page layouts, motion/density defaults and suggested packages do not govern Admin.
- `impeccable`4.10.0: `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`, planning `reference/shape.md`, authority in `reference/new-work.md` and `reference/operate.md`. Applied task-led composition, one-family hierarchy, semantic states, consistency and no decorative motion. The owner's detailed brief settles purpose/direction; this planning document is the reviewable proposal. No overlapping audits, detector, new-world roll or implementation/finish pass was run.
