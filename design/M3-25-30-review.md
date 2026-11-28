# Owner decision — 18 November 2026

The owner approves the visual design direction of **25–30 v0.2** and authorises the separate 31–36 batch. This is prototype approval only. The review below is preserved as the historical delivery record; its pending/stop-at-30 wording describes that earlier delivery. Current scope is in AGENTS.md and M3-31-36-review.md.

---

# Customer 25–30 v0.2 — final owner review pending

18 November 2026. The owner accepts the overall v0.1 visual direction and requested targeted refinements before final approval. This revision preserves that system and changes only frames 25–30, affected variants and compatible links. **Frame 31 onward, Driver, Admin, frontend implementation and backend remain held.**

Saved editable document: [DumpIt-mobile-M3-25-30-v0.2.figcraft](DumpIt-mobile-M3-25-30-v0.2.figcraft). The existing visible FigCraft 0.18.1 installation and attached port 7979 connection were reused on native Windows. The document was saved, reloaded as document 21 with `dirty: false`, and inspected. V0.1 and earlier designs/assets remain preserved.

[Updated six-screen overview](exports/mobile-M3-25-30-v0.2/M3-25-30-six-screen-overview.png)

## Six primary previews

| Frame / ID | Editable root | Preview |
|---|---:|---|
| 25 / HI-03 — Payment details | 14924 | [Primary](exports/mobile-M3-25-30-v0.2/25-hi-03.png) · [Clean receipt](exports/mobile-M3-25-30-v0.2/focused/25-clean-payment-details.png) |
| 26 / HI-04 — Bin washing | 14990 | [Primary](exports/mobile-M3-25-30-v0.2/26-hi-04.png) |
| 27 / BK-14 — Change booking | 15059 | [Primary](exports/mobile-M3-25-30-v0.2/27-bk-14.png) · [Additional payment required](exports/mobile-M3-25-30-v0.2/focused/27-additional-payment-required.png) |
| 28 / PL-01 — Plans | 15114 | [Primary](exports/mobile-M3-25-30-v0.2/28-pl-01.png) |
| 29 / PL-02 — Configure plan | 15186 | [Primary](exports/mobile-M3-25-30-v0.2/29-pl-02.png) · [Complete content](exports/mobile-M3-25-30-v0.2/focused/29-plan-configuration-full.png) |
| 30 / PL-03 — Review plan | 15280 | [Primary](exports/mobile-M3-25-30-v0.2/30-pl-03.png) · [Complete four-date review](exports/mobile-M3-25-30-v0.2/focused/30-four-date-review.png) |

There are **103 valid PNG exports**: six primary previews, numbered overview, retained states/sheets/boundaries and compact/enlarged studies, plus focused clean-receipt, additional-payment and bin-control views. Full-content and frozen state views are supplementary studies. They do not increase the **60-main-screen / 22-sheet-family** register or imply later-screen work.

Useful layout evidence:

- [All three bin cards above the footer](exports/mobile-M3-25-30-v0.2/focused/29-overview-bin-controls.png).
- [Compact Medium/Large controls](exports/mobile-M3-25-30-v0.2/focused/29-compact-bin-controls.png) and [enlarged controls](exports/mobile-M3-25-30-v0.2/focused/29-large-bin-controls.png).
- [Compact overview](exports/mobile-M3-25-30-v0.2/M3-compact-overview.png), [enlarged overview](exports/mobile-M3-25-30-v0.2/M3-large-overview.png), [enlarged complete four-date review](exports/mobile-M3-25-30-v0.2/focused/30-four-date-review-large.png).
- [Pending receipt](exports/mobile-M3-25-30-v0.2/state/25-hi-03-pending.png), [partial refund](exports/mobile-M3-25-30-v0.2/focused/25-partial-refund-full.png), [per-bin partial return](exports/mobile-M3-25-30-v0.2/state/26-hi-04-partial-original-return.png).

## Exact corrections

**25 — Receipt.** The actual v0.1 PNG contains no bright green rectangle, and the receipt layers have no green strokes; the outline described in review was editor chrome rather than exported artwork. V0.2 also exports cleanly. Status/provider/date now form one tight payment-information group, followed by a separate transaction-reference group and aligned charge breakdown. The GH₵42 total remains strong and Share receipt stays above the drawn gesture area. No decorative filler was added. Paid, pending, failed, coverage and refund records remain distinct.

