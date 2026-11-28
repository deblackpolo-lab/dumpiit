# M2 review — Customer frames 13–18 and BK-07

Updated: 17 November 2026 (UTC). **Ready for owner visual review; this batch is not owner-approved.** M1 v0.4 and M2 07–12 v0.2 visible directions remain approved and preserved. The active scope is exactly six Customer primary frames, required states and the BK-07 temporary-bin sheet. Frame 19 onward, Driver, Admin, application implementation and backend integration remain held.

Editable native revision: [DumpIt-mobile-M2-13-18-v0.1.figcraft](DumpIt-mobile-M2-13-18-v0.1.figcraft). [Numbered six-screen overview](exports/mobile-M2-13-18-v0.1/M2-13-18-six-screen-overview.png). The [execution register](../docs/DumpIt-mobile-design-order.md), [decisions](../docs/DumpIt-decisions.md), [business rules](../docs/DumpIt-business-rules-v0.1.md) and latest owner request control.

## Six primary frames and exports

| Order / inventory ID | Purpose heading | Live native root | Individual preview |
|---|---|---:|---|
| 13 / BK-02 | Choose bins | 4882 | [PNG](exports/mobile-M2-13-18-v0.1/13-bk-02.png) |
| 14 / BK-03 | Waste contents | 4945 | [PNG](exports/mobile-M2-13-18-v0.1/14-bk-03.png) |
| 15 / BK-04 | Collection vehicle | 4992 | [PNG](exports/mobile-M2-13-18-v0.1/15-bk-04.png) |
| 16 / BK-05 | Collection date | 5033 | [PNG](exports/mobile-M2-13-18-v0.1/16-bk-05.png) |
| 17 / BK-06 | Bin washing | 5078 | [PNG](exports/mobile-M2-13-18-v0.1/17-bk-06.png) |
| 18 / BK-08 | Return appointment | 5144 | [PNG](exports/mobile-M2-13-18-v0.1/18-bk-08.png) |

The live primary roots retain bindings and interactions. Individual main previews and the numbered overview use editable, frozen staged copies **7816 / 7879 / 7926 / 7967 / 8012 / 8081**, with bindings/interactions removed to prevent later washing/return variables from altering earlier previews. These are overview copies, not additional primary screens. The frame-17 preview shows the default **No washing** state; frame 18 deliberately illustrates the conditional washing/return branch. The overview is a set of representative fixtures, not one simultaneous booking state.

The [native screen/layer register](automation/mobile-m2-13-18/screen-ids.json) records **57 phone/study frames = 6 main + 33 state + 9 compact + 9 enlarged**. It separately records **7 BK-07 sheet variants**, **6 frozen overview copies**, and **1 wide outside-phone frame-19 boundary** (7728). These counts do not add to the programme's **60 primary screens** or **22 sheet families**. SH-03 still intentionally has separate numbered Registration and Sign-in frames. [Primary register](mobile-design-register.csv); [sheet register](mobile-sheet-register.csv).

## State and layout coverage

| Frame | Recorded static scenes |
|---|---|
| 13 | Bins and live loose-load entry; no selection; multiple sizes; invalid quantity; loose-only; bins plus loose. Pictured Small/Medium/Large rows have editable rates and quantities; choosing collection capacity does not purchase a bin. |
| 14 | Missing information; compatible mixed contents; incompatible contents; unsupported load; unbinned notes. Multiple categories and structured loose-load context feed the simulated calculation; no manual quotation route is introduced. |
| 15 | Included transport selected; paid upgrade selected; pickup incompatible; no compatible option; changed selection. Mixed loads retain bins and loose quantities; pure loose loads say No bins. Ordinary binned collection skips this step. |
| 16 | Selected regular and custom dates; unavailable custom date; no dates; changed availability; included-plan policy review; additional-service context. An unavailable date remains unavailable despite a premium. |
| 17 | Default no washing; all eligible; selected subset; washing without replacement; washing removed; changed bins. Selected originals are taken for washing and the same originals return. A wholly loose load skips washing. |
| 18 | Selected appointment; with temporary replacement; no appointments; changed availability; pay-as-you-go without a future collection. Original-bin identifiers and replacement context are retained. No washing skips return. |

