# Customer frames 25–30 — owner review

18 November 2026. **Designed and linked; owner visual approval pending.** The editable document is [DumpIt-mobile-M3-25-30-v0.1.figcraft](DumpIt-mobile-M3-25-30-v0.1.figcraft). Frame 31 onward, Driver, Admin, frontend coding and backend integration remain held.

The existing visible FigCraft 0.18.1 installation and attached connection on port 7979 were reused on native Windows. The new document was saved, reloaded as document 20 with `dirty: false`, inspected and exported again after reopening. No installation or connection settings were replaced.

## Owner acceptance carried forward

The owner accepted 19–24 v0.3 visual direction subject to two final checks. Both passed against the actual existing PNGs: Frame 19 has no bright green customer outline or accidental oversized placeholder; Frame 20's full-scroll preview exposes GH₵20 collection + GH₵15 special date + GH₵7 washing = GH₵42, and the original-bin return appointment before payment. Review annotations are legible outside phone UI. No redesign of those approved layouts was needed. See [acceptance evidence](automation/mobile-m3-25-30/acceptance-checks.json). This is visual-direction acceptance, not complete Customer acceptance or product-runtime certification.

## Six primary screens

[Numbered six-screen overview](exports/mobile-M3-25-30-v0.1/M3-25-30-six-screen-overview.png)

| Frame / canonical ID | Editable root | Preview and scope |
|---|---:|---|
| 25 / HI-03 | 14924 | [Payment details](exports/mobile-M3-25-30-v0.1/25-hi-03.png): booking/payment references, provider/date/status, itemised charges, coverage, total charged, recorded refunds and receipt access. |
| 26 / HI-04 | 14990 | [Bin washing](exports/mobile-M3-25-30-v0.1/26-hi-04.png): original identity/custody, six stages, return appointment and separately tracked temporary-bin obligations. |
| 27 / BK-14 | 15059 | [Change booking](exports/mobile-M3-25-30-v0.1/27-bk-14.png): immutable original, proposed quantity/date, automatic revised amount/difference, confirm/cancel and retained washing/return. |
| 28 / PL-01 | 15114 | [Plans](exports/mobile-M3-25-30-v0.1/28-pl-01.png): pay as you go, unpublished weekly package and illustrative four-collection monthly package. |
| 29 / PL-02 | 15186 | [Configure plan](exports/mobile-M3-25-30-v0.1/29-pl-02.png): authorised location, configured Friday, reused bin cards/steppers, eligible waste and optional washing. |
| 30 / PL-03 | 15280 | [Review plan](exports/mobile-M3-25-30-v0.1/30-pl-03.png): exactly four dates, location/weekday/bins/waste, optional services, itemisation and payment boundary. |

Six main frames are interactive. The 43 additional state variants, 12 compact/enlarged frames and six overview captures are frozen review studies, not additional main-screen obligations or independently implemented mobile routes. There are also 12 lower-scroll and seven full-scroll studies, nine app-owned sheets, and six external/reviewer boundaries. The export folder contains **98 PNGs**, verified as valid PNG files. The main register remains **60 unique screens: 7 Shared + 38 Customer + 15 Driver**, with **22 additional sheet/dialog families**. Cancellation and later subscription-detail obligations remain incomplete and held.

Useful focused previews:

- [Receipt / partial refund](exports/mobile-M3-25-30-v0.1/focused/25-partial-refund-full.png).
- [Washing in progress](exports/mobile-M3-25-30-v0.1/focused/26-washing-in-progress-full.png) and [original awaiting return](exports/mobile-M3-25-30-v0.1/focused/26-original-awaiting-return-full.png).
- [Complete amendment comparison](exports/mobile-M3-25-30-v0.1/focused/27-amendment-price-comparison.png).
- [Complete configuration](exports/mobile-M3-25-30-v0.1/focused/29-plan-configuration-full.png).
- [Complete four-date review](exports/mobile-M3-25-30-v0.1/focused/30-four-date-review.png) and [enlarged four-date review](exports/mobile-M3-25-30-v0.1/focused/30-four-date-review-large.png).
- [Compact overview](exports/mobile-M3-25-30-v0.1/M3-compact-overview.png) and [enlarged-text overview](exports/mobile-M3-25-30-v0.1/M3-large-overview.png).

The [export manifest](automation/mobile-m3-25-30/export-manifest.json) lists every state, sheet and study with dimensions and hashes. Full-scroll PNGs disclose all content for review; they are not the initial phone viewport.

## Skill-informed decisions

