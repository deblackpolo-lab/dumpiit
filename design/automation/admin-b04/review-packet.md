# B04 review packet — 22 November 2026

Project root: `C:/Users/Nana Kwadwo/Documents/DumpiiT`.

Original owner request: `C:/Users/Nana Kwadwo/.codex/attachments/9a62de76-848a-42ad-94d6-bcae68929840/Pasted text.txt` (read it). Owner approves B03 visual direction and authorises exactly B04 A18–A23. All later work stays held. Follow exact register entries in `docs/DumpIt-Admin-Screen-Register-v0.1.md`. Customer/Driver acceptance and B01/B02/B03 source files/components/assets are preserved.

Artifact: `design/DumpIt-Admin-B04-A18-23-v0.1.figcraft` (native editable FigCraft, not a website). Mode **Operate**, code-led via FigCraft MCP. Image generation exists but was unnecessary; no new pictures were created. No approved comp of B04; pinned reference `design/references/Dumpiit Waste Services Dashboard.png`, prior approved exports `design/exports/admin-B03-v0.1/`. No detector/browser/native-runtime ran. This is static native design-tool authoring. Inspect the actual supplied PNGs, do not claim keyboard/ARIA/runtime checks from them.

Direction contract: `design/automation/admin-b04/surface-brief.md`, also persisted in `.impeccable/surfaces/design-dumpit-admin-b04-a18-23-v0-1-figcraft.md`. Incumbent system `DESIGN.md` (Admin foundation), `.impeccable/design.json`; preserve both. Black/charcoal/white/grey only. Segoe UI, inherited 40px controls, 80px data rows, 12px panels, 8px buttons, bounded horizontal table scrolling at 1024, stacked detail panels, visible textual states. No arbitrary art/marketing copy/new tokens.

## Required capture matrix

All paths below are under the project root. All PNGs are actual FigCraft exports; 1440/1366/1024 dimensions are design viewport studies, not browser responsiveness tests.

- Six main 1440×900: `design/exports/admin-B04-v0.1/A18.png`, `A19.png`, `A20.png`, `A21.png`, `A22.png`, `A23.png`.
- Numbered overview: `design/exports/admin-B04-v0.1/B04-A18-23-overview.png`.
- All 12 narrower studies: `.impeccable/review/admin-b04/A18-1366.png` through `A23-1366.png` and `A18-1024.png` through `A23-1024.png`.
- Essential public narrow variants: `design/exports/admin-B04-v0.1/A19-narrow-1024.png`, `A20-narrow-1024.png`, `A21-business-narrow-1024.png`, `A23-multi-area-narrow-1024.png`.
- Complete focused details (exported editable content region, not viewport screenshots): `A19-Ama-two-of-four-remaining.png`, `A19-paid-period-and-renewal.png`, `A21-multi-location-business.png`, `A23-multi-area-driver-draft.png`, `A23-revoked-profile-tasks-retained.png`, `A19-additional-paid-service.png`, `A19-expired-return-still-owed.png` in the public directory.
- Context/recovery examples in that directory: `A19-original-return-and-temporary-retrieval.png`, `A19-pending-renewal-payment.png`, `A19-proposal-save-failed.png`, `A19-proposal-recorded-no-terms-changed.png`, `A19-missed-visit-not-consumed.png`, `A21-original-and-temporary-bins.png`, `A21-pay-as-you-go-no-plan.png`, `A21-invalid-contact.png`, `A21-location-edit-snapshot-retained.png`, `A21-long-business-name.png`, `A21-FIN-restricted.png`, `A23-inactive-driver.png`, `A23-driver-deactivation-impact.png`, `A23-access-update-failed.png`, `A23-access-revoked-work-retained.png`, `A23-assigned-delivery-task.png`, `A23-SEC-restricted.png`, and `A18-state-1.png` through `A18-state-6.png`.

Required sizes are every 1440,1366,1024 study listed above. A horizontally cropped table in a 1024 viewport is intentional only where the native table has horizontal overflow and accessible navigation controls; it must remain usable and its columns readable after scrolling. Full detail may extend vertically and has a real scroll container; lack of every row in an initial viewport does not itself mean clipping, but hidden/unreachable actions do.