Every primary frame has a compact and enlarged study. Additional lower-scroll studies for **13, 14 and 17** bring each layout group to nine. See [compact overview](exports/mobile-M2-13-18-v0.1/M2-compact-overview.png), [enlarged overview](exports/mobile-M2-13-18-v0.1/M2-large-overview.png), [compact lower-scroll example](exports/mobile-M2-13-18-v0.1/compact/13-bk-02-compact-lower-scroll-study.png) and [enlarged lower-scroll example](exports/mobile-M2-13-18-v0.1/large-text/17-bk-06-large-lower-scroll-study.png). Standard frames are 390 × 844; compact studies are 375 × 667. Content scrolls within an explicit clipped viewport while subtotal and Continue remain fixed above the drawn gesture area. Enlarged text reflows and quantity steppers grow to 52 logical units; this is a static study, not OS text scaling.

| BK-07 variant | Native root | Preview |
|---|---:|---|
| Optional / none selected | 7413 | [PNG](exports/mobile-M2-13-18-v0.1/sheets/bk-07-optional.png) |
| Selected | 7458 | [PNG](exports/mobile-M2-13-18-v0.1/sheets/bk-07-selected.png) |
| Declined | 7503 | [PNG](exports/mobile-M2-13-18-v0.1/sheets/bk-07-declined.png) |
| Unavailable | 7548 | [PNG](exports/mobile-M2-13-18-v0.1/sheets/bk-07-unavailable.png) |
| Partial availability | 7593 | [PNG](exports/mobile-M2-13-18-v0.1/sheets/bk-07-partial-availability.png) |
| Compact selected | 7638 | [PNG](exports/mobile-M2-13-18-v0.1/sheets/bk-07-compact-selected.png) |
| Enlarged selected | 7683 | [PNG](exports/mobile-M2-13-18-v0.1/sheets/bk-07-enlarged-selected.png) |

BK-07 remains attached to washing. Its quantity area scrolls; the applicable fee, inclusion and Use replacements / Continue without decisions remain visible. The essential copy is preserved near the fee: **“Includes any new rubbish inside the temporary bin when we collect it.”** No replacement means no replacement fee. Declining preserves washing and return; retrieval carries no second rubbish charge and requires no new paid collection.

## Continuity and mock assumptions

Frame 12's Choose bins enters 13 in this new revision. Retained context distinguishes Home/Shop, Spintex / Baatsona, pay-as-you-go, included plan and proposed additional service. Back paths preserve valid selections. Recalculation revalidates vehicle compatibility and fees after load changes, eligible washing/replacement quantities after bin changes, and return appointments after collection-date changes. Removing washing clears replacement/return selections and their charges. Invalidated paid choices require attention rather than silent substitution.

The batch ends at the [outside-phone frame-19 boundary](exports/mobile-M2-13-18-v0.1/19-review-boundary.png) for optional pickup media. It does not design frame 19, confirm payment, create a booking or wait for driver assignment. Transport selection chooses vehicle type only. Existing M1/M2 references and held Driver/Admin work are preserved.

All following numbers are **synthetic prototype configuration, not approved commercial terms**. The authoritative [mock configuration](automation/mobile-m2-13-18/mock-config.json) and [flow calculation record](automation/mobile-m2-13-18/flow-plan.json) contain the exact fixtures.

| Mock configuration | Values / proposed behaviour |
|---|---|
| Collection per bin | Small GH₵12; Medium GH₵20; Large GH₵32. Loose items GH₵10 each. |
| Washing per bin | Small GH₵4; Medium GH₵7; Large GH₵10. |
| Temporary replacement per bin | Small GH₵5; Medium GH₵8; Large GH₵12, including new rubbish at retrieval. |
| Other mock additions | Loose load with longest item over 120 cm adds GH₵20; garden shared-load addition GH₵10; bulky addition GH₵30; box-vehicle upgrade GH₵24; available custom date GH₵15. Included transport is not charged again. |
| Proposed O4 quantities / measurements | Maximum 2 of each bin size, 12 loose items, 180 cm largest loose dimension. Measurement entry is a simulated two-value toggle: 60 cm moving boxes / 180 cm sofa. It is not native keyboard input. These are demonstration fixtures and limits, not agreed operating capacities. |
| Proposed O4 compatibility | Score = small + 2×medium + 3×large + loose count + 4 when a loose load's longest item is over 120 cm + 4 if bulky. Pickup ≤8, box vehicle ≤16. Ordinary binned loads skip vehicle choice. These scores are not physical capacity claims. |
| Proposed O4 materials | General and garden can combine with one garden addition. Bulky requires loose load in this fixture. Garden plus bulky is incompatible; hazardous is unavailable. Business acceptance is not established. |
| Example collection dates | Regular 20 / 27 November 2026; custom available 24 November; custom unavailable 21 November. Fixture score availability limits: 12 / 16 / 10 respectively. Premium does not override availability. |
| Proposed O5 return availability | 30 November 2026, 09:00–12:00; 2 December, 13:00–16:00. Both follow every offered collection date. The second becomes unavailable after choosing 27 November; an already-valid 30 November selection remains. No guaranteed turnaround or automatic following-week promise. |
| Included-plan / O1–O3 treatment | The fixture covers bin collection base only, with extras separate. Included-plan custom-date continuation is held for O1/O3 review without deciding credit, move or additional visit. No entitlement is consumed, moved or cancelled. The additional-service context remains the existing O3 proposal. |