**26 — Washing.** Replaced `Completed · Tue 24 Nov 2026` with **Waste collected · Tue 24 Nov 2026** in applicable main/state/compact/enlarged/focused captures, variable defaults and linked interactions. Scheduled collection variants retain their scheduled meaning. Washing stages, original identities, outstanding returns, temporary-bin custody and partial outcomes remain separate. Pickup-completion media unavailability remains independent of washing/return.

**27 — Amendment.** A valid positive difference now uses **Continue to payment**; the unchanged illustrative arithmetic is 42 → 62, additional 20. The existing payment components and checked-success gate are retained and explicitly exercised. Opening the sheet or returning from the simulated provider does not accept the amendment. Failed/cancelled/pending attempts retain the original accepted booking and proposal. The original accepted price/payment remains separate from the additional-payment record. Zero additional due retains an appropriate confirmation action, with O3/O6 still unresolved.

Playback exposed a related defect: Back marked the retained proposal as cancelled, and that long status clipped in its heading. Back now retains the draft without cancelling it; reopening Change booking restores Proposed change. Explicit Cancel change retains its separate action and concise **Change cancelled** label. The confirmation playback and recaptured declined-state PNG show this corrected. No refund entitlement or penalty was introduced.

**28 — Weekly.** The simple paygo/weekly/monthly comparison is preserved. Weekly remains part of intended launch scope. `Unavailable / Package not published` is an explicit prototype configuration state, with weekly price/allowance unspecified. It is not an owner decision to remove weekly subscriptions. Monthly remains exactly four collections.

**29 — Configuration.** Bin choices now follow location directly, with weekday, waste and optional washing afterwards. The normal initial viewport shows the entire Medium card and its controls. Selection content scrolls independently in a clipped vertical viewport, ending **14 logical points before** the fixed subtotal. End inset is **64 normal/compact and 80 enlarged**. All card dimensions, green/yellow/red artwork, image alignment, padding and below-price steppers are retained: 148-point normal/compact cards, 184-point enlarged cards and 48×48 quantity targets. Full Large cards and controls are reachable by scrolling. Waste-category and optional-washing controls remain reachable; valid choices survive scrolling and Back.

**30 — Dates.** Default monthly fixture now shows exactly **Friday 5, 12, 19 and 26 February 2027**. Linked washing choices, review rows, return fixtures, state variants, variable defaults, prototype actions and external review annotations were updated. First-visit washing now illustrates return on Monday 8 February; the other sample returns are 15/22 February and 1 March. O1 alternatives use October first-four/fifth-Friday and rolling mid-February dates and remain payment-blocked. No Christmas collection is depicted as the configured default. These are illustrative dates, with no holiday/operating-availability guarantee, billing-cycle rule or renewal approval.

## Skills actually applied

| Installed definition | Location / version | Concrete decision |
|---|---|---|
| `ui-ux-pro-max` | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version | Applied `references/pro-rules.md` mobile guidance: independent scrolling/insets around fixed actions, 48-point targets, explicit selection/feedback and retained navigation state. Reflow preserves card/control sizes. |
| `design-taste-frontend` | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version | Used applicable reference/preserve-mode typography, alignment and grouping principles. Its stated exclusion of multi-step product UI is respected; no marketing layout, palette or native-flow defaults were imported. |
| `impeccable` | `C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md`; **4.0.4** | Used `reference/polish.md` for local refinement, prioritising payment/state truth, then hierarchy/scroll clearance and concise copy. Actual render/playback findings produced one bounded correction for Back/status clipping, followed by confirmation. The earlier fresh independent review belongs to v0.1; this revision is not presented as a new independent verdict. |

The approved dark/Poppins/white-action system and Splash-only branding rule remain. The detector ran once on the changed authoring scripts; its sole result is the existing neutral `#00000099` scrim advisory. No new application accent was introduced, and the regex result is not native-accessibility certification.

## Checks actually performed

