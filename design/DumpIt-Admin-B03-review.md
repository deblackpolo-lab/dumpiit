# B03 — A12–A17 owner visual review

**OWNER APPROVED — visual direction · v0.1**

Owner source: `9a62de76-848a-42ad-94d6-bcae68929840/Pasted text.txt` approves B03 and authorises B04 A18–A23. The original delivery evidence below remains unchanged; prior pending statements are historical.

Owner source: `8d43963a-42f0-42ae-9948-589a1ec648ff/Pasted text.txt` approves B02 v0.1 visual direction and authorises exactly B03. B01/B02 remain the approved Admin system; Customer01–45 and Driver46–60 acceptance is preserved. Stop before A18. Public companion construction, coded frontends, backend/database and provider integration remain held.

## Native document and screens

[DumpIt-Admin-B03-A12-17-v0.1.figcraft](DumpIt-Admin-B03-A12-17-v0.1.figcraft) is a separate revision derived from the approved B02 file. Existing B01/B02 context and components remain inside it; the originals remain separate. New editable frames, structured rows, text, fields, instances, variables and prototype interactions are authored in FigCraft.

| Primary | Registered task | Native root | Main preview |
|---|---|---|---|
| A12 / AW-09.01 | Service catalogue | 14287 | [PNG](exports/admin-B03-v0.1/A12.png) |
| A13 / AW-09.02 | Plan definitions | 14288 | [PNG](exports/admin-B03-v0.1/A13.png) |
| A14 / AW-09.03 | Plan definition editor | 14289 | [PNG](exports/admin-B03-v0.1/A14.png) |
| A15 / AW-09.04 | Pricing versions | 14290 | [PNG](exports/admin-B03-v0.1/A15.png) |
| A16 / AW-09.05 | Pricing rule editor | 14291 | [PNG](exports/admin-B03-v0.1/A16.png) |
| A17 / AW-09.06 | Automatic price preview | 14292 | [PNG](exports/admin-B03-v0.1/A17.png) |

[Numbered six-screen overview](exports/admin-B03-v0.1/B03-A12-17-overview.png). Six mains,12 size studies and contextual dialogs/states are different counts. Full-content panel/dialog previews expose scroll content; they are not additional primary screens or claimed initial viewports. Native review flows start at A12 and at the B03 scenario launcher. Existing B02 calendar context is linked without redesigning it.

The delivery folder contains23PNG files: six mains, one overview and16essential catalogue/plan/calculation/publication/narrow examples. Twelve breakpoint-inspection PNGs remain under `.impeccable/review/admin-b03/`; all35new PNGs have origin metadata. The native file was saved and reopened cleanly as document9, with14pages,576variables and32images. A17 was exported again after reopening; its1440×900 image-data hash matches the pre-reopen export exactly. See [reopen evidence](automation/admin-b03/reopen-check.json) and [pixel check](automation/admin-b03/reopen-pixels-after.json).

## Coverage and fixtures

A12 instantiates [bins](exports/admin-B03-v0.1/A12.png), [waste categories](exports/admin-B03-v0.1/A12-waste-categories.png) and [vehicle categories](exports/admin-B03-v0.1/A12-vehicle-categories.png). Editors retain names/descriptions, availability, pictured assets and compatibility drafts. Image choices use preserved original artwork; archive review creates an inactive draft and discloses existing price/asset context. Catalogue definitions are separate from physical inventory/fleet. Customer vehicle choice is a category; actual driver/vehicle assignment remains internal. Unsupported materials stay unbookable; no physical capacity, hazardous licence, ownership transfer, deposit, sale or rental policy is invented.