Example subtotals remain consistent within their fixtures: one medium bin **GH₵20**; plus its washing **GH₵27**; plus one medium temporary replacement **GH₵35**; one medium with an available custom collection date and no washing **GH₵35**; six loose items with included pickup transport **GH₵60**; one medium plus six loose items with included transport **GH₵80**. Different staged screens intentionally demonstrate different branches.

**O1–O8 remain unresolved.** Company ownership, return of the same original bins and the temporary fee's new-rubbish inclusion are confirmed requirements. No deposit, ownership transfer, guaranteed return interval, fifth-weekday policy, billing cycle, renewal/refund arrangement or provider integration is invented.

## Installed skills, assets and design decisions

The actual owner [workouts reference](references/workouts-style-reference.jpg), [approved two-screen concept](references/approved-dumpit-concept.png), M1 v0.4 and M2 07–12 v0.2 direction remain the visual authorities. The batch continues Poppins, black/charcoal, white text/actions, quiet grey outlines and rounded controls. There is no repeated mobile wordmark, introductory promotion, automatic subtitle or replacement palette. The official logo remains Splash-only.

| Exact installed skill | Location / version | Concrete contribution |
|---|---|---|
| `design-taste-frontend` | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no version declared | Compatible preservation, typography, spacing and alignment principles. Native/mobile and multistep product UI are outside this package's stated scope; its website composition, hover and palette defaults were not applied. |
| `ui-ux-pro-max` | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no version declared | Mobile `references/pro-rules.md`, forms, feedback, navigation and adequate targets informed visible labels, conditional steps, retained state, nearby invalidation and compact/enlarged studies. |
| `impeccable` | `C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md`; **4.0.4** | Operate-mode task composition, craft floor, iOS/Android guidance, bounded refinement and the installed fresh finish-review/documenter handoffs. The documenter self-loaded `agents/impeccable_documenter.toml` and the full `reference/document.md` and recorded the built native evidence. |
| `imagegen` | `C:/Users/Nana Kwadwo/.codex/skills/.system/imagegen/SKILL.md` | Built-in generation produced five consistent unbranded monochrome catalogue assets with transparent backgrounds. Exact prompts and asset paths are preserved. |

The five original catalogue PNGs are [Small](assets/booking-catalogue-v1/small.png), [Medium](assets/booking-catalogue-v1/medium.png), [Large](assets/booking-catalogue-v1/large.png), [Pickup](assets/booking-catalogue-v1/pickup.png) and [Box vehicle](assets/booking-catalogue-v1/van.png); [prompt record](assets/booking-catalogue-v1/PROMPTS.md). Original generated transparency and assets are preserved. Labels, quantities, dates, rates, subtotal and controls remain editable native layers. The [observed native system](automation/mobile-m2-13-18/observed-system.json) records component IDs and patterns, and [DESIGN.md](../DESIGN.md) merges the recurring system into the incumbent record. No website scaffold, code/web detector or HTML/CSS component sidecar was fabricated for this native prototype.

## Finish review and corrections

Fresh installed finish-review disposition: **SHIP — static prototype delivery only, after two findings were resolved.** This is an independent craft/requirements verdict, not owner approval or native platform certification.

| Finding | Correction / confirmation | Status |
|---|---|---|
| Vehicle selection for mixed loads omitted the retained bin context, leaving only the loose-load summary. | Added editable `BinsText` to all frame-15 live/state/layout/overview scenes (nine text nodes, **8469–8477**). Live node **8469** binds `VariableID:65`. Mixed example shows **1 medium + 6 loose items**, GH₵80; pure-loose preview says **No bins**, six items, GH₵60. | Resolved; reviewer disposition SHIP. |
| Vehicle recovery feedback repeated in the body and footer. | Hidden the redundant body feedback consistently across nine live/state/layout/overview scenes. Footer recovery remains visible once, and no-compatible-option Continue stays disabled. The existing reviewer independently checked all five vehicle-state recaptures. | Resolved; final reviewer disposition SHIP, remaining Clear. |

