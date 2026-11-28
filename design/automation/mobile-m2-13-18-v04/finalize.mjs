import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v04/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),a=JSON.parse(fs.readFileSync(dir+'final-audit.json'));
const write=(p,s)=>fs.writeFileSync(p,s),p='exports/mobile-M2-13-18-v0.4/';
const playback={date:'2026-11-17',application:'Installed Windows FigCraft0.18.1, attached7979',method:'Actual Sky clicks and wheel scrolling in visible FigCraft presenters. Reviewer fixture starts and explicitly sized studies are prototype aids, not mobile runtimes.',checks:[
 {name:'Normal13 quantities',observed:'Small plus/minus:0→1→0 and20→32→20. Medium plus/minus:1→2→1 and20→40→20. Scroll down exposes the complete Large card, both controls and clearance above the fixed summary. Large plus/minus:0→1→0 and20→52→20. Heading/location and footer stay fixed.'},
 {name:'Binned forward path',observed:'Continue13→14 retains one Medium/general waste/20. Continue14 skips15 to16. Choose custom24Nov:35. Continue17 starts with No washing highlighted, qty0 and35.'},
 {name:'One eligible bin / all selected',observed:'Medium washing plus givesqty1, washing7, subtotal42 and All bins highlighted. No washing becomes neutral. Back16 retains selected24Nov and42; Continue17 retainsqty1/42 and All bins.'},
 {name:'Partial and all multi-bin washing',observed:'Existing outside-phone Multiple bins/wash subset launcher seeds Small1/Medium2 with wash0/1: neither preset highlighted, washing7 and59. Click All bins: Small1/Medium2 selected, washing18 and70, All bins highlighted. No washing:qty0/0 and52, No washing highlighted, replacement/return-cleared feedback. Selecting All again confirms qty1/2,18 and70 agree.'},
 {name:'Compact13 study6815',observed:'375×667 design study: actual wheel scrolling reaches the end and exposes the full Large card and plus/minus above the fixed footer. Large plus/minus changes0→1→0 and20→52→20. All three options can be reached through the scroll region.'},
 {name:'Enlarged13 study7114',observed:'390×844 explicit enlarged-text study: wheel scrolling reaches the complete172-high Large card, including both52-high quantity targets and24 bottom padding. Large plus/minus changes0→1→0 and20→52→20.'},
 {name:'Static visual review',observed:'Inspected actual13/15 exports, full-Large focus, All/partial/No-washing focus, compact/enlarged overviews and final six-screen overview. Vehicle illustrations larger with retained radio and included/upgrade wording. Confirmed scrolled13 overview shows all three complete cards. Final No-washing capture checked after confirmation export.'}
],notClaimed:['The compact/enlarged quantity studies exercise scroll and quantity actions; their other static controls do not constitute a complete size-specific journey.','Vehicle branch logic was source-compared against v0.3; no new full loose-load click replay in this pass.','Not every error, stock, included-plan, Shop or return branch was click-replayed in v0.4.','No native Android/iOS runtime, OS keyboard, Dynamic Type, screen-reader, provider, booking or backend tests.']};
write(dir+'playback-observations.json',JSON.stringify(playback,null,2));
write(dir+'layout-assessment.md',`# Read-only layout assessment\n\nA separate agent inspected actual v0.3 exports and native geometry before edits. It identified zero bottom padding on the bin content, permanent Secondary presentation on All bins despite existing AllWashing state, and104×104 vehicle slots within160-high rows. It recommended preserving bin card sizes and price-to-stepper gaps, reclaiming header space, adding16–24 bottom padding, binding selected-All visuals, and giving vehicle images more presence in shorter normal rows.\n\nThe primary agent independently checked native geometry/bindings, then performed the actual edits, batched export inspection and recorded playback. This is a focused layout assessment, not a new complete independent acceptance review.\n`);
fs.copyFileSync('design/automation/mobile-m2-13-18-v03/mock-config.json',dir+'mock-config.json');