A13/A14 retain pay-as-you-go, weekly and monthly launch scope. [Weekly](exports/admin-B03-v0.1/A14-weekly-policy-incomplete.png) has no invented entitlement. Monthly explicitly has exactly4 collections on a selected available weekday. The four proposed Fridays5/12/19/26March2027 are a schedule illustration, not a billing anchor. [Plan publication is blocked](exports/admin-B03-v0.1/A14-monthly-publication-blocked.png) while O1/O6 fields remain incomplete. No fifth visit/fee or28-day cycle is inferred.

A15/A16 include current/historical/draft versions, effective date, GHS and whole-quantity validation, overlapping-date feedback, editable service-rule families, comparison, permission restrictions, confirmation, pending/failure/retry, and dirty-draft recovery. Future sample02 is scheduled from22February; sample01 remains current for the depicted16February calculation. Accepted COL-B01-03 stays GH₵42, with existing entitlements, appointments and bin obligations preserved. Cancelling keeps the published sample unchanged.

Illustrative rates are inherited from `automation/mobile-m2-13-18-v04/mock-config.json`: collection small12/medium20/large32; washing4/7/10; temporary5/8/12; special date15; loose item10; garden10/bulky30; box upgrade24. The successor's medium22 is a labelled draft example. None is an approved business rate or physical vehicle capability.

Key calculation previews:

- [20 collection +15 special date +7 washing =42](exports/admin-B03-v0.1/A17-price-calculation-42.png), no temporary bin.
- [Optional temporary8 gives50](exports/admin-B03-v0.1/A17-optional-temporary-50.png), including retrieval and its rubbish, with the same originals returned.
- [Multiple bin sizes and selected washing subset](exports/admin-B03-v0.1/A17-multiple-bins-wash-subset.png).
- [Size-specific washing and optional replacement subset](exports/admin-B03-v0.1/A17-size-specific-washing-subset.png): small1 +medium1 washed from1small/2medium/1large, one optional small replacement. Collection84 +special15 +washing11 +replacement5 =115. Small/medium/large washing and replacement quantities each obey their selected-bin eligibility; All bins and No washing apply across all sizes.
- [Small-bin washing draft editor](exports/admin-B03-v0.1/A16-small-washing-rule.png): Washing and Small are selected; illustrative rate4→5 is distinct from the published rule. Collection/washing/temporary rule families identify their edited size.
- [Included collection](exports/admin-B03-v0.1/A17-included-collection.png), with no entitlement consumption or new sale in this preview. Additional paid collection remains a separate O3 proposal; included-plan custom-date treatment is held for O1/O3 review.
- [Separate loose/bulky branch and compatible vehicle](exports/admin-B03-v0.1/A17-loose-bulky-compatible.png). Included transport is not charged twice; the pictured upgrade is the sample difference.
- [Incompatible selection](exports/admin-B03-v0.1/A17-incompatible-selection.png). Unsupported/unavailable/unconfigured/no-capacity/calculation-failure states give recovery without manual quoting.
- [Current/proposed comparison](exports/admin-B03-v0.1/A16-proposed-published-comparison.png), [failed publication](exports/admin-B03-v0.1/A16-publication-failed.png), [future publication result](exports/admin-B03-v0.1/A16-publication-scheduled.png), [representative1024 layout](exports/admin-B03-v0.1/A16-narrow-1024.png).

## Reused system and installed guidance

The B01/B02 shell,240px sidebar /72px rail,64px header,32px gutters, Segoe UI, flat neutral surfaces,40px controls, table rows, subtle borders and8/12px control/panel corners are reused. The catalogue alone retains the approved green/yellow/red bins and coloured vehicle artwork. The temporary monochrome Admin text identifier remains within the owner's explicit exception; final logo treatment is unresolved.