The bounded parent refinement also corrected ownership/description clipping, vehicle artwork/radio overlap, enlarged quantity controls, mixed/loose fixture text and the staged overview. No known material static finding remains from that finish review. Later-role design was not expanded.

## Checks actually performed and remaining limits

**Static artifact inspection:** the six main previews/overview, BK-07 variants, compact/enlarged studies and relevant empty/error/changed-selection scenes were inspected against the native document. Scroll viewports and fixed actions, editable text/image separation, conditional step definitions, availability feedback, retained context and fixture price composition were examined. The finish-review correction was inspected in the native graph and updated vehicle examples. Native source evidence: [native-inspection.json](automation/mobile-m2-13-18/native-inspection.json) and [screen-ids.json](automation/mobile-m2-13-18/screen-ids.json).

**Save/reopen/export audit:** the final corrected editable revision saved and reopened successfully as native document **8**, clean (`dirty: false`), **10,191,082 bytes**, **16 pages**, **8,394 nodes** and **8 embedded images**. A fresh six-screen overview was exported after reopen and inspected. The [final audit](automation/mobile-m2-13-18/final-audit.json) confirms all **28 original manifest file hashes** are unchanged and all **4,816 pre-existing nodes** remain present. The only existing-node changes are the authorised interaction fields on nine frame-12 Choose bins actions; no unexpected old-node changes were found. It finds exactly six new primary frames 13–18, no new-phone branding matches, the exact rubbish inclusion in all seven BK-07 variants, **68 required unique export paths present**, and no missing destination among **1,401 checked destinations**.

**FigCraft playback actually observed:** the [playback record](automation/mobile-m2-13-18/playback-observations.json) separates real clicks/screenshots in the attached Windows FigCraft 0.18.1 presenter from static/graph coverage. Reviewer fixture launchers seed the named branches outside customer UI; they are simulations, not live availability or commercial terms.

| Click-replayed branch | Observed result |
|---|---|
| Ordinary binned collection | 12 → empty 13 → one Medium / GH₵20 → 14 → 16, skipping vehicle. Regular 20 November retains GH₵20. 17 defaults to No washing, then skips 18 and reaches the frame-19 boundary. |
| Washing without replacement | One Medium plus washing shows GH₵7 washing / GH₵27 subtotal. 18 retains original DMP-M01, no temporary replacement and no further paid collection requirement. Select 30 November return → boundary. |
| Optional temporary replacement | BK-07 opens at quantity zero / GH₵0 with Use replacements disabled and the exact rubbish inclusion visible. One Medium replacement adds GH₵8; closing retains washing/replacement and GH₵35. 18 retains DMP-M01 and replacement, then selected 30 November → boundary. A separate Back pass retained both; No washing cleared dependent controls/charges, restored GH₵20 and skipped return. |
| Multiple bins, subset washing, date invalidation | One Small plus two Medium, washing only one Medium: GH₵7 washing / GH₵59 subtotal. Actual vertical scrolling reveals lower replacement controls while subtotal/Continue remain fixed. 18 lists only DMP-M01; select 2 December, Back retains subset. Unavailable 21 November preserves the 20 November choice and GH₵59 with feedback. Available custom 24 November adds GH₵15 once to GH₵74. Changing to regular 27 November restores GH₵59, clears the invalid return and disables 2 December. Select available 30 November → boundary. |
| Pure loose moving-house load | Six boxes / 60 cm / No bins retains notes and GH₵60 through 13–15. Box-vehicle upgrade changes GH₵60 → GH₵84; included Pickup restores GH₵60. Available custom 24 November gives GH₵75. Continue skips 17/18 and reaches the boundary. |

Not every stored error, stock, included-plan, Shop or changed-load branch was clicked. Their static scenes/native interaction definitions are recorded separately and do not establish click replay. No booking, payment, capacity reservation or entitlement deduction occurred.

**Not performed:** React Native/Expo/frontend runtime; real Android/iOS keyboard, clipboard/autofill or Dynamic Type; VoiceOver/TalkBack/accessibility-tree/reading-order; real OS permissions, geolocation, authentication, email, provider, backend, payment or actual booking tests. Native safe areas, system Back, screen-reader labels, text scaling and platform controls remain implementation/test obligations. No technical native-audit score is claimed from PNGs.

**Remaining:** owner visual review of this batch and, later, acceptance of the complete Customer experience. Unreplayed paths remain distinct from static coverage. O1–O8 are unresolved. Frame 19 onward and all later stages remain held.
