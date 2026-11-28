# M2 review — Shared/Customer frames 07–12

Updated: 17 November 2026 (UTC). **Corrected v0.2 visible direction approved by the owner on 17 November 2026.**

The owner approved only the visible M1 v0.4 six-screen direction and authorised this six-primary-frame extension with necessary sheets/states. That decision does not certify runtime, accessibility or interaction tests and is not acceptance of the complete Customer experience. The [owner brief](../docs/DumpIt-mobile-design-order.md), [decisions](../docs/DumpIt-decisions.md) and [M1 history](M1-review.md) remain authoritative. M1 v0.4 is preserved as the visual reference.

The latest owner request authorises only Customer frames 13–18 plus BK-07 and required states. This approval does not establish native-runtime, OS-keyboard, screen-reader or complete Customer acceptance. See [the next batch review](M2-13-18-review.md).

## v0.2 targeted owner corrections — 17 November 2026

**Reference revision: v0.2. Its visible direction is now owner-approved; the original delivery record below is historical.** v0.1, M1 v0.4 and original assets/exports are preserved. The established Poppins, black/charcoal/white direction and restrained success green are unchanged.

| Correction | Applied result |
|---|---|
| Community/subarea hierarchy | Combined values, manual forms, recovery drafts and service summaries now read **Spintex / Baatsona**. Community picker says Spintex; subarea picker offers Baatsona. Unsupported Sector B/C fixture options and map labels are removed from active M2 data. Road addresses remain intact. |
| Coverage context | The selected area remains Spintex / Baatsona when a fixture pin is outside it; the map marker and meaningful mismatch/outside feedback identify the problem. Selecting a subarea cannot silently clear contradictory coverage. |
| Screen 12 copy | Removed **Price not calculated yet** from all relevant visible and hidden variants. Added no replacement sentence, zero price or invented amount. |
| Service representation | Pay-as-you-go is a noninteractive summary where it is the sole eligible option. Included-plan/additional-service variants still have two eligible choice controls; disabled entitlement information remains meaningful. Existing O3 annotations and the exactly-four monthly rule are preserved. |
| Retained form/location state | Home and Shop retain their own address/method through switching. Filled Home no longer returns to an empty address; Shop's removed single-option radio can no longer route to Home. Coverage-blocked manual derivatives keep the address and disabled Save. |
| Preserved useful data | Entered example email values, Home/Shop road addresses, business/contact data, draft-restored state, coverage feedback, validation and recovery actions remain. No global sample-data cleanup was performed. |

The six primary IDs/roots are unchanged. Four additional manual coverage states are Home mismatch **4685**, Home outside **4722**, Shop mismatch **4759**, Shop outside **4796**; an enlarged pay-as-you-go summary study is **4833**. These are states/studies, not extra main screens. Current count: **79 screen/study frames = 6 main + 57 state + 6 compact + 7 enlarged + 3 keyboard studies**, plus 14 sheet variants and 4 outside-phone boundaries. No later main screen was created.

**Static inspection:** reviewed the exported six-screen overview and affected location/recovery/service states, compact recovery/pickup, enlarged manual address/pay-as-you-go, picker and blocked manual state. Corrected labels, summaries and controls fit without observed clipping or displaced primary actions in this bounded pass. Inspected the native graph for retained context and valid destinations. All 33 pre-existing native text nodes containing example email values are unchanged. Save/reopen succeeded with a clean document, 10 pages, 4,816 nodes, 60 styles and 3 embedded images; fresh exports came from the reopened revision. [Audit](automation/mobile-m2-v02/final-audit.json) reports no missing/colliding exports or missing native interaction destinations. All 132 preserved files and all existing M1/held-page nodes are unchanged.

**FigCraft playback actually observed:** Shop edit → manual → map → manual retains 8 Market Lane; Back retains Shop selection and Use this location reaches Shop/Mensah Stores in frame 12. Change → Home reaches 22 Baatsona Road. Home edit → manual → map → manual retains that address. Recovery → mock send/preset paste/verify restores the eligible Home/pay-as-you-go draft with Spintex / Baatsona, without a registration celebration. Choose bins reaches the wide frame-13 boundary. [Playback observations](automation/mobile-m2-v02/playback-observations.json) distinguish these paths from coverage branches inspected only as static scenes/native interactions; not every branch was click-replayed.