write('design/M2-13-18-review.md',`# M2 review — Customer 13–18 / BK-07, final refinement v0.4

Updated: 17 November 2026 UTC. **Pending owner visual approval.** The owner has not accepted M2. Frame 19 onward, Driver, Admin, application implementation and backend integration remain held.

[Editable v0.4 document](DumpIt-mobile-M2-13-18-v0.4.figcraft) · [Updated six-screen overview](${p}M2-13-18-six-screen-overview.png) · [Preserved v0.3 review](checkpoints/2026-11-17-before-13-18-v04/M2-13-18-review.md).

## Exact changes

|Area|Revision|
|---|---|
|Choose bins scrolling|Kept the148/172-high cards and18/22 price-to-stepper gaps. Moved scrolling content24 points upward after removing the repeated service line; added24 bottom content padding. The scroll viewport ends14 points before the fixed subtotal bar. All three bin options and each quantity control are reachable.|
|Overview / full Large preview|13 in the overview is explicitly labelled **scrolled list**. At a real60-point scroll position it shows all three complete bin cards. This is a review capture; the live main13 still starts at its Bins/Loose load segment. The segment was not deleted.|
|Washing presets|Connected a selected Primary All bins presentation to existing AllWashing99 and the existing All action. Updated all11 washing main/state/layout/overview scenes. Zero highlights No washing; all eligible quantities highlights All bins; partial selects neither. One Medium eligible/one washed now visibly highlights All bins.|
|Heading context|Removed the repeated funding/service line from13–18. Quiet Home/Shop and Spintex / Baatsona remain; Shop retains Mensah Stores. Original Funding and full Context variables are preserved. No service or pricing rule was removed.|
|Vehicle cards|Artwork slots grow104→128 wide at their original component aspect ratio; normal rows reduce160→144 high and enlarged rows184→176. Names, included/upgrade text and radio positions share aligned columns. Coloured artwork, exact labels and illustrative +24 upgrade remain.|
|Design language|Black/charcoal, white type, readable secondary text, green/yellow/red bins, coloured trucks, rounded corners, subtle borders, contained subtotal and Continue remain. No new decorative card, gradient, illustration or promotional copy.|

Booking funding remains in state and must be clearly shown in **BK-10 / Review booking** when its later batch is authorised. BK-10 is still held; this revision does not create that screen. Included-plan Covered/Extras display and existing eligibility, optional washing/replacement, same-original return and all-new-rubbish inclusion remain intact.

## Six main screens and focused previews

|Number / inventory ID|Purpose|Live root|Preview|
|---|---|---:|---|
${r.screens.filter(s=>s.group==='main').map(s=>`|${s.number} / ${s.id}|${s.title}|${s.root}|[PNG](${p}${s.number}-${s.id.toLowerCase()}.png)|`).join('\n')}

Focused evidence: [Entire Large card / all three bin cards](${p}focused/13-large-bin-full.png) · [One-of-one All bins selected](${p}focused/17-all-bins-selected.png) · [Partial selection](${p}focused/17-partial-selection.png) · [No washing selected](${p}focused/17-no-washing-selected.png).

[Compact overview](${p}M2-compact-overview.png) · [Enlarged-text overview](${p}M2-large-overview.png) · [Compact lower bin view](${p}compact/13-bk-02-compact-lower-scroll-study.png) · [Enlarged lower bin view](${p}large-text/13-bk-02-large-lower-scroll-study.png).

Overview remains one Medium binned progression13 →14 →16 →17 →18 at20 →20 →35 →42 →42, with15 separately labelled as a six-item loose-load branch at60. Selected paid choices are simulated customer decisions, never entry defaults. Main13 remains4882; main17 remains5078. The normal lower review copy remains8625. Compact6815 and enlarged7114 are existing layout studies with newly connected quantity/scroll playback, not new main screens or full alternate journeys.

Coverage remains6 main +33 states +9 compact +9 enlarged,7 scenes of the single BK-07 family,6 overview copies and one normal lower-position study. Programme counts remain60 main screens and22 sheet families.71 updated PNGs were exported. [Native register](automation/mobile-m2-13-18-v04/screen-ids.json).

## Actual inspection and playback

**Static inspection:** inspected actual main13/15 renders, full-Large and All/partial washing previews, compact/enlarged overviews and the final overview/No-washing capture. Reviewed grouping, preserved price/stepper spacing, scroll clearance, radio alignment, truck-name wrapping and amounts. The first export still cut the Large card in the overview's upper scroll capture; the confirmation capture now uses the labelled60-point scroll position, without shrinking cards or changing the live entry layout.

**Actual FigCraft playback:** clicked existing controls and used wheel scrolling in the visible installed Windows FigCraft0.18.1 presenter. These are observed prototype results:

|Check|Observed result|
|---|---|
|Normal bin quantities|Small0→1→0 gave20→32→20; Medium1→2→1 gave20→40→20. Scrolled to Large, operated plus/minus0→1→0:20→52→20. Complete Large card stayed above the fixed footer.|
|Forward / Back retention|One Medium/general waste retained through13→14; ordinary path skipped15. Custom24Nov made35. Washing one Medium made42 and All active. Back16 kept the custom date/42; Forward17 kept wash1/All/42.|
|Zero / one-of-one|Initial17 had No washing active, quantity0 and35. The washing plus produced quantity1, fee7, subtotal42 and All bins active.|
|Partial / all / zero|Existing multi-bin reviewer fixture: Small1/Medium2, wash0/1, neither preset, fee7 and59. All selected qty1/2, fee18 and70. No washing cleared both quantities, highlighted No washing and returned52. Re-selecting All confirmed quantities/fee/70 agree.|
|Compact and enlarged|Actual scrolling reached the full Large card in both existing size studies. Large plus/minus worked in each and changed20→52→20. Fixed controls remained separate from scrolling content.|
|Vehicle composition|Actual normal, compact and enlarged exports inspected for image presence, title/price grouping, radio alignment and readability. Original transport actions/price expressions were source-compared; a new full loose-load click replay was not performed.|

[Detailed playback record](automation/mobile-m2-13-18-v04/playback-observations.json). Not every stock, error, included-plan, Shop or return branch was clicked again. Earlier v0.3/v0.2 evidence is historical. Compact/enlarged studies exercise quantity actions and scrolling only; they are not complete native mobile journeys. No Android/iOS runtime, OS keyboard, Dynamic Type, TalkBack/VoiceOver or screen-reader testing was performed.

## Native geometry, preservation and save/reopen

|13 layout|Viewport height|Content height / maximum scroll|Clearance at scroll end|
|---|---:|---|---|
|Normal390×844|482|552 /70|24 content padding +14 before subtotal|
|Compact375×667|305|552 /247|24 content padding +14 before subtotal|
|Enlarged390×844|474|624 /150|24 content padding +14 before subtotal|

All use vertical overflow and independent fixed subtotal/Continue. Original card padding, image/text alignment and below-price quantities remain. Native geometry/binding inspection is the mechanical check here; an HTML/CSS detector cannot certify this native FigCraft artifact. A separate read-only [layout assessment](automation/mobile-m2-13-18-v04/layout-assessment.md) informed the targeted fixes; no new complete independent acceptance review is claimed.

Saved and reloaded clean as native document${a.native.reopenedDocument}: ${a.native.bytes.toLocaleString('en-US')} bytes,16 pages,${a.native.nodes.toLocaleString('en-US')} nodes,13 embedded images. All43 preserved native/asset/reference files match their before hashes, including v0.3 and all earlier revisions. All original nodes and captured prototype settings remain. The checkpoint is in checkpoints/2026-11-17-before-13-18-v04/.

Every original pricing/eligibility/navigation interaction compares unchanged after excluding display-only actions118–123. The12 newly added study quantity actions and selected-All action reuse original operations. Original Funding and full Context variables are unchanged. Seven live heading bindings intentionally move from Context64 to location-only121; no other original binding is lost. Only the existing display viewport-height default changes458→482. [Final audit](automation/mobile-m2-13-18-v04/final-audit.json).

## Installed guidance applied

|Exact skill / actual location|Version / concrete decision|
|---|---|
|ui-ux-pro-max — C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; references/pro-rules.md|No version declared. Mobile scroll/fixed-bar insets, stable touch targets, truthful selection feedback and retained Back state. Applied to actual native geometry and playback.|
|impeccable — C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md; reference/layout.md, polish.md, craft-floor.md and android.md|4.0.4. Preserve the visual world; diagnose grouping/overflow and missing state presentation; inspect renders and correct in one confirmation pass.|
|design-taste-frontend — C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md|No version declared. Only compatible incumbent alignment/spacing principles. Its explicit native/multistep exclusion means no website layout or palette defaults were imported.|

## Remaining limits and approval

**M2 remains pending owner visual approval.** No technical blocker remains for this batch. Runtime scrolling, OS insets/keyboard, platform targets, system text scaling and assistive-technology semantics still require later frontend testing. Final booking review must explicitly present the retained service/funding choice when BK-10 is authorised.

[Mock configuration](automation/mobile-m2-13-18-v04/mock-config.json) is copied unchanged: all prices, vehicle/load limits and appointment examples remain illustrative, not approved business rates. O1–O8 remain unresolved, including included-plan/custom-date handling, proposed compatibility limits and return timing/availability. No fees, booking, payment, live provider or backend effect was introduced.

Frame19 onward, Driver, Admin and backend development remain held. All prototypes approved → all frontends accepted with mock data → backend integration.
`);