| Installed skill | Exact location / version | Concrete use in this batch |
|---|---|---|
| `ui-ux-pro-max` | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no version declared in the definition | Applied its mobile `references/pro-rules.md` guidance: predictable Back and four-tab navigation, explicit selection/feedback, 48-point quantity hit areas, purpose labels, clipped scrolling above fixed actions, compact and enlarged reflow. Reused bin components instead of creating a different form language. |
| `design-taste-frontend` | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no version declared | Its scope expressly excludes multi-step product UI. Used only compatible brief/reference/preserve-mode principles: retained Poppins, aligned prices/actions, deliberate 4/8 internal, 16 action and 24 section spacing, balanced approved bin artwork. No website composition, font replacement or palette change was imported. |
| `impeccable` | `C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md`; **4.0.4** | Used established-world `reference/new-work.md`, Operate, craft-floor and native guidance. Grouped operational information with text/dividers, removed repetition, performed bounded actual-render critique, then fresh delegated finish review and documentation. |

Black/charcoal surfaces, white headings/actions, quiet borders and the approved bin colours remain. There is no repeated post-Splash branding or unnecessary operational illustration. The detector ran once on the changed authoring scripts. Its only findings were advisory neutral divider/background `#303030` and translucent scrim `#00000099`; the documenter recorded those existing roles. That regex scan does not certify native accessibility.

## Sample configuration and policy boundaries

All records, references, amounts, dates, identities and custody events are synthetic. [Mock configuration](automation/mobile-m3-25-30/mock-config.json) records the assumptions; none is an approved business rate.

- Established receipt: **20 + 15 + 7 = 42**. Pending/failed attempts show no charged total; processing, partial and full refund records remain distinct. A partial recorded refund of 7 leaves net 35. `DEMO-*` references are explicitly synthetic. Native sharing is an external boundary; no receipt file is written or sent by the prototype.
- Eligible amendment: one medium becomes two, **42 → 62**, additional **20**. The original accepted record stays available; a checked additional-payment record is separate. A lower revised amount, completed collection or changed availability cannot silently create a refund entitlement. No manual price input exists.
- Default monthly fixture: one medium, **4 × 20 = 80**, with exactly **Friday 4, 11, 18 and 25 December 2026**. These dates use the configured Friday for Spintex / Baatsona. They define no 28-day billing period, renewal date or fifth-weekday policy. Weekly remains present but unpublished, without an invented price or quota.
- Plan washing is unselected by default. Selecting the first washing collection adds 7; explicitly selecting a temporary replacement adds 8, giving **95**. Its fee includes any new rubbish on retrieval; there is no second rubbish charge. The proposed washing-date/return fixtures and aggregate formula are review examples under O1/O5, not an approved cadence or turnaround promise.
- Original and temporary bins have separate identities/custody. Collection completion does not close washing/return. Multi-bin partial states identify each outstanding original; return remains owed independently of another purchase. Pickup media becomes unavailable at collection completion, independently of washing/return; no real deletion is performed.
- First-four-January and rolling mid-period alternatives remain payment-blocked O1 review fixtures. There is no invented fifth visit/charge or automatic renewal.

**O1–O8 remain unresolved.** Particularly relevant here: O1 billing boundaries/weekly entitlements/fifth weekdays/mid-period starts; O3 amendment/cancellation/credit/refund remedies; O4 materials, capacity and selection limits; O5 washing/return timing and failed access; O6 provider methods, pending-payment authority and refunds. The existing 0–2 prototype stepper fixture is not an approved service limit. O2 bin terms, O7 accounting and O8 offline authority are also unchanged.

## Observed problems and corrections

The first rendered batch exposed enlarged weekly-label clipping, uneven navigation-label alignment, redundant amendment quantity text that pushed the price comparison down, weak payment hierarchy, an unclear no-temporary selection, and inconsistent first-bin status in partial washing/return cases. One correction batch shortened the weekly availability label, centred navigation labels, compacted the amendment heading/date arrangement, made payment/Apply primary actions white, explicitly selected No temporary replacement by default, and aligned each partial-bin headline/custody/timeline.

The independent finish reviewer then found the two enlarged amendment comparison labels clipped at their wrapped `price` endings. The enlarged main/lower study now uses complete **Accepted price / Revised price** labels. The aligned 42/62 amounts, 20 difference, divider and bottom actions remain. The same affected PNGs and overview were recaptured and returned to that reviewer.

## Actual verification

**Static / native-document inspection:** inspected actual primary, overview, focused, selected error/refund/partial-custody and sheet PNGs; authored 375×667 compact and 390×844 enlarged studies separately from the 390×844 normal frames. Reviewed text hierarchy, alignment, colour/readability, selection, fixed-action clearance and lower-scroll disclosure. The independent reviewer inspected all six primaries, focused exports, compact/enlarged lower studies, nine sheets and selected exception/policy states. Not every one of the 98 PNGs received an individual visual review.

