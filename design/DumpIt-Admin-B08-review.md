# B08 — Expenses, suppliers and purchasing

23 November 2026. **Owner approved visual direction.** Owner request: attachment `884a16da-a54a-46cd-9fef-37cbf5f96f1c`. B07 A34–A39 v0.1 is owner approved. B08 adds A40–A45 only. A46 onward, public companion construction, frontend coding, backend/provider integration and real transactions remain held.

Active native document: `design/DumpIt-Admin-B08-A40-45-v0.2.figcraft`. The full-history `v0.1.figcraft` checkpoint is preserved. v0.2 keeps all34 shared component masters and the four B08 pages;29 copied B01–B07 screen pages were removed from this new copy only to reduce repeated editor stalls. All approved original documents, original assets and the separate owner window remain preserved. Previews remain in the original `exports/admin-B08-v0.1/` batch folder. This is a synthetic editable prototype, not an accounting application.

| Screen | Register | Purpose | Preview |
|---|---|---|---|
| A40 | AW-15.01 | Expenses | `exports/admin-B08-v0.1/A40.png` |
| A41 | AW-15.02 | Expense details | `exports/admin-B08-v0.1/A41.png` |
| A42 | AW-15.03 | Suppliers | `exports/admin-B08-v0.1/A42.png` |
| A43 | AW-15.04 | Supplier details and payables | `exports/admin-B08-v0.1/A43.png` |
| A44 | AW-15.05 | Purchases and orders | `exports/admin-B08-v0.1/A44.png` |
| A45 | AW-15.06 | Purchase details and goods receipt | `exports/admin-B08-v0.1/A45.png` |

The six primaries have separate 1366px and 1024px layout studies. Twenty-four additional dialog families include expense entry/review/categories, classification, business receipt preview, supplier contact/deactivation, order entry/approval, delivery/inspection/discrepancy, invoice review, payment allocation/status/evidence, correction/history, inventory/fuel handoff and recovery. These do not add numbered primary screens.

## B07 carry-forward

The actual saved A39 settlement actions match the approved B07 evidence. SET-DEMO-01: gross142.00 − sample fees3.00 − refunds0.00 − other adjustments0.00 = expected139.00; received139.00, difference0.00. SET-DEMO-02:20.00 −0.50 =19.50 expected; original18.50 remains unmatched with−1.00 difference. The separate justified19.50 source does not rewrite the original statement. SET-DEMO-03 has unknown fees/net/receipt and is not assigned an invented balance. The later7.00 refund does not rewrite the historical139.00 payout. A payout does not create another customer sale. No B07 correction was needed. See `automation/admin-b08/carry-forward.md` and `carry-forward-checks.json`.

## Sample relationships

- Vehicle repair EXP-REPAIR-DEMO-01:450.00 obligation,150.00 confirmed payment,300.00 outstanding. The new EXP-REPAIR-DEMO-02 study can attach its retained receipt and allocate an existing confirmed150.00 source once; it does not create a second payment or expense by reusing that source.
- PO-BIN-DEMO-01:100 reusable bins at illustrative120.00,12,000.00 order value;60 delivered/accepted and40 delivery outstanding. Its separate invoice is7,200.00 for60 bins. Supplier payment2,000.00 leaves5,200.00; the order, delivery and expense counts remain unchanged. A separate second payment can settle the remainder once.
- New PO-BIN-DEMO-02 moves from request to explicit synthetic authorised order, then a physically confirmed/inspected60-bin receipt. No invoice or payment is inferred from approval or receipt. A five-rejected-unit study records60 delivered,5 rejected,55 accepted and40 not yet delivered; an evidenced invoice for55 uses6,600.00 consistently.
- Office fuel is40 measured litres at illustrative15.00,600.00 order value. Purchasing, accepted receipt, later stock acceptance, vehicle issue and consumption remain separate. The handoff does not build B11 or duplicate purchase cost.
- A posted internet expense retains its original200.00 record and20.00 correction, with180.00 current amount/paid. Proposed corrections require a reason/authority and do not rewrite accepted evidence. Own-account transfer500.00 is not another expense.