**Not performed:** native/frontend-runtime, real OS-keyboard/clipboard/autofill, screen-reader/accessibility-tree, real OS permission/location services, authentication/email/provider/backend/payment/booking tests. Static enlarged studies are not a Dynamic Type test. No fresh independent finish-review agent was run for this focused correction; the v0.1 disposition recorded below is historical.

Applicable installed guidance was read again: Taste's preservation/alignment principles retain the existing visual grammar; UI UX Pro Max's mobile labels, state retention, controls and compact/enlarged guidance distinguish information from selection; Impeccable 4.0.4 **clarify**, **craft-floor** and **polish** guidance removes redundant copy and checks the complete affected path without replacing useful values. Exact installed names/locations remain listed below. Its context loader was not rerun in the same session; code/web detectors remain inapplicable to this native artifact.

**Remaining:** owner visual review is pending; no known unresolved correction from this bounded static/playback pass. Coverage branches not fully click-played and all native/runtime/accessibility obligations remain unverified. O1–O8 remain unresolved. Frame 13 onward, Driver, Admin and implementation/integration remain held.

## Artifact and six primary previews

Editable native revision: [DumpIt-mobile-M2-07-12-v0.2.figcraft](DumpIt-mobile-M2-07-12-v0.2.figcraft). [Numbered six-screen overview](exports/mobile-M2-07-12-v0.2/M2-07-12-six-screen-overview.png).

| Order / inventory ID | Purpose heading | Native root | Preview |
|---|---|---:|---|
| 07 / SH-03 | Sign in | 1553 | [PNG](exports/mobile-M2-07-12-v0.2/07-sh-03.png) |
| 08 / SH-06 | Session expired | 1577 | [PNG](exports/mobile-M2-07-12-v0.2/08-sh-06.png) |
| 09 / CU-07 | Your profile | 1602 | [PNG](exports/mobile-M2-07-12-v0.2/09-cu-07.png) |
| 10 / CU-03 | Saved locations | 1635 | [PNG](exports/mobile-M2-07-12-v0.2/10-cu-03.png) |
| 11 / CU-04 | Pickup location | 1678 | [PNG](exports/mobile-M2-07-12-v0.2/11-cu-04.png) |
| 12 / BK-01 | Start a pickup | 1728 | [PNG](exports/mobile-M2-07-12-v0.2/12-bk-01.png) |

SH-03 intentionally has separate numbered Registration (03) and Sign-in (07) frames. Shared designs are counted once across the mobile app. The programme still owes **60 primary mobile designs (7 Shared + 38 Customer + 15 Driver), 22 sheet families and required state variants**. This batch adds six primary designs; sheets, state scenes, studies, reused M1 frames and review boundaries are different counts.

The authoritative [screen/layer/export register](automation/mobile-m2-v02/screen-ids.json) records **79 screen/study frames: six main, 57 state, six compact, seven enlarged and three keyboard studies**. It separately records **14 sheet instances/variants and four outside-phone review boundaries**. These counts do not declare 14 of the 22 sheet families complete. [Primary](mobile-design-register.csv) and [sheet](mobile-sheet-register.csv) ledgers retain outstanding obligations and acceptance gates.

## State and sheet coverage

| Frame | Recorded static coverage |
|---|---|
| 07 | Empty/filled email; required/invalid; sending/failure; staff empty/filled/sending/required; staff not-authorised result; explicit authorised reviewer fixture. Reuses M1 code, wrong/expired code, send/retry and verification scenes. |
| 08 | Expired and interrupted access; saved eligible pickup context; empty/invalid email; sending/failure; leave-sign-in decision. |
| 09 | Empty, filled, partial, field errors, saving/failure, business fields; discard decision. Profile is requested from a task when needed. |
| 10 | Empty, one, multiple, Shop selected, no selection, loading/failure, removed/unavailable prior selection; choose-location sheet. |
| 11 | Map/manual address; entered/invalid address; ready/edit; checking/saving; outside coverage, coverage mismatch, permission denied, location unavailable, map unavailable; Shop edit/manual/denied/mismatch/outside variants preserve Shop context. |
| 12 | Pay-as-you-go, included monthly collection, proposed additional service, no entitlement, weekly context, restored draft, Shop and loading. Stops before frame 13. |