**Actual FigCraft playback:** operated the installed visible FigCraft window through the following linked journeys. The [35 captured observations](automation/mobile-m3-25-30/playback/) are evidence, not a native app test suite.

| Journey / check | Observed result |
|---|---|
| Booking details → receipt → sharing boundary → receipt → Back | 42 itemisation and DEMO reference retained. Sharing stops at the explicit external boundary. |
| Completed collection → washing in progress → scroll → View booking | Original DMP-M01 is at washing location; washing remains current; original return Mon 30 Nov 09:00–12:00 remains scheduled; pickup media is unavailable. Booking details say collection Completed while washing/return remain open. |
| Ready-for-return fixture → per-bin progress → scroll | Original remains at washing location, ready for return, with return not started and appointment visible. |
| Amendment quantity 2 → 1 → 2 | Automatically changed revised 62 / difference 20 to revised 42 / difference 0, then restored 62 / 20. |
| Amendment → simulated checkout → success return → Check payment → View result | Success return first showed Awaiting confirmation. Explicit check produced confirmed payment, then Change accepted. Original receipt remained 42; updated booking showed two medium and 62. No second booking was introduced. |
| Paygo/weekly/monthly comparison → weekly availability → monthly | Weekly showed Package not published and returned to choices; monthly opened the separate plan draft. The paygo continuation link is wired to existing frame 12; this branch was not separately replayed in this pass. |
| Scroll and operate all three plan bin controls | Small +1 gave 128, Large +1 gave 208, Medium 2 gave 160; reversals restored the one-medium base of 80. Large card and controls were reachable above the fixed subtotal. Selecting Garden additionally showed 120, then restored General-only 80. |
| Optional washing → temporary replacement → review | One wash with No temporary replacement selected gave 87. Explicit replacement selection gave 95. Review showed four dates, return on the washed visit, 80 + 7 + 8 and the included-rubbish rule before payment. |
| Review Back → configuration → Home/Shop selector → review | Still-valid selections and 95 retained. Shop and its address remained Spintex / Baatsona; review reflected Shop. The weekday chooser offered configured Friday. |
| Separate plan checkout / pending return / Check payment | New plan purpose showed 95 rather than reusing the accepted amendment payment. Pending stayed Awaiting confirmation with no success/result granted. |
| O1 fifth-Friday alternative → Review schedule | Four proposed January dates led to the unresolved-policy boundary, without payment. The rolling mid-period alternative is additionally documented in static variants. |

Native source inspection confirmed payment-count/accepted guards and retained defaults; this does not prove backend idempotency. Failed/cancelled payment, ineligible amendment, refund and other exception states are supplied as review variants/source logic; they were not all exhaustively clicked through. Compact/enlarged evidence is authored static reflow, not OS Dynamic Type.

**Not performed:** Android/iOS runtime, real system Back/swipe, OS keyboard, OS permission/share integration, screen-reader, live provider, real stock movement/deletion or backend testing. Those belong to later implementation and device review.

## Independent finish verdict and preservation

Fresh delegated review used Impeccable 4.0.4's shipped degraded finish-reviewer contract because the specialised role was not automatically loaded. This fallback is disclosed; the reviewer had fresh context and actual PNGs. A separate fresh documenter recorded the observed extension in DESIGN.md and its sidecar.

Reviewer disposition: **ship** for the static batch, with owner approval still pending.

| Material finding | Final reviewer score |
|---|---|
| Enlarged 27 comparison-label clipping | resolved |
| Stale scope/acceptance documentation | resolved |

See [initial review](automation/mobile-m3-25-30/finish-review.md), [final verdict](automation/mobile-m3-25-30/finish-verdict.md) and [documenter record](automation/mobile-m3-25-30/documenter-report.md). No material visual issue remained in those affected recaptures. Open business policies and later runtime checks remain.

The [final audit](automation/mobile-m3-25-30/final-audit.json) verifies **49 earlier native/asset/reference files unchanged by SHA-256**, no removed prior nodes, no changed earlier variable defaults, and all 167 new variable defaults retained after playback. In the new document only four prior nodes changed: compatible Plans, washing and receipt links, and the booking-detail content container for its appended Change booking entry. Earlier source documents remain byte-for-byte preserved. Frame 31+ and existing held Driver/Admin designs were not extended.

Return this batch for owner visual review. Continue only after approval. The agreement remains **all prototypes approved → all frontends accepted with mock data → backend integration**.