Amounts, dates, authorisations and supplier names are synthetic. Supplier emails use `.example`. Masked business bank A and MoMo B are synthetic source accounts, not real banking details or supplier contracts. Receipt previews are editable synthetic representations, not uploaded PDFs. Fields use click-to-fill fixtures rather than production free-form input.

## Applied design guidance

- **design-taste-frontend**, `C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md` (no declared version): reference fidelity, aligned typography and spacing. Its exclusion for dashboards/tables/multi-step UI was respected; no landing-page style defaults were imported.
- **ui-ux-pro-max**, `C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md` (no declared version): grouped required fields, concise labels, visible validation/recovery, separate pending/confirmed states, consistent navigation and right-aligned monetary comparisons. Desktop Admin guidance was used for this batch.
- **impeccable4.10.0**, `C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md`: ordinary extension in Operate mode. Read the applicable new-work, operate and craft-floor guidance. The pinned surface brief inherits the approved system; no alternative identity or unrequested doctor repair. Final review and system-preservation evidence are recorded separately below.

The existing Segoe UI hierarchy, deep black/charcoal surfaces, white headings, grey secondary text, thin borders, rounded controls and monochrome navigation remain. There is no green Admin theme, decorative chart or marketing copy. The additive Expenses & purchasing sidebar variant reuses the earlier component family. Main scroll regions have48px lower content padding;1024px uses the existing rail, stacked detail groups and contained horizontal tables with explicit column-navigation controls.

## Observed corrections

Initial actual PNGs were inspected before visual diagnosis. Dates and quantity summaries had compressed word/number spacing; these were corrected. Edited supplier email values now bind to the directory as well as details. A rejected-quantity invoice now displays its actual source amount in the supplier table. Confirmed-record filtering retains approved purchases and excludes pending requests. Handoffs say Order value to avoid confusing a100-bin order total with the accepted60-bin lot cost. Concurrent-edit recovery retains the draft; duplicate goods-receipt recovery opens retained history. Payment confirmations distinguish the accepted amount from a later proposed amount.

The fresh finish reviewer found that the posted internet expense history incorrectly showed the repair fixture's450/150/300 outcome. Restored16 actual native dynamic text bindings and recaptured the source/history proofs: original200.00 minus20.00 correction equals180.00 current/paid,0.00 outstanding. The separate repair fixture stays450.00/150.00/300.00. The focused reviewer scored that fix resolved; this is not owner approval.

Fuel playback exposed another source label: Order review had a hardcoded new-bin approval reference. Bound its Case evidence to the existing selected-order approval variable. Actual native readback and the visible fuel review now show APR-PO-FUEL-01 for PO-FUEL-DEMO-01. This is one additional binding, with no layout, price, permission or business-action change. See `automation/admin-b08/approval-source-binding-evidence.json`.

Native playback then exposed stale derived controls after returning to the same primary screen. Added five lifecycle checks without the simulator's artificial re-entry delay; all five reproduced the defect before correction. Corrected the changed-state dependency updates on545 actual native action nodes, preserving business mutations and permission guards. After native readback, all51 checks pass. The visible approval-to-receipt replay now shows the receive action, and the accepted receipt returns to60 delivered/accepted and40 outstanding without creating an invoice. Editor stalls remain an editor limitation, not a successful product-runtime performance certification.

## Verification bounds

**Action graph:**39 primary,7 refinement and5 same-view lifecycle checks pass (51 total). They cover required errors, classification, confirmations, duplicate/failure/retry, partial/rejected receipts, invoices, partial/full payment, source mismatch, revoked permissions, fuel, transfers, history, retained receipts, draft recovery, filters and widths. Tests evaluate inspected native FigCraft action structures, including545 native callbacks read back after the final lifecycle correction. They are separate from visible presenter playback. See `automation/admin-b08/check-results.json`, `extra-check-results.json` and `return-check-results.json`.

