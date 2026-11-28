---
name: DumpIt mobile prototype
description: Observed mobile prototype system through Customer 45; 37–42 v0.2 accepted for progression; 43–45 v0.1 awaits owner visual review.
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

## Overview

**Status: Customer 37–42 v0.2 visual direction accepted for progression on 18 November 2026; exactly 43–45 v0.1 awaits owner visual review.** M1 v0.4, M2 07–12 v0.2, 13–18 v0.4, 19–24 v0.3, 25–30 v0.2, [31–36 v0.2](design/DumpIt-mobile-M3-31-36-v0.2.figcraft) and [37–42 v0.2](design/DumpIt-mobile-M4-37-42-v0.2.figcraft) remain preserved visual authorities. The active native artifact is [43–45 v0.1](design/DumpIt-mobile-M4-43-45-v0.1.figcraft): Privacy & Service Information, Account Deletion and Deletion Request Status, with the associated AC-09 confirmation/identity-verification sheet and variants. Stop after 45. Driver, Admin, public web construction, coded frontends and backend remain held. Counts remain 60 main screens /22 additional sheet-dialog families. Legal copy, retention, dual-role identity handling, service coordination and O1–O8 remain unresolved. No complete Customer, native-device, accessibility, provider or backend acceptance is implied.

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
