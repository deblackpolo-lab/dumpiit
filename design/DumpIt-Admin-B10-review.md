# B10 — Inventory, company property and losses

23 November 2026. **Pending owner visual approval.** Owner attachment `796e1300-4fd6-46e1-8576-dc5196efcdfb` approves B09 A46–A49 v0.1 and authorises exactly B10 A50–A55. A56 onward, public companion construction, frontend coding, backend/providers and live stock/financial operations remain held.

Native document: `design/DumpIt-Admin-B10-A50-55-v0.1.figcraft`. Previews: `design/exports/admin-B10-v0.1/`. Numbered overview: `B10-A50-55-overview.png`.

| Screen | Register | Purpose | Preview |
|---|---|---|---|
| A50 | AW-17.01 | Consumable stock | [A50](<C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B10-v0.1/A50.png>) |
| A51 | AW-17.02 | Stock item details | [A51](<C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B10-v0.1/A51.png>) |
| A52 | AW-17.03 | Stock movement ledger | [A52](<C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B10-v0.1/A52.png>) |
| A53 | AW-17.04 | Physical stock count | [A53](<C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B10-v0.1/A53.png>) |
| A54 | AW-17.05 | Company equipment and assets | [A54](<C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B10-v0.1/A54.png>) |
| A55 | AW-17.06 | Losses and damage | [A55](<C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B10-v0.1/A55.png>) |

Six primaries, twelve separate 1366/1024 studies and twenty-two additional dialog families. The latter cover item/threshold and asset drafts, purchasing/receipt, issue/return/location transfer, movement source/correction, count review/history, equipment condition, specialised bin/vehicle sources, incidents/investigation/physical write-off, audit, dirty draft/access/boundary recovery and review fixtures. They add no numbered primary screens. The scenario panel contains 36 initial fixtures plus an unassigned-custodian fixture.

## Focused B09 carry-forward

Reviewed the relevant native source text and four existing exports: recorded salary payment, partial advance recovery, partial driver-float settlement and original internal transfer after duplicate recovery. Salary 500 settles the existing 1650 obligation once and leaves 1150. A 300 advance with 100 voluntary recovery leaves 200 separately from wages. A 200 float has 120 supported spend plus 50 returned cash and 30 unsettled custody. The 500 internal transfer preserves total company money; account balances are recorded figures rather than certified bank balances. No demonstrated contradiction was found and no B09 design was changed. `automation/admin-b10/carry-forward.json` records the scope; the full B09 audit was not repeated.

Office fuel is purchased/stored at the office and issued to vehicles in measured litres. A driver float is not a mandatory fuel-purchasing process. Fuel purchased, held, issued and consumed remain distinct. B10 contains only a source boundary; fuel editing belongs to B11.

## Quantity, source and financial consistency

- DET-001 washing detergent uses containers: configured opening 12 plus accepted historical receipt 8 gives 20 on hand. Two are reserved, leaving 18 available. A confirmed issue of four to Abena Ofori EMP-DEMO-011 leaves 16 on hand and 14 available. Returning two previously issued unused containers restores 18 on hand. An office-to-depot transfer of three moves the same quantity between locations and preserves combined stock. None creates a new purchase expense.
- LIN-001 has 120 rolls / 20 reserved / 100 available. Disposable work gloves PPE-002 have 10 received − 8 issued − 2 existing authorised write-off = 0 pairs. Quarantine and write-off remain separate attributed events. CLN-003 has three packs against a configured threshold of five. The detergent threshold is explicitly unset until a scoped synthetic setting is saved; no replenishment policy is inferred. Archived items retain quantity/history but cannot be newly issued.
- B08 PO-BIN-DEMO-01 remains 100 ordered / 60 delivered / 60 accepted / 40 outstanding. Its separate invoice 7200.00 less confirmed payment 2000.00 leaves 5200.00. The new partial receipt uses existing B08 PO-BIN-DEMO-02: a confirmed inspected delivery of 60 with zero rejected gives 60 accepted and 40 outstanding. A five-rejected study gives 55 accepted, five rejected and 40 still undelivered. Receipt does not create an invoice, payment or second purchase expense.
- Reusable bins enter linked company-bin identity intake rather than a second independent stock/custody register. Only accepted quantities enter that intake; individual identity release is a separate retained source. Existing DMP-M01 / TMP-M01 custody remains in B06, and GA-2418-24 remains in B05. No bin ownership, customer charge or vehicle record is duplicated.
- The default count compares 20 recorded with 18 physically counted. Its −2 discrepancy changes no stock or financial record while draft, submitted, rejected, stale or failed. A specific authorised correction retains reference, reason, actor, baseline and measured count and posts the difference once. In a sequential issue-then-count flow, the baseline is 16 and the depicted count is 14; the same two-container shortage is retained without resetting the earlier issue. Matching, surplus, incomplete, wrong-unit, review, approved, rejected and conflict fixtures are distinct.
- PW-001 pressure-washer damage makes the equipment unavailable while retaining company ownership and Abena's recorded custody. A workshop transfer changes its recorded location only. The missing TOOL-004 case retains last recorded custody, investigation facts and an illustrative 80.00 estimate. Physical recovery, confirmed physical loss/retirement, repair, replacement purchase and financial adjustment are separate. A physical write-off does not approve the estimate as accounting loss, create another expense or deduct wages.