Every primary frame has a compact and enlarged study; frame 12 also has the added enlarged pay-as-you-go summary. See [compact overview](exports/mobile-M2-07-12-v0.2/M2-compact-overview.png), [enlarged overview](exports/mobile-M2-07-12-v0.2/M2-large-overview.png) and [keyboard-occlusion overview](exports/mobile-M2-07-12-v0.2/M2-keyboard-overview.png). The latter covers sign-in, profile and manual address; it reserves an external keyboard region and does not imitate a live OS keyboard. Standard frames are 390 × 844; compact studies are 375 × 667 with narrower gutters. Enlarged studies increase/reflow text, fields, segments and actions rather than merely change an annotation.

| Sheet / state | Inventory context | Native roots |
|---|---|---|
| Choose subarea / community | CU-04 | 3701 / 3715 |
| Location explanation | SH-08 | 3727 |
| Discard profile / location edits | SH-09 | 3740 / 3752 |
| Leave sign in | SH-06 | 3764 |
| Save location changes | CU-04 | 3777 |
| Choose location | CU-03 / CU-06 | 3790 |
| Contact & access: empty / filled / lower scroll / errors | CU-05 | 3804 / 3839 / 3876 / 3913 |
| Shop contact & access: filled / lower scroll | CU-05 | 4398 / 4434 |

The contact/access sheet has a native scroll viewport and separate lower-position evidence for contact name/phone, landmark and access details. The six additional enlarged reusable components and their actual IDs are in the [observed-system record](automation/mobile-m2-v02/observed-system.json).

## Flow and scope boundaries

Shared verification uses explicit prototype context: **0** new registration → existing celebration → Home; **1** returning customer → Home; **2** session recovery → eligible frame-12 draft; **3** staff → denied by default. Only an explicit review fixture sets the staff-authorised branch. Selecting Driver never grants permissions. New registration still reaches Home without a mandatory profile tour, plan, bin allocation or booking. Home booking requests profile details only when the fixture needs them.

Saved locations show only the synthetic customer's personal/business records. Home and Shop remain distinct through selection, editing, contact/access and fallback paths. Choosing Shop carries `8 Market Lane / Mensah Stores` to frame 12. The map is an editable schematic, not actual geography, GPS, a provider or coverage determination. Community/subarea and all eligibility results are fixtures.

The four wide reviewer-only boundaries are [13 / BK-02 bin selection](exports/mobile-M2-07-12-v0.2/review-boundaries/bins.png) (3951), [46 / DR-01 held Driver workspace](exports/mobile-M2-07-12-v0.2/review-boundaries/driver.png) (3957), [external OS permission](exports/mobile-M2-07-12-v0.2/review-boundaries/os.png) (3963) and [external settings](exports/mobile-M2-07-12-v0.2/review-boundaries/settings.png) (3973). These are annotations outside phone frames, not designed app destinations. No bin-selection screen or Driver workspace was built in this batch.

Frame 12 keeps service/payment context provisional: pay-as-you-go is not quoted; the described monthly package has exactly four collections on the selected available weekday; the additional-service treatment is explicitly an **O3 proposal**, not an approved charge. Weekly remains in launch scope without an invented quota. No billing cycle, fifth-weekday policy, renewal/deposit/refund arrangement or fee is established. **O1–O8 remain unresolved.** No booking, payment or completed collection is fabricated.

## Installed skills and concrete decisions

The actual [workouts reference](references/workouts-style-reference.jpg), [approved concept](references/approved-dumpit-concept.png) and approved M1 v0.4 direction were visually reviewed. Owner rules take precedence over generic defaults.

| Exact installed skill | Location / version | Application in this batch |
|---|---|---|
| `design-taste-frontend` | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no version declared | Reference-led typography, alignment, spacing and a consistent radius/palette grammar. The installed package excludes native/mobile and multi-step product UI; only compatible visual principles were retained. Its website composition, hover and generic palette defaults were not applied. |
| `ui-ux-pro-max` | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no version declared | Mobile `references/pro-rules.md`, forms/feedback/navigation and permission guidance informed visible labels, nearby recovery, stable loading controls, safe-area/keyboard studies, enlarged text, and touch targets. |
| `impeccable` | `C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md`; **4.0.4** | Operate-mode task composition; `craft-floor.md`, `ios.md` and `android.md`; critique/simplification and shipped fresh finish-review/documenter roles. The documenter read the shipped `agents/impeccable_documenter.toml` and `reference/document.md` to update the incumbent system from native evidence. |

The resulting system inherits Poppins, black/charcoal surfaces, white actions, quiet grey boundaries and restrained semantic green. It preserves 24-point standard/20-point compact gutters and visible labels. Forms have no filler illustration, repeated logo, automatic subtitle or promotion. The official supplied wordmark remains Splash-only; all six M2 primary screens use purpose headings. [DESIGN.md](../DESIGN.md) records reused primitives and the observed selection/sheet grammar.