## Fixture truth and safeguards

Ama synthetic SUB-FEB-AMA / PP-FEB-AMA: exactly four Friday rows,5/12 February used,19 reserved,26 available. Two remaining means one reserved+one available. No inferred billing boundary/28 days/fifth/renewal credit. PAY-SUB-FEB-AMA verified synthetic receipt with no invented package amount. Pending PAY-REN-AMA01 creates no period/entitlements. Missed-visit scenario clearly labels alternative19February snapshot, releases reservation without adding or consuming credit. Additional paid proposal uses existing illustrative medium20 and does not debit/move an included row; O3 stays open.

RET-FEB-02 / Ama /22BaatsonaRoad: DMP-M01 washed/ready at depot, still owed; TMP-M01 with customer, retrieval+rubbish owed. Yaw assigned, not current physical custody of the depot original. Return owes independently of paid collection/expiry; no additional collection debit or duplicate rubbish charge. COL-M5-01 Kofi complete, DMP-M02 washing/depot original owed, DMP-M03 onsite. DEL-M5-01 MensahStores8MarketLane planned DMP-L01 delivery. Second business site12MarketLane is a new synthetic site, no operational records. New B04 period/site examples do not change the B01 daily totals.

Yaw DRV-007/EMP-007/SPF-01 has5stops,3recorded and2unfinished handovers. KwameDRV-008 busyCOL-B01-04. InactiveDRV-DEMO-09 is explicit synthetic data. SEC access capability separate from PEOPLE contact/availability. Deactivation previews obligations, validates reason, has pending/failure/retry and retains unfinished tasks/custody without auto completion/deletion/reassignment/deduction/commission. Returning to Yaw through list keeps revoked status; availability editing cannot restore authorisation. Existing commercial/booking snapshots stay separate from service-location edits.

One real configured area fixture exists: Spintex / Baatsona. Multi-area driver study reuses B02's SUB-DEMO-01 **unpublished draft**. It demonstrates selection/pending configuration, not two published operational areas. No Sector B/C introduced.

Subscription pause/cancel/config/move proposals do not apply unapproved commercial rules. O1–O8, identity/retention/legal, full staff capability matrix, payroll and final Admin logo remain unresolved. A24 onward is held. No doctor repair authorised.

## Evidence and test boundary

`check-results.json`:34 compiled native-graph checks passed after the two finish corrections. See `.impeccable/review/admin-b04/fix-response.md` and the appended scoped ship verdict. `native-trees.json` and `native-vars.json` are actual MCP inspection dumps; `simulate.mjs` evaluates the compiled actions for repeatable graph checks. These are not manual playback, browser or product-runtime tests. `capture-states.json` stores independent copied fixture states, not mutable shared snapshots.

Actual installed FigCraft playback independently observed: A18Ama→A19 four rows→reservedCOL-SUB-AMA03 detail→Back→vertical scroll to separate owed handover→customer bins→assigned driverYaw; review deactivation→reason→simulatedfailure→retry→revoked result explicitly retaining2assigned handovers. Earlier oversized short-state overlays were corrected and recaptured afterward. No OS keyboard or screen-reader claim is made.

No hook findings/detector exists for `.figcraft`. Impeccable context reported pre-existing setup drift; no repair performed. Self-check and a fresh finish review are the relevant visual gates. Fresh finish reviewer must read its own shipped definition at `C:/Users/Nana Kwadwo/.agents/skills/impeccable/agents/impeccable_finish_reviewer.toml`; parent has not read it. Craft floor `C:/Users/Nana Kwadwo/.agents/skills/impeccable/reference/craft-floor.md`. Request its five contract sections: persistence, fidelity, ceiling, material_fixes, keep; disposition ship/fix/rebuild/recapture. Save report under `.impeccable/review/admin-b04/finish-review.md` and return material findings concisely. Do not mutate designs or run a browser/tool scaffold. Owner visual approval remains pending regardless of reviewer verdict.