All units, prices, acquisition costs, dates, suppliers, accounts and authorities are synthetic fixtures. The detergent 25.00 unit-cost example, equipment 1800.00 acquisition and tool 120.00 acquisition / 80.00 estimate are not approved business rates, depreciation or valuation rules. No live inventory, money, employment decision or provider operation occurred.

## Reused system and installed guidance

- **design-taste-frontend** — `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md`; no declared version. Read its actual definition and applicable brief/reference/type/alignment guidance. Its explicit dashboard/data-table/multistep exclusion was respected: no landing-page layout, new package, typography or motion defaults were imported.
- **ui-ux-pro-max** — `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md`; no declared version. Relevant quick-reference guidance informed visible labelled/unit-aware fields, clear submitting/result states, retained recovery, familiar Back navigation, separate permissions and right-aligned quantities. Desktop Admin guidance applies; mobile-only rules were not imposed.
- **impeccable 4.10.0** — `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`, with `reference/new-work.md`, `operate.md` and `craft-floor.md`. This is a pinned ordinary extension: preserve one-family typography, restrained density, content-sized scrollable dialogs and incumbent components; inspect actual render results. No concept tournament, global system rewrite or unrequested doctor repair.

Opened the actual approved Admin reference and both existing mobile reference images. Approved black/charcoal, white/grey Segoe UI, 28/40 page titles, 20/28 sections, 14/20 body/actions, 12/18 metadata, 40px controls, 8px controls/12px groups and subtle borders remain. No green theme, decorative charts, gradients or promotional copy. At 1024 the existing 72px rail, stacked details and contained table scrolling preserve readable type. Column-navigation controls expose the remaining table fields. Main and dialog scroll content has lower clearance; no fixed footer covers actions.

All 35 incumbent masters compare unchanged; the sole addition is the inherited Stock & assets sidebar variant. All 2535 tracked earlier native designs, exports, references, assets and global system files remain byte-identical. Source B09 SHA-256 is `5fb294f1112e612fc5c9ebde7bdbf110b01047f45239b9e9d4fdcfc64bdf6f05`. DESIGN.md and its mobile-oriented sidecar remain preserved; historical stage/type metadata drift is reported separately, not repaired.

The fresh post-correction Impeccable documenter completed `.impeccable/review/admin-b10/system-preservation-final.md`. It independently checked the preserved type, palette, controls, layout, all 2535 prior-file hashes, 35 incumbent masters and all 48 native/PNG delivery hashes. This ordinary extension adds no approved system or business-policy change.

## Observed corrections

The first actual exports showed a crowded four-line stock-formula cell and unnecessary archive controls on non-stock lists. Shortened the narrow quantity note, retained the complete source calculation in history, removed the inapplicable controls and clarified currency, unit and module labels. Condition/quarantine, existing write-off and submitted missing-stock events now have explicit reference, item, quantity/unit, location, actor/time and source detail. Tool availability and equipment location/custodian bindings now follow recovery/transfer state; an unassigned-custodian state is reviewable.

Initial native-action replay passed 35/36 checks and exposed a failed count outcome that could not succeed on retry. The failure now retains the count/authority and permits the next same-reference retry. Actual callbacks/bindings were read back after the fix. The current 39/39 checks include this recovery and the added condition/custody/source evidence.