| Installed skill | Actual definition / version | Concrete application |
|---|---|---|
| design-taste-frontend | `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version | Reference-first preservation, consistent type/alignment/spacing. Its definition excludes dashboards/data tables/multistep UI; website layouts and motion defaults were not imported. |
| ui-ux-pro-max | `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version | Desktop guidance in `references/quick-reference.md`: persistent labels/units, visible selected/disabled/focus representation, local validation/recovery, bounded table scrolling and stacked narrow forms. No replacement design system was generated. |
| impeccable | `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`;4.10.0 | `reference/new-work.md`, `operate.md`, `craft-floor.md`: ordinary extension, concise task composition, actual render critique, one batched correction pass and fresh finish/documentation handoffs. DESIGN.md/sidecar are preserved; no doctor repair. |

## Actual checks and corrections

Static FigCraft PNGs were inspected at1440/1366/1024 for readable type/labels, alignment, border/contrast roles, selected/disabled/focus specimens, dialogs, content clipping and scroll boundaries. The12 size-study captures are under `.impeccable/review/admin-b03/`. The1024 tables retain readable widths and explicit First columns / Show actions controls; long forms stack and scroll vertically.

Observed corrections include matching each catalogue type's artwork/field labels, publication pending/retry transitions, selected washing quantities and charges, included-coverage comparison, future-effective scheduled status, empty error-message gaps,1366 trailing-action clipping and narrow column affordances. Two exported fixtures initially retained the wrong date/service labels and a failure capture initially followed the mutable retry result; those evidence snapshots were corrected and inspected separately.

The independent full finish review requested two additional corrections: F1 completed washing and optional replacement quantities/rates for small, medium and large bins; F2 right-aligned financial values and standardized A16's currency-labelled rate columns. Both were applied as one correction batch. Actual recaptures exposed displaced rule-family buttons after reparenting; their positions were corrected before the verdict packet. Existing42/50/44 examples are preserved.

[Compiled interaction checks](automation/admin-b03/flow-checks.json) pass29 scenarios. These evaluate the actual stored FigCraft interaction AST and are not a live product runtime test. The added cases verify all-size washing/replacement arithmetic, same-size eligibility, clearing all dependent charges, small-bin draft editing and financial alignment. [FigCraft playback evidence](automation/admin-b03/playback-checks.json) separately records the manually observed catalogue→rule→calculation→comparison/cancel path, scrolling/quantities, optional/partial washing, included/unsupported choices, publication failure/retry and weekly policy blocker. Subsequent changes, including the final F1/F2 batch, have graph/static evidence rather than an additional manual-playback claim.

Browser/React runtime, Android/iOS runtime, OS keyboard/IME, real web focus/zoom semantics, screen readers, backend/database and payment/provider tests were **not run**. No such frontend exists at this prototype stage.

## Review outcome and remaining decisions

The [independent full review](automation/admin-b03/finish-review.md) returned **fix** for F1/F2. After correction, the same reviewer [scored both fixes resolved](automation/admin-b03/finish-verdict.md), disposition **ship at the scored-fix scope**. This is not whole-surface owner approval. The [system-preservation comparison](automation/admin-b03/system-preservation.md) confirms the inherited component roots, type, palette and shell remain preserved. Instance financial alignment and new size controls follow the existing system. The sidebar's resolved default navigation state and two enabled navigation links are explicitly distinguished from master/token drift.

All2306previous native designs, assets, reference and export files in the preservation baseline match their original SHA-256 hashes; DESIGN.md and its sidecar also match. [Preservation result](automation/admin-b03/preservation-after.json). Earlier owner decisions and unrelated local changes are preserved. The installed native Windows FigCraft0.18.1 connection on7979 was reused for actual inspect/edit/render/save/reopen/export; no installation, settings or provider changes were needed.

B03 still needs owner visual approval. O1–O8 remain unresolved, including billing/fifth weekdays/activation/weekly terms, bin issuance, amendments/refunds, materials/load limits/capacity, return timing, payment renewal, finance/fuel basis and offline completion/media authority. Legal/identity/retention, final staff capability matrix and final Admin logo treatment also remain open.

The delivery agreement remains: all prototypes approved → all frontends accepted with mock data → backend/provider integration. A18 onward remains held.