**Static inspection:** inspected actual FigCraft exports of all six main screens,12 size studies and essential financial/form/recovery states. The fresh finish reviewer opened all48 captures in the initial review packet, then scored the source-history fix resolved in the recapture. The later focused approval-source check also scored resolved: fuel APR-PO-FUEL-01 and bins APR-PO-DEMO-02 are readable and unclipped. Current delivery contains52 PNGs:37 public previews and15 internal size/source/reload proofs. At1440/1366/1024, reviewed type, alignment, GH₵ formatting, supplier/item names, table columns, form labels, receipts, dialog scroll boundaries and lower action clearance. Native1024 studies use contained horizontal tables and stacked details; these are designed layouts, not proven CSS responsiveness. Final provenance scan:52 rasters,0 missing.

**Visible native playback:** all five essential journeys reached their observed final outcomes in the installed FigCraft presenter: repair expense450.00/150.00 paid/300.00 due; approved bin receipt60 of100 with40 outstanding; supplier invoice7,200.00 less2,000.00 confirmed payment =5,200.00 due; duplicate-reference rejection with recovery to the original payment; and40 L fuel purchase/accepted receipt with600.00 order value and a future-stock handoff. Scrolled A45's content to the handoff action in actual playback. Fuel issued/consumed remain Not recorded. `automation/admin-b08/playback.md` records the actual click sequence, resumed checks after corrections, editor interruptions and testing bounds. Synthetic click-to-fill fields and authority fixtures are not free-form production entry or permission grants. Not every branch was manually played.

**Save/reopen:** final v0.2 is72,515,871 bytes, five pages, reopened cleanly without warnings. Reopened A40 pixel data is identical to the delivered A40 export. The existing attached installation on7979 remains usable; no Codex settings changes or reinstall. See `automation/admin-b08/reopen-evidence.json`, `delivery-manifest.json` and `isolation-evidence.json` for paths and hashes.

**Preservation and review:** the final reopened v0.2 comparison again shows all33 approved baseline component masters identical in captured authored visual/component properties; the34th is an additive B08 sidebar variant. The earlier2,543-file comparison found no changed prior design/assets/system files. The118,018,026-byte v0.1 checkpoint still matches SHA-256 `0978c0488b846292d950e64114454228a0573433aa399c69ccaed3ed0a3e4492`. DESIGN.md and its sidecar are preserved; their pre-existing stage/type/mobile metadata drift remains reported and unrepaired. Fresh post-correction system evidence is `.impeccable/review/admin-b08/system-preservation.md`. The finish verdict in `.impeccable/review/admin-b08/finish-review.md` is **ship for the listed source-history and approval-source fixes**, not whole-surface acceptance.

**Remaining limitations:** FigCraft had repeated stalls and interrupted presenter sessions, including slow transitions in the lighter v0.2 document. Save/reload and final essential journeys succeeded; editor smoothness is not certified. The full-history v0.1 checkpoint remains available. Prototype fields, receipts and authority cases are synthetic fixtures. Narrow layouts and accessibility labels/focus treatments remain design evidence; corresponding frontend, keyboard and assistive-technology behaviour is still untested.

No real-browser product, native-product runtime, OS keyboard, screen reader, bank/MoMo/cash import, Paystack/webhook, database, live supplier payment or accounting-system tests have run. No money was moved or posted.

## Policies and approval gate

O1–O8 remain open. O6 financial authority/thresholds and O7 recognition, costing and depreciation are explicitly unresolved. Staff/employment/legal/identity/retention and final Admin-logo policies remain unresolved. Prototype capability fixtures are not permission grants or approved company thresholds. Business receipts remain linked to financial history independently of customer pickup-media deletion. No new accounting policy, rate, fee or contract was introduced.

Return B08 for owner visual approval. Do not start A46. Overall agreement: all prototypes approved → all frontends accepted with mock data → backend/provider integration.

## Owner acceptance — B09 progression

Owner attachment940d85ff-aeec-4f39-9e86-d1bd9fc45f8a approves B08 subject to the overview representing saved v0.2. The focused check passed9/9: six fresh v0.2 main renders matched delivered previews, the overview matched their fresh composition,100/60/60/40 quantities and7,200−2,000=5,200 payment relation retained with no duplicate obligation. See `automation/admin-b09/b08-carry-forward.json`. Original B08 files/evidence remain preserved; the historical pending statements describe its earlier review stage. B09 A46–A49 alone is authorised, pending its own owner review.