**Static / native document:** inspected actual six-screen overview, clean receipt, pending/refund, per-bin partial return, additional-payment composite, full configuration, normal/compact/enlarged bin-control views, four-date/washing reviews and enlarged full-date review. Measured native viewport/footer gaps, padding, preserved card dimensions and 48×48 targets. No green receipt strokes or old December/January plan strings remain in the active 25–30 nodes/interactions. Not every one of the 103 PNGs received an individual visual inspection.

**Actual FigCraft playback:** the installed visible window was operated and [26 observations captured](automation/mobile-m3-25-30-v02/playback/).

| Path / check | Observed result |
|---|---|
| Positive amendment → Continue to payment | Opened a GH₵20 booking-change payment sheet; original 42/proposal 62 remained separate. |
| Failed return → Check payment → Review selections → booking details | Payment failed / selections saved; proposal retained at 62 and original confirmed booking stayed one Medium / 42. |
| Retry → cancelled return → Check payment | Payment cancelled / selections saved; retry remained the same additional 20. |
| Retry → pending return → Check payment → original booking | Stayed awaiting confirmation; no accepted amendment. Original remained one Medium / 42 after those attempts. |
| Corrected Back → booking → Change booking | Reopened Proposed change with two Medium / 62 / additional 20; no cancelled-label clipping. |
| Success return → Check payment → View result | Return first awaited confirmation. Check produced Payment confirmed; View result then produced Change accepted. Updated booking showed two Medium / 62 only afterwards. |
| Plan configuration quantities | Small +1 gave 128; Medium 2 gave 160; Large +1 gave 208. Reversals restored one Medium / 80. All three controls were operated. |
| Configuration scrolling | Complete Large card/control reached above fixed footer; weekday, General/Garden/Other and optional washing were reachable. |
| Washing → review → Back | Four February washing choices; first selected wash gave 87 with No temporary replacement still active. Review showed four February dates and 8 February return. Back retained Medium 1 and 87. |
| Compact and enlarged authored studies | Scrolled in FigCraft to complete Medium/Large cards above the fixed footer; preserved target geometry checked in native source. These frozen studies do not establish full interactive or OS text-scaling behaviour. |

Payment-count/accepted-state guards were also retained in native source. This does not establish production idempotency or real charge reconciliation. No live payment, entitlement, stock/custody movement, receipt transmission or media deletion was performed.

**Not performed:** Android/iOS runtime, OS keyboard, OS Back/swipe, real safe-area/permission/share integration, screen-reader or live Paystack testing. Compact/enlarged views are authored prototype layouts, not actual system Dynamic Type tests.

## Preservation, limits and remaining decisions

[Final audit](automation/mobile-m3-25-30-v02/final-audit.json) confirms:

- All **50 earlier native/asset/reference files**, including v0.1, are unchanged by SHA-256; all **98 v0.1 PNGs** also match their earlier hashes.
- No earlier nodes were removed, no earlier variable defaults changed, and all 167 M3 defaults match after playback. Only compatible prior Plans/washing interaction literals changed in this new copy; source documents stay preserved.
- Exactly six active main-screen IDs remain 25–30. The 60-screen/22-family ledgers are unchanged.
- The file reopened cleanly as document 21. [Export manifest](automation/mobile-m3-25-30-v02/export-manifest.json) lists the 103 current PNGs and dimensions/hashes.

**Final owner approval remains pending.** No remaining material clipping or payment-gate failure was observed in the performed checks. Weekly commercial terms and all **O1–O8** remain unresolved, especially O1 schedule/billing/renewal, O3 amendment/refund remedies, O4 capacity/selection limits, O5 washing/return timing and O6 payment/refund authority. Sample rates/dates and recorded refund variants approve no commercial policy or holiday schedule.

The preserved [v0.1 review](checkpoints/2026-11-18-before-25-30-v02/M3-25-30-review.md), original artifacts and evidence remain historical. Current evidence is under `automation/mobile-m3-25-30-v02/`; drawing recipes are authoring records and must not be blindly replayed into an existing document.

Return v0.2 for owner visual approval. **Stop at 30.** The agreement remains all prototypes approved → all frontends accepted with mock data → backend integration.