Documentation adapts the code-oriented sidecar workflow to the actual native artifact: [observed-system.json](automation/mobile-m2-v02/observed-system.json) references native components and inspections. No HTML/CSS sidecar, website scaffold or binary/web detector was fabricated. Native-platform font/control guidance informs later implementation obligations; it does not override the owner's approved Poppins/Tabler static direction or certify platform conformance.

## Evidence, corrections and verification limits

The [final audit](automation/mobile-m2-v02/final-audit.json) records the working **Windows FigCraft 0.18.1 attached connection, port 7979**, successful save/reopen/rerender, and no missing or colliding preview export paths. The reopened document is clean (`dirty: false`) with 10 pages, 4,816 nodes, 60 styles and three embedded images. The six reopened primary frames were rerendered and visually inspected in [fresh numbered overview](exports/mobile-M2-07-12-v0.2/M2-07-12-six-screen-overview.png). No connection reinstall or settings rewrite was needed.

The 132 preservation-manifest files remain unchanged; the v0.1 evidence records the M1 native/checkpoint match and six matching M1 primary rerenders; the v0.2 audit additionally confirms M1 and held-page native nodes are unchanged. Existing historical Driver/Admin work remains held. Native interaction-destination audit found zero missing destinations within the M2 subtrees. Static inspection also found no leftover mobile branding in the M2 screens. These are artifact checks, not assertions about a running app.

| Observed finding | Correction and confirmation |
|---|---|
| Shop location fallback lost location context | Added retained-Shop manual, denied, mismatch and outside-coverage states, with Shop contact/access retained. Recaptured and inspected. |
| Multiple-location variants collided at one export path | Gave Shop-selected and no-selection distinct paths; final export audit reports no duplicates/missing files. |
| PRODUCT/DESIGN described stale approval scope | Updated current scope to M1 visible direction approved, M2 07–12 ready for review, later roles/implementation held. Historical M1 records remain historical. |

Earlier authoring corrections reflowed the clipped compact business-profile Save action, enlarged field/manual segment bounds, increased the dark checkbox's meaningful state contrast, and replaced profile/location/service loading data with neutral progress. Revised exports were inspected.

For v0.1, the shipped Impeccable finish reviewer completed its bounded fresh review with disposition **ship**: its three original findings above were resolved within the static/prototype scope. This means ready to present, not owner approval. The v0.1 documenter independently viewed its final six-screen overview, Shop permission-denied variant, enlarged manual-address study and both owner references while extracting the system; it did not conduct another comprehensive runtime review.

Historical v0.1 [FigCraft presenter playback](automation/mobile-m2-07-12/playback-observations.json), observed through Sky screenshots/clicks, covered returning filled sign-in → sending → shared email verification; preset paste/verify → checking → Home directly; Home booking → saved locations; Shop selection → frame 12 with Shop/Mensah Stores and no calculated price; Choose bins → wide frame-13 review boundary. The initial loading-context flash was corrected to neutral eligibility progress. Other branches were inspected as native stored interactions and static scenes; every branch was not click-played.

**Not run:** React Native or any frontend runtime; native accessibility tree/screen reader; real OS keyboard, paste/autofill, Dynamic Type or maximum system text setting; actual safe-area APIs; Android predictive Back/iOS edge swipe; actual OS permission/settings/location services; real email/authentication/staff authorisation; provider, database, payment, booking, deletion or collection actions; browser/DOM tests. Compact/enlarged/keyboard studies and prototype playback do not pass those tests. Light theme, landscape/tablet and full native adaptive behaviour are not certified by this dark phone prototype.

## Review gate and remaining work

Return the six primary frames and their state/sheet evidence for the owner's visual decision. Current status remains **Ready for owner review**, with no known unresolved finding from this bounded finish pass. The owner still needs to review M2; all required native/runtime/accessibility behaviour remains future frontend work. The complete Customer experience is not accepted.

Frames **13 onward**, Driver workspace, Super Admin/public companion design, frontend implementation and backend/provider integration remain outside this batch. Preserve held work. Continue Customer only within the next explicit authorised batch; obtain complete Customer acceptance before Driver, then Driver acceptance before Admin. The programme remains **all prototypes approved → all frontends implemented/accepted with mock data → business backend/provider integration**.