for(const file of ['AGENTS.md','PRODUCT.md','design/README.md','design/Open-DumpIt-FigCraft.ps1','DESIGN.md']){
 let t=fs.readFileSync(file,'utf8').replaceAll('DumpIt-mobile-M2-13-18-v0.3.figcraft','DumpIt-mobile-M2-13-18-v0.4.figcraft');
 if(file==='design/README.md')t=t.replaceAll('exports/mobile-M2-13-18-v0.3/','exports/mobile-M2-13-18-v0.4/').replace('`automation/mobile-m2-13-18-v03/` contains current layout, preservation, static inspection and actual playback evidence.','`automation/mobile-m2-13-18-v04/` contains current scroll/selection refinement, preservation, static inspection and actual playback evidence. `automation/mobile-m2-13-18-v03/` preserves the prior layout revision.');
 if(file==='DESIGN.md'){
  t=t.replace('The v0.3 layout revision has static inspection and actual FigCraft playback evidence','The v0.4 layout/selection revision has static inspection and actual FigCraft playback evidence').replace('not a new v0.3 verdict','not a new v0.4 verdict').replaceAll('mobile-m2-13-18-v03/observed-system.json','mobile-m2-13-18-v04/observed-system.json');
  t=t.replace('Keep Home/Shop, Spintex / Baatsona, service type and the selected load visible across dependent choices; show invalidation beside the choice that needs attention.','Keep Home/Shop, Spintex / Baatsona and the selected load visible across dependent choices; retain funding/service choice in state and present it clearly at final booking review instead of repeating it under every13–18 heading. Show invalidation beside the choice that needs attention.');
  t=t.replace('### Optional washing and temporary bins','### Final13–18 layout and selection refinement — v0.4\n\nThe location-only header removes the repeated service line; original funding and full service context remain in state for the later BK-10 review. Content begins at184 normal/compact or192 enlarged,24 points earlier. Choose bins keeps its card interiors and adds24 bottom content padding, with14 between the viewport and fixed subtotal. At scroll end the complete Large card has38 points of clearance before the summary. The overview uses a labelled60-point scroll capture to show all three complete cards; live entry still exposes the Bins/Loose load segment.\n\nWashing presets reflect quantity state: zero selects No washing, all positive eligible quantities selects All bins, partial selects neither. The selected All appearance uses the existing Primary component and AllWashing variable; rates/actions are unchanged. Vehicle slots are128 wide at the source aspect ratio, in144-high normal/176-high enlarged rows. The two existing upper bin layout studies have quantity/scroll playback; their remaining static controls are not complete alternate flows.\n\n### Optional washing and temporary bins');
 }
 write(file,t);
}
for(const file of ['design/mobile-design-register.csv','design/mobile-sheet-register.csv'])write(file,fs.readFileSync(file,'utf8').replaceAll('M2 13–18 v0.3 layout revision','M2 13–18 v0.4 final layout/selection revision'));
const order='docs/DumpIt-mobile-design-order.md';write(order,fs.readFileSync(order,'utf8').replace('the v0.3 layout revision of Customer','the v0.4 layout/selection revision of Customer'));
const decisions='docs/DumpIt-decisions.md';write(decisions,fs.readFileSync(decisions,'utf8').replace('## Latest owner decisions','## Latest owner decisions\n\n### Customer13–18 final layout / selection-state refinement —17 November2026\n\n- Owner considers v0.3 improved but has not approved M2. Active revision is design/DumpIt-mobile-M2-13-18-v0.4.figcraft; preserve v0.3 and earlier native files/assets.19 onward, Driver, Admin and backend stay held.\n- All bin options and quantity controls must be reachable by genuine scrolling, with sufficient bottom inset and no fixed-footer overlap, including compact/enlarged layouts. Keep card interiors and below-price controls.\n- Washing presets must agree with quantities and charges: zero → No washing; every eligible bin → All bins; partial → neither. Washing remains optional and unselected by default.\n- Remove repeated Pay as you go from13–18 headings; retain useful quiet location context and funding/service in booking state. Present that arrangement clearly at final BK-10 review when authorised.\n- Refine coloured vehicle image/name/price/radio balance, preserving the loose-load branch and all sample price rules. Keep the established dark component language and product colours. No new rates or O1–O8 policies are approved.\n'));
const observed=JSON.parse(fs.readFileSync('design/automation/mobile-m2-13-18-v03/observed-system.json'));
observed.schemaVersion=4;for(const[k,v]of Object.entries(observed.source))if(typeof v==='string')observed.source[k]=v.replaceAll('mobile-m2-13-18-v03','mobile-m2-13-18-v04').replace('13-18-v0.3.figcraft','13-18-v0.4.figcraft');
observed.source.finishReview='v0.4 focused read-only layout assessment, primary native geometry/render review and actual targeted playback; no complete independent acceptance review; owner approval pending';
observed.extensions.layoutRevision={...observed.extensions.layoutRevision,contentTopNormal:184,contentTopEnlarged:192,binContentBottomPadding:24,viewportToSubtotalGap:14,normalBinViewport:482,compactBinViewport:305,enlargedBinViewport:474,overview13ScrollOffset:60,vehicleImageWidth:128,normalVehicleRowHeight:144,enlargedVehicleRowHeight:176,selectedAllInstance:r.selectedAllPreset,selectedAllBinding:r.vars.AllWashing,locationDisplayVariable:r.vars.LocationContext,quantityPlaybackStudies:r.quantityPlaybackStudies};
observed.extensions.interaction.retainedContext='Home/Shop, Spintex / Baatsona and load stay visible. Funding/service and full Context remain in state for future BK-10; no repeated service line under13–18 headings.';
observed.extensions.interaction.washingPresets='No washing for zero; All bins for every positive eligible quantity selected; neither for partial. Display bound to existing NoWashing/AllWashing calculations.';
observed.extensions.interaction.quantityPlaybackStudies='Existing compact6815/enlarged7114 exercise quantity operations and scroll only; not complete platform-specific flows.';
for(const rule of observed.narrative.rules??[])if(rule.name==='The Retained Context Rule')rule.body=observed.extensions.interaction.retainedContext;
observed.components.push({name:'Selected All bins washing preset',kind:'shared Primary instance',nativeId:r.selectedAllPreset,visibleBinding:r.vars.AllWashing,action:'Same original All bins operation; no pricing change'});
write(dir+'observed-system.json',JSON.stringify(observed,null,2));
// Human-readable prose only; leave file names, IDs, versions and colour values intact.
for(const f of ['design/M2-13-18-review.md','DESIGN.md','docs/DumpIt-decisions.md']){
 let t=fs.readFileSync(f,'utf8');const pairs=[['the148','the 148'],['and18','and 18'],['content24','content 24'],['added24','added 24'],['ends14','ends 14'],['real60','real 60'],['all11','all 11'],['from13','from 13'],['104→128','104 → 128'],['reduce160→144','reduce 160 → 144'],['rows184→176','rows 184 → 176'],['document14','document 14'],['bytes,16','bytes, 16'],['pages,8','pages, 8'],['nodes,13','nodes, 13'],['All43','All 43'],['The12','The 12'],['actions118','actions 118'],['variable99','variable 99'],['Context64','Context 64'],['changes458→482','changes 458 → 482'],['Normal390','Normal 390'],['Compact375','Compact 375'],['Enlarged390','Enlarged 390'],['FigCraft0.18.1','FigCraft 0.18.1'],['remains6','remains 6'],['+33','+ 33'],['+9','+ 9'],['enlarged,7','enlarged, 7'],['family,6','family, 6'],['remain60','remain 60'],['and22','and 22'],['families.71','families. 71'],['through13','through 13'],['with15','with 15'],['at20','at 20'],['at60','at 60'],['Main13','Main 13'],['main17','main 17'],['remains4882','remains 4882'],['remains5078','remains 5078'],['remains8625','remains 8625'],['Compact6815','Compact 6815'],['enlarged7114','enlarged 7114'],['studies.71','studies. 71'],['Frame19','Frame 19'],['binning13','binning 13'],['Final13','Final 13'],['every13','every 13'],['at184','at 184'],['or192','or 192'],['enlarged,24','enlarged, 24'],['adds24','adds 24'],['with14','with 14'],['has38','has 38'],['labelled60','labelled 60'],['are128','are 128'],['in144','in 144'],['/176','/ 176'],['Customer13','Customer 13'],['—17 November2026','— 17 November 2026'],['assets.19','assets. 19']];for(const[x,y]of pairs)t=t.replaceAll(x,y);write(f,t);
}
console.log('Updated review, playback, owner decisions, pointers and observed native system.');
