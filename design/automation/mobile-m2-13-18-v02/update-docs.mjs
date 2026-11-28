import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v02/',oldDir='design/automation/mobile-m2-13-18/';
const a=JSON.parse(fs.readFileSync(dir+'final-audit.json')),r=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
if(!a.passed)throw Error('Final native audit must pass before documenting delivery.');
const skillBase='C:/Users/Nana Kwadwo/.codex/skills/';
const review=`# M2 review — Customer 13–18 and BK-07, focused v0.2 revision

Updated: 17 November 2026 UTC. **Pending owner visual approval.** This revision addresses the owner's focused feedback; it is not acceptance of M2 or the complete Customer experience. Frame 19 onward, Driver, Admin and implementation remain held.

[Editable v0.2 document](DumpIt-mobile-M2-13-18-v0.2.figcraft) · [Labelled six-screen overview](exports/mobile-M2-13-18-v0.2/M2-13-18-six-screen-overview.png) · [Previous v0.1 review](checkpoints/2026-11-17-before-13-18-v02/M2-13-18-review.md). The v0.1 document, M1 v0.4, corrected 07–12 v0.2, prior exports and original assets are preserved.

## Diagnosis and exact corrections

The v0.1 overview combined independent frozen fixtures. Inspection of the stored interactions showed conditional vehicle/washing/return routing and dependency recalculation; the differing screenshots were not proof of broken linked state. The main review now follows **one Medium-bin booking through 13 → 14 → 16 → 17 → 18**. Prices advance as the simulated customer chooses a custom date and then washing. **15 is a separately labelled loose-load branch outside customer UI.** Ordinary binned collection continues to skip vehicle selection.

| Area | v0.2 correction |
|---|---|
| Review continuity | Binned stages show one Medium, general waste, custom 24 November, one selected wash, no temporary replacement, and the same original DMP-M01 return. Subtotals progress 20 → 20 → 35 → 42 → 42. Frame 15 separately shows six loose items / No bins / included transport / 60. |
| Amount label | Replaced “Draft subtotal” with “Subtotal” in the six screens, affected variants and executable display expressions. Amounts remain visible. |
| 13 / bin rows | Each row states its collection basis: “Collection · GH₵12/bin”, 20/bin or 32/bin. The former two-sentence note is now “Company-owned bins · collection only.” Selecting capacity does not purchase a bin or transfer ownership. |
| 17 / washing | Shortened to “Selected original bins are taken away, washed and returned.” No-washing, all-bin and subset controls are retained. |
| 18 / return | Removed the redundant Available/helper line and repeated selected date/time. Selection remains on its appointment card. Original IDs, no-further-paid-collection information, unavailable cards and recovery feedback remain. Temporary selection conditionally shows its collection at return. |
| Collection dates | All 11 main/state/layout/overview date scenes display 20, 21, 24, 27 November. Existing date IDs, regular/custom status, availability and surcharge actions remain unchanged. |
| Vehicle classes | The existing first illustration depicts a small open-bed commercial truck, so it is named **Open-bed truck**. The enclosed option is **Box truck**. Included transport and the illustrative +24 upgrade remain explicit; original artwork is unchanged. No payload or operating limit was approved. |
| BK-07 | Seven separate optional/selected/declined/unavailable/partial/compact/enlarged exports remain. Optional starts at quantity zero. The exact new-rubbish inclusion remains visible near the fee. |

Paid washing and replacements remain unselected in live defaults and when a new request enters from 12. Selected-state exports show explicit simulated choices. Scenario IDs, assumptions and O1–O8 annotations stay outside phone screens.

## Main screens and preview composition

| Number / inventory ID | Purpose | Live root | Preview |
|---|---|---:|---|
| 13 / BK-02 | Choose bins | 4882 | [PNG](exports/mobile-M2-13-18-v0.2/13-bk-02.png) |
| 14 / BK-03 | Waste contents | 4945 | [PNG](exports/mobile-M2-13-18-v0.2/14-bk-03.png) |
| 15 / BK-04 | Collection vehicle — separate loose branch | 4992 | [PNG](exports/mobile-M2-13-18-v0.2/15-bk-04.png) |
| 16 / BK-05 | Collection date | 5033 | [PNG](exports/mobile-M2-13-18-v0.2/16-bk-05.png) |
| 17 / BK-06 | Bin washing — simulated selected state | 5078 | [PNG](exports/mobile-M2-13-18-v0.2/17-bk-06.png) |
| 18 / BK-08 | Same original-bin return | 5144 | [PNG](exports/mobile-M2-13-18-v0.2/18-bk-08.png) |

The editable overview copies remain 7816 / 7879 / 7926 / 7967 / 8012 / 8081. They are frozen stage captures; the six live roots keep their bindings and interactions. Overview arrangement is 13, 14, 16 on the first row, 17 and 18 on the second, with the separate 15 branch labelled beside them. These are progressive selections in one binned example, not a claim that a paid add-on is preselected at entry.

Coverage remains **6 primary + 33 state + 9 compact + 9 enlarged scenes**, **7 variants of the one BK-07 family**, 6 overview copies and the outside-phone boundary. The programme still has **60 primary screens and 22 sheet families**. [Native register](automation/mobile-m2-13-18-v02/screen-ids.json) · [Primary ledger](mobile-design-register.csv) · [Sheet ledger](mobile-sheet-register.csv).

Eight existing single-Medium washing/return state or layout scenes now also use the custom-date A/B/C basis: no replacement42, washing removed35, original return42, with temporary50, no appointments42, pay-as-you-go without future collection42, and compact/enlarged return42. [Aligned-variant record](automation/mobile-m2-13-18-v02/variant-alignment-plan.json). Dedicated multi-bin states retain their clearly different quantities and existing regular-date fixtures; the changed-return-availability state deliberately uses regular27November, without the custom fee, because that date triggers its unavailable appointment. These are variant coverage, not consecutive steps in B.

[Compact overview](exports/mobile-M2-13-18-v0.2/M2-compact-overview.png) and [enlarged overview](exports/mobile-M2-13-18-v0.2/M2-large-overview.png) are **layout coverage with independent fixtures**, not another serial booking walkthrough. Lower-scroll studies for 13/14/17 preserve access to content under a fixed subtotal/action region. They are static studies, not native Dynamic Type or keyboard tests.

## A / B / C price and return scenarios

All amounts are **existing illustrative prototype rates, not approved commercial prices**: Medium collection20, custom date15, Medium wash7 and Medium temporary replacement8, in GHS.

| Scenario | Selected state and subtotal | Return | Focused renders |
|---|---|---|---|
| A | Medium20 + custom15; no washing = **35** | Skip 18 | [16 / 35](exports/mobile-M2-13-18-v0.2/scenarios/A-16-custom-date-35.png), [17 / no washing / 35](exports/mobile-M2-13-18-v0.2/scenarios/A-17-no-washing-35.png) |
| B | Same20 +15 + one wash7, no replacement = **42** | Same original DMP-M01; selected Mon30 return | [17 / 42](exports/mobile-M2-13-18-v0.2/scenarios/B-17-washing-42.png), [18 / 42](exports/mobile-M2-13-18-v0.2/scenarios/B-18-original-return-42.png) |
| C | B42 + one optional temporary8 = **50** | Original return and temporary retrieval remain owed | [BK-07 / fee8](exports/mobile-M2-13-18-v0.2/scenarios/C-BK07-selected-fee-8.png), [17 / 50](exports/mobile-M2-13-18-v0.2/scenarios/C-17-washing-temporary-50.png), [18 / 50](exports/mobile-M2-13-18-v0.2/scenarios/C-18-original-return-temporary-50.png) |

Removal/revalidation captures: [Temporary declined →42](exports/mobile-M2-13-18-v0.2/scenarios/R1-temporary-declined-42.png), [Washing removed / custom retained →35](exports/mobile-M2-13-18-v0.2/scenarios/R2-washing-removed-custom-retained-35.png), [Changed collection invalidates return](exports/mobile-M2-13-18-v0.2/scenarios/R3-date-change-return-invalidated-35.png).

These PNGs are **native renders of states corroborated by the actual click playback below**. They are not raw presenter screenshots and are not being used as a substitute for playback. [Scenario values and source roots](automation/mobile-m2-13-18-v02/scenario-manifest.json).

## BK-07 review deliverables

| State | Native root | Separate preview |
|---|---:|---|
| Optional / unselected | 7413 | [PNG](exports/mobile-M2-13-18-v0.2/sheets/bk-07-optional.png) |
| Selected, quantity1 / fee8 | 7458 | [PNG](exports/mobile-M2-13-18-v0.2/sheets/bk-07-selected.png) |
| Declined | 7503 | [PNG](exports/mobile-M2-13-18-v0.2/sheets/bk-07-declined.png) |
| Unavailable | 7548 | [PNG](exports/mobile-M2-13-18-v0.2/sheets/bk-07-unavailable.png) |
| Partial stock | 7593 | [PNG](exports/mobile-M2-13-18-v0.2/sheets/bk-07-partial-availability.png) |
| Compact selected | 7638 | [PNG](exports/mobile-M2-13-18-v0.2/sheets/bk-07-compact-selected.png) |
| Enlarged selected | 7683 | [PNG](exports/mobile-M2-13-18-v0.2/sheets/bk-07-enlarged-selected.png) |

**“Includes any new rubbish inside the temporary bin when we collect it.”** This remains visible near the fee in all seven scenes. No selection means no fee. Declining keeps washing and original return. There is no second retrieval-rubbish charge and no new paid pickup required for return.

## Actual verification and corrections during the revision

**Stored-interaction inspection:** v0.1 snapshot differences came from separate fixtures. The native recalculation preserves a valid Date when washing is removed, clears dependent temporary/return choices and charges, and explicitly invalidates incompatible return appointments. The approved copy changes do not change numerical pricing or eligibility actions.

**Static inspection:** inspected actual v0.2 main/overview exports, vehicle names/images, BK-07 enlarged/selected/availability scenes, compact/enlarged coverage and the focused scenario captures. Checked collection-price labels, ownership copy, date chronology, selection visibility, subtotal values, short return copy, retrieval information, wrapping and fixed controls. Clipping at a scroll viewport in upper compact/enlarged studies is intentional and has corresponding lower-scroll studies; it is not proof of a native scroll/keyboard test.

**Issues caught and corrected:** the initial grouped date move retained source order, so individual card moves were used and the final order was confirmed in every affected native scene. The copy edit detached seven live subtotal character bindings; actual playback exposed a selected custom date with a stale20 label. The seven original PriceText bindings were restored. Replayed scenarios then visibly calculated35/42/50 and the final audit finds **no lost binding**. The declined/unavailable static BK-07 Use buttons were also dimmed at quantity zero to match the disabled live state; those static buttons have no stored action. These are revision issues that were repaired, not evidence that v0.1's mixed overview had been a broken flow.

**FigCraft playback actually performed:** actual stored controls were clicked in the existing visible Windows FigCraft0.18.1 presenter. [Detailed playback record](automation/mobile-m2-13-18-v02/playback-observations.json).

| Check | Observed result |
|---|---|
| Ordinary path | 12 enters empty13; choose Medium, 14 retains it and skips15. After the binding repair, select custom24Nov in16:35;17 shows no washing/35 and goes directly to the frame19 boundary. |
| B | Outside-phone available-custom reviewer launcher seeds one Medium/date, with no paid add-on selected. Click washing plus:7 fee and42 subtotal.18 retains DMP-M01, no temporary, selectable Mon30. Back retains42/washing. |
| C | BK-07 opens at quantity0/fee0/Use disabled with inclusion visible. Click quantity1:fee8. Use returns to17 at50;18 retains the valid return, DMP-M01, one replacement, retrieval information and50. |
| Back/date continuity | Select Dec2 return, Back through17 to16 retains service choices/custom24Nov/50. Change to regular27Nov:35, clear incompatible return and show feedback.18 has no selection and Dec2 Unavailable. Restoring custom24Nov gives50 without silently restoring the invalidated return. |
| Removal | Continue without replacement changes50→42, keeps wash1 and original-return obligation. Select a valid return again, Back and No washing changes42→35, clears dependent controls/return and shows feedback. Back to16 still shows selected custom24Nov/35; Forward skips18. |
| Separate loose branch | Six boxes/60cm, No bins,60 through13–15; correct open-bed/box-truck names. Custom24Nov gives75. Clicking unavailable21Nov retains24Nov/75 and feedback. Continue skips17/18 to boundary. |

Reviewer launchers seed fixtures outside customer UI. Not every stored stock/error/included-plan/Shop/layout interaction was click-replayed in this focused pass. Previous broader v0.1 coverage remains historical evidence, not a claim of new v0.2 testing.

**Save/reopen/preservation:** final native document **${a.native.reopenedDocument}**, clean, **${a.native.bytes.toLocaleString('en-US')} bytes**,16 pages,8,405 nodes,8 embedded images. All35 original manifest file hashes are unchanged. All original nodes/bindings and the owner's captured unsaved prototype settings are retained.78 required unique PNG paths exist:68 batch/layout/state/overview exports plus10 focused scenario renders. All11 date lists are chronological and paid-addon defaults are zero. [Native source](automation/mobile-m2-13-18-v02/native-inspection.json) · [Final audit](automation/mobile-m2-13-18-v02/final-audit.json). The captured unsaved-settings checkpoint is in checkpoints/2026-11-17-before-13-18-v02/.

## Applicable installed skills and visual decisions

| Exact skill | Actual location / version | Applied here |
|---|---|---|
| design-taste-frontend | ${skillBase}design-taste-frontend/SKILL.md; no version declared | Compatible incumbent-preservation, type/alignment/spacing and image-reference principles. Its stated scope excludes native/multistep UI, so no marketing layout, stack or palette defaults were imported. |
| ui-ux-pro-max | ${skillBase}ui-ux-pro-max/SKILL.md; no version declared | Mobile references/pro-rules.md: predictable Back, visible prices/selection, adequate controls, fixed-action clearance, state retention and feedback. Existing structure and components are preserved. |
| impeccable | ${skillBase}impeccable/SKILL.md;4.0.4 | reference/polish.md and craft-floor.md: narrow refinement, essential copy, factual labels, imagery/class agreement and bounded render/interaction checks. The previous independent v0.1 finish review is historical; this revision does not claim a new independent handoff. |

The approved black/charcoal/white/Poppins direction and restrained green are unchanged. Logo remains Splash-only. References and company-owned bin/vehicle artwork remain unchanged; truck names align with existing assets. [DESIGN.md](../DESIGN.md) and [native system record](automation/mobile-m2-13-18-v02/observed-system.json) reflect the corrections. No frontend scaffold or website detector was created.

## Proposed data and remaining limits

[Mock configuration](automation/mobile-m2-13-18-v02/mock-config.json) retains existing illustrative rates, structured measurement toggles, material/vehicle compatibility and collection/return dates. O4 scores, limits and accepted-material examples remain proposals. O5 return appointments are demonstration availability, not a guaranteed turnaround/following-week promise. Included-plan/custom-date policy remains O1/O3; no entitlement is consumed, moved or cancelled. The return of the same originals and all-new-rubbish inclusion are confirmed requirements.

**O1–O8 remain unresolved. No technical blocker remains for visual review.** This batch still needs owner visual approval; complete Customer acceptance is later. No Android/iOS/React Native runtime, OS keyboard, Dynamic Type, VoiceOver/TalkBack/screen-reader, real OS permission, provider, backend, payment or actual booking tests were performed. Static images and FigCraft playback establish none of those results.

Frame19 onward/Driver/Admin remain held. All prototypes approved → all frontends accepted with mock data → backend integration.
`;
fs.writeFileSync('design/M2-13-18-review.md',review);
// Update active pointers without replacing unrelated decisions or implementation boundaries.
for(const file of ['AGENTS.md','PRODUCT.md','DESIGN.md','design/README.md','docs/DumpIt-mobile-design-order.md']){let s=fs.readFileSync(file,'utf8');s=s.replaceAll('DumpIt-mobile-M2-13-18-v0.1.figcraft','DumpIt-mobile-M2-13-18-v0.2.figcraft').replaceAll('exports/mobile-M2-13-18-v0.1/','exports/mobile-M2-13-18-v0.2/');
 if(file==='DESIGN.md'){s=s.replace('Its finish-review disposition is **SHIP for static prototype delivery only**, with two findings resolved; this is not owner acceptance or runtime/accessibility certification.','The focused v0.2 revision has static and actual FigCraft playback evidence; owner visual approval remains pending. The v0.1 independent finish review is historical, not a new v0.2 verdict.').replaceAll('design/automation/mobile-m2-13-18/observed-system.json','design/automation/mobile-m2-13-18-v02/observed-system.json').replace('Draft subtotal and Continue','Subtotal and Continue').replace('The six-screen overview uses staged editable copies with bindings/interactions removed so later washing choices cannot leak into earlier previews; the six live primary frames remain interactive.','The six-screen overview uses a coherent binned journey through 13/14/16/17/18, with 15 separately labelled as a loose-load branch outside customer UI. Frozen editable copies prevent later choices leaking into earlier previews; live primary frames remain interactive. Amounts use Subtotal, collection rows state the collection basis, and return avoids repeating the selected card. Conditional temporary-bin retrieval remains essential service information.');}
 if(file==='design/README.md')s=s.replace('`automation/mobile-m2-13-18/` contains the current registry, inspection, export records, playback observations and preservation audit.','`automation/mobile-m2-13-18-v02/` contains current focused-revision evidence and A/B/C scenario captures. `automation/mobile-m2-13-18/` preserves the prior v0.1 evidence.');
 fs.writeFileSync(file,s);
}
let decisions=fs.readFileSync('docs/DumpIt-decisions.md','utf8');const marker='## Latest owner decisions';const note=`\n\n### Focused Customer 13–18 / BK-07 revision — 17 November 2026\n- Owner requested a focused revision, not visual approval. Active document is design/DumpIt-mobile-M2-13-18-v0.2.figcraft; preserve v0.1, prior batches/assets and existing unsaved prototype settings.\n- Review 13/14/16/17/18 as one binned example; label15 as a separate loose-load branch outside customer UI. Ordinary collection still skips vehicle selection.\n- Use Subtotal, clear per-bin collection rates, concise ownership/washing copy, and appointment-card selection without duplicate return date/Available lines. Sort the existing dates20/21/24/27 without changing availability. Match Open-bed truck/Box truck names to the existing illustrations.\n- Demonstrate existing sample scenarios35(no wash),42(wash/no replacement),50(wash plus optional8 replacement), with retained custom-date fee and clearing of removed dependent selections. These are illustrative prices only; no commercial or O1–O8 policy approval.\n- Same originals return, optional temporary-bin new-rubbish inclusion remains, no second retrieval charge/new paid pickup. Frame19 onward/Driver/Admin/implementation stay held.\n`;
if(!decisions.includes('### Focused Customer 13–18 / BK-07 revision'))decisions=decisions.replace(marker,marker+note);fs.writeFileSync('docs/DumpIt-decisions.md',decisions);
const oldSidecar=JSON.parse(fs.readFileSync(oldDir+'observed-system.json'));oldSidecar.source={...oldSidecar.source,artifact:'design/DumpIt-mobile-M2-13-18-v0.2.figcraft',inspection:dir+'native-inspection.json',register:dir+'screen-ids.json',finalAudit:dir+'final-audit.json',playback:dir+'playback-observations.json',finishReview:'v0.1 independent review historical; v0.2 focused static inspection and actual playback complete, pending owner visual approval'};oldSidecar.generatedAt='2026-11-17';oldSidecar.extensions.focusedRevision={overview:'Coherent binned13/14/16/17/18;15 separate loose-load branch',subtotalLabel:'Subtotal',scenarioTotals:{A:35,B:42,C:50},dateOrder:[20,21,24,27],vehicleLabels:['Open-bed truck','Box truck'],paidAddonDefaults:'Unselected',conditionalRetrievalNodes:Object.entries(r.revisionAliases).filter(([k])=>k.startsWith('retrievalHint')).map(([,id])=>id),nativeReopenedClean:true,nativeDocument:a.native.reopenedDocument};fs.writeFileSync(dir+'observed-system.json',JSON.stringify(oldSidecar,null,2));
const config=JSON.parse(fs.readFileSync(oldDir+'mock-config.json'));config.compatibility=config.compatibility.replace('Pickup','Open-bed truck').replace('box vehicle','Box truck');config.vehicleDisplayNames={included:'Open-bed truck',upgrade:'Box truck',note:'Names match existing catalogue artwork; no new fleet or payload policy approved.'};fs.writeFileSync(dir+'mock-config.json',JSON.stringify(config,null,2));
console.log('Review, active scope pointers, decisions, native sidecar and mock-data record updated.');