The fresh finish reviewer identified one material recognition gap: the global A52 movement ledger did not name its affected stock in the visible rows. Added Washing detergent / DET-001 beside each opening, receipt, issue, return, transfer and count event; gloves / PPE-002 beside condition/write-off events; and explicit company-bin scope for reusable intake. Kept movement type, source, quantity/unit and actor/time. All 36 changed labels were read back from native nodes; recaptured A52 at 1440, 1366 and 1024 and refreshed the native overview. No action or price rule changed.

The original 8023-command drawing request completed in FigCraft but its reply timed out. Inspected the completed native undo entry and six primaries/twelve studies/twenty-two dialogs, recovered IDs from native names/parent/sibling creation order and variable names, and did not replay the drawing request. Later corrections ran in bounded batches and were read back from actual nodes.

## Verification status and limits

**Inspected-action replay:** 39/39 pass against actual native FigCraft action ASTs, without artificial re-entry delays between in-place operations. Covers source arithmetic, pending/failure/retry, duplicate identities, full/partial receipt, stock returns/location conservation, authorised count differences, stale conflicts, retained history, asset condition/custody, cost restriction, recovery/write-off eligibility, dirty dismissal and Back context. This is separate from visible native playback. Evidence: `automation/admin-b10/check-results.json`.

**Static exports:** all six main screens exported, with 1366/1024 studies and essential source/forms/financial/permission/recovery states. The fresh finish reviewer opened and validated all 46 initial packet PNGs and found one A52 item-identity fix. Its final disposition is **ship at the scored-fix scope**: that finding is resolved at 1440, 1366 and 1024, with no visible fix-induced regression. This does not constitute owner visual approval. The build thread inspected the changed three widths, refreshed overview and reopened A50 export. The overview is composed from the six actual main previews. Render provenance scan: 47 rasters, zero missing origin metadata; the extra raster is the clean-reopen check. Reviewer records: `.impeccable/review/admin-b10/finish-review.md` and `finish-verdict.md`.

**Visible connected FigCraft playback:** all six requested journeys passed in the existing Windows FigCraft presenter: partial receipt, issue supplies, count after issue, equipment damage, loss investigation and duplicate issue recovery. They ran in one connected session without authoring-state resets. The count therefore used16 recorded /14 counted after issue, retained its specific authority/history and left14 on hand. The duplicate issue reopened the original4-container movement and retained14 stock /12 available. Missing inspection/evidence validation recovered on the retained forms. At1024, Remaining columns exposed actor/time, First columns restored item references, and vertical scrolling reached the final condition/write-off sources. Evidence: `automation/admin-b10/native-playback.json`. This is prototype playback, not product-runtime certification.

**Final save/reopen:** saved 76,005,434 bytes, restored the default A50 review state and reopened the native file cleanly, with five pages and no import warnings. The reopened A50 export has identical PNG pixel data to its delivered main preview. All 2535 earlier tracked files remain identical; 35/35 incumbent component masters remain unchanged. Only B10's own clean tab was reloaded; existing owner work and earlier tabs were preserved. The delivery manifest lists 35 public previews and 12 internal size/reopen captures.

No real-browser frontend, native product runtime, OS-keyboard, screen-reader, database, accounting/payroll, bank/provider or backend tests have run. Focus/disabled treatments and size studies are design evidence, not runtime or assistive-technology certification. Fields and authority/evidence actions are explicit click-to-fill prototype fixtures.

The scenario panel contains 37 fixtures; its oversized action tree was read structurally. The 39 targeted inspected-action checks and six observed journeys do not claim exhaustive playback of every scenario button or every layout instance.

## Open policy and approval gate

O1–O8 remain unresolved. Relevant gaps include O7 opening basis, inventory/fuel costing, recognition, depreciation, valuation, loss allocation and accounting adjustments; O2 bin issuance/damage/recovery terms; financial/correction authority and final staff capability matrix; employee/customer liability, legal/disciplinary and retention policies; and final Admin-logo treatment. No fixed approval threshold, liability, new permanent role or financial recognition rule was invented.

Return B10 for owner visual approval. **Do not begin A56.** All prototypes approved → all frontends accepted with mock data → backend/provider integration.
