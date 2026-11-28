import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v03/';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const r=read(dir+'screen-ids.json'),audit=read(dir+'final-audit.json');
const write=(p,s)=>fs.writeFileSync(p,s);
const playback={date:'2026-11-17',application:'Installed FigCraft 0.18.1, attached 7979, visible Windows presenter',method:'Actual Sky clicks against observed FigCraft controls; not proto.evaluate and not a native mobile runtime.',scope:'13–18 and BK07 only; reviewer launchers are outside customer UI.',checks:[
 {name:'Custom binned path',observed:'Available-custom reviewer fixture opens16 with one Medium, custom24Nov,35 and no washing/replacement. Continue skips15 and opens17, still35.'},
 {name:'Unavailable date feedback',observed:'Click21Nov unavailable: retains24Nov and35, shows recovery feedback above summary; selecting24Nov clears feedback. Initial playback exposed redundant selected-date echo clipping; final layout hides that echo in all11 date scenes, while cards/guards/date variable remain.'},
 {name:'Washing without temporary',observed:'New below-price Medium plus on17 changes wash0→1 and35→42. Continue opens18 with original DMP-M01, no temporary and no further paid collection required. SelectMon30; Back retains42 and washing.'},
 {name:'Optional temporary',observed:'BK07 starts qty0/fee0/Use disabled. Moved plus givesqty1/fee8. Use returns17 at50. Continue18 retainsMon30,DMP-M01,qty1,retrieval information and50.'},
 {name:'Remove replacement',observed:'Back17→BK07 retainsqty1/fee8. Continue without returns17 at42, wash1, no temporary replacements.'},
 {name:'Remove washing',observed:'No washing changes42→35, qty0, clears replacement/return and shows feedback. Back16 retains custom24Nov/35. Forward17 still35, Continue skips18 to existing outside-phone19 boundary.'},
 {name:'Separate loose branch',observed:'Outside-phone Loose moving-house fixture opens13:6items,60cm,No bins,60. Continue14 retains load and60; Continue15 shows revised coloured Open-bed/Box truck cards, included transport selected,60. Continue16, select24Nov→75; Continue skips17/18 to existing boundary.'}
],staticCorrectionAfterPlayback:'Removed redundant Chosen collection date echo from11 native scenes. Re-rendered and inspected final16 and overview; original interaction trees compare unchanged after removal of new display-only actions. The final hide itself is covered by static/native inspection, not a second full click replay.',notReplayed:'Not every stock, included-plan, Shop or revalidation branch was clicked again in v0.3. Historical v0.2 evidence is preserved separately.',limits:['No Android/iOS/React Native runtime tests','No OS-keyboard, Dynamic Type, TalkBack/VoiceOver or screen-reader tests','No live service, payment, booking, inventory or backend integration']};
write(dir+'playback-observations.json',JSON.stringify(playback,null,2));
fs.copyFileSync('design/automation/mobile-m2-13-18-v02/mock-config.json',dir+'mock-config.json');

const promptRecord=read(dir+'asset-prompts.json');
write('design/assets/booking-catalogue-color-v1/PROMPTS.md',`# Product-colour derivatives — 17 November 2026\n\nCreated with the built-in image_gen editor, from the preserved original catalogue PNGs. The transparent derivatives were inspected individually and in FigCraft. Colours are nominal pigment targets, not exact flat-pixel UI tokens or new selection/status meanings. No interface text is baked into the images.\n\n${promptRecord.assets.map(a=>`## ${a.key}\n\nSource: ${a.source}\n\nDerivative: design/assets/booking-catalogue-color-v1/${a.key}.png\n\nExact submitted prompt:\n\n> ${a.prompt}\n`).join('\n')}\nOriginal files and monochrome native masters remain preserved. Native labels, quantities, rates, selection rings and hit targets remain separately editable.\n`);

for(const file of ['AGENTS.md','PRODUCT.md','DESIGN.md','design/README.md','design/Open-DumpIt-FigCraft.ps1']){
 let text=fs.readFileSync(file,'utf8').replaceAll('DumpIt-mobile-M2-13-18-v0.2.figcraft','DumpIt-mobile-M2-13-18-v0.3.figcraft');
 if(file==='design/README.md')text=text.replaceAll('exports/mobile-M2-13-18-v0.2/','exports/mobile-M2-13-18-v0.3/').replace('`automation/mobile-m2-13-18-v02/` contains current focused-revision evidence and A/B/C scenario captures.','`automation/mobile-m2-13-18-v03/` contains current layout, preservation, static inspection and actual playback evidence. `automation/mobile-m2-13-18-v02/` preserves the prior focused revision and A/B/C captures.');
 if(['AGENTS.md','PRODUCT.md'].includes(file))text=text.replace('The working revision is', 'The current layout revision, still pending visual approval, is');
 if(file==='DESIGN.md'){
  text=text.replace('The focused v0.2 revision has static and actual FigCraft playback evidence','The v0.3 layout revision has static inspection and actual FigCraft playback evidence').replace('not a new v0.2 verdict','not a new v0.3 verdict').replaceAll('mobile-m2-13-18-v02/observed-system.json','mobile-m2-13-18-v03/observed-system.json');
  text=text.replace('Amounts use Subtotal, collection rows state the collection basis, and return avoids repeating the selected card.','Amounts use a contained Subtotal bar; bin prices use “GH₵12 / bin” without a Collection prefix or ownership helper, and return avoids repeating the selected card.');
  text=text.replace('The [five catalogue artwork components](design/assets/booking-catalogue-v1/PROMPTS.md) share unbranded monochrome shading and transparent backgrounds.','The [preserved original catalogue](design/assets/booking-catalogue-v1/PROMPTS.md) has monochrome shading. The active13–18 [product-colour derivatives](design/assets/booking-catalogue-color-v1/PROMPTS.md) retain the unbranded shaded style and transparent backgrounds. Small/Medium/Large bins use muted forest green/ochre/clay red; Open-bed/Box trucks use subdued teal/slate blue. This explicit owner correction permits colour on product objects while preserving dark chrome, white text and the restrained success accent.');
  const insert='### Owner-requested product-card arrangement — v0.3\n\nBin, washing and replacement rows have a left image slot and a right-aligned content column in the sense of a shared left edge for name, price and stepper. Normal rows are148 high; enlarged rows172. The price-to-stepper gap is18 normal/22 enlarged, with the stepper below the price and aligned atx120. Normal stepper height44 and enlarged52 are retained. Minus/plus hit targets move with the visible controls. Vehicle rows group image, title and included/upgrade price with a consistent right-side radio; enlarged titles wrap within taller184-high rows.\n\nLocation/service context uses12/16 supporting type normally and14/20 in enlarged studies. Main headings remain28/36 normally and32/44 enlarged. The60-high subtotal bar uses charcoal, a quiet outline, a smaller label and an emphatic right-aligned amount, with12 before the fixed56-high Continue action. Earlier enlarged forms use their established64-high action pattern. Live normal content expands when no feedback is present and contracts to reserve validation space. Long lists remain scrollable; lower-position studies show hidden lower controls. The duplicated selected-date echo is hidden on16; selection and surcharge remain on the date cards.\n\nNominal artwork pigments are #3C8663, #C0A24B, #A65B53, #507C7B and #62748B. These describe image materials, not new UI colours or status meanings. The original ownership/business rules remain in force even though the redundant ownership helper is removed from13.\n\n';
  text=text.replace('### Optional washing and temporary bins',insert+'### Optional washing and temporary bins');
 }
 write(file,text);
}
for(const file of ['design/mobile-design-register.csv','design/mobile-sheet-register.csv']){
 const rows=fs.readFileSync(file,'utf8').split(/\r?\n/).map(line=>line.includes('M2 13–18 v0.2')?line.replace('M2 13–18 v0.2 focused revision','M2 13–18 v0.3 layout revision'):line);write(file,rows.join('\r\n'));
}
const order='docs/DumpIt-mobile-design-order.md';write(order,fs.readFileSync(order,'utf8').replace('Active authorisation is Customer 13–18 plus BK-07 and necessary states.','Active authorisation is the v0.3 layout revision of Customer 13–18 plus BK-07 and necessary states, pending owner visual approval.'));
const decisions='docs/DumpIt-decisions.md';let decisionsText=fs.readFileSync(decisions,'utf8');decisionsText=decisionsText.replace('## Latest owner decisions','## Latest owner decisions\n\n### Customer13–18 arrangement and product-colour revision —17 November2026\n- Owner requested v0.3 layout refinement, not visual approval. Preserve v0.2, all prior documents/assets and unsaved settings;19 onward, Driver, Admin and implementation remain held.\n- Put bin imagery left and align name, simple GH₵12 / bin (20/32), then a generously separated stepper. Apply the same grammar to washing and temporary-bin rows. Remove Collection prefixes and the Company-owned bins helper without replacement; bin ownership rules remain unchanged.\n- Keep Home/Shop, Spintex / Baatsona and funding context as quiet metadata. Use a contained Subtotal bar above Continue, preserving existing prices and eligibility. Refine vehicle image/title/price/radio grouping.\n- Explicitly allow controlled colour on product objects: green/yellow/red bins and subtly differentiated trucks. Preserve black/charcoal UI, white type, restrained success accent and Splash-only logo. This supersedes monochrome-only catalogue guidance for the active batch; original artwork stays preserved.\n- Keep ordinary binned collection skipping vehicle selection; loose-load transport remains a separate branch. Washing without temporary replacements remains valid; the same original bins return and the temporary fee includes all new rubbish at retrieval. No fees or O1–O8 policies were approved.\n');write(decisions,decisionsText);

const observed=read('design/automation/mobile-m2-13-18-v02/observed-system.json');
observed.schemaVersion=3;observed.source=Object.fromEntries(Object.entries(observed.source).map(([k,v])=>[k,typeof v==='string'?v.replaceAll('mobile-m2-13-18-v02','mobile-m2-13-18-v03').replace('13-18-v0.2.figcraft','13-18-v0.3.figcraft'):v]));
observed.source.finishReview='v0.3 bounded static refinement and actual targeted FigCraft playback; no new independent-agent review claimed; owner approval pending';
observed.extensions.layoutStudies.standard='390×844; quiet retained context, clipped scrolling choices, contained subtotal and fixed Continue';
observed.extensions.layoutStudies.counts.additionalNormalLowerStudy=1;observed.extensions.layoutStudies.lowerScrollFrames.push(r.normalLower13.root);
observed.extensions.previewStaging.stage17='One Medium wash explicitly selected after the custom date; no replacement;42';observed.extensions.previewStaging.stage18='Same Medium DMP-M01 original return after washing; no replacement;42';
observed.extensions.catalogueArtwork={source:'design/assets/booking-catalogue-color-v1/PROMPTS.md',assets:promptRecord.assets.map(a=>a.key+'.png'),strategy:'Owner-requested controlled pigment on product objects only, unbranded shaded transparent derivatives; dark chrome retained',originals:'design/assets/booking-catalogue-v1/ preserved',nativeMasters:r.colourComponents,copySeparation:'Labels, prices, quantities, dates and controls remain native editable layers',branding:'Full official logo remains Splash-only'};
observed.extensions.layoutRevision={normalRowHeight:148,enlargedRowHeight:172,normalPriceToStepperGap:18,enlargedPriceToStepperGap:22,contextTypeNormal:'12/16',contextTypeLarge:'14/20',summaryHeight:60,summaryToContinueGap:12,summaryBars:r.summaryBars.length,displayVariables:[r.vars.SummaryLabel,r.vars.SummaryAmount,r.vars.ContentHeight],dateEcho:'Hidden consistently in11 date scenes; cards and guards retained'};
for(const c of observed.components){if(c.name==='Bin catalogue artwork')c.nativeIds={small:r.colourComponents.small,medium:r.colourComponents.medium,large:r.colourComponents.large};if(c.name==='Vehicle catalogue artwork')c.nativeIds={pickup:r.colourComponents.pickup,van:r.colourComponents.van};if(c.description)c.description=c.description.replace('independent monochrome artwork','independent subtly coloured artwork');}
observed.components.push({name:'Subtotal summary bar',kind:'native frame pattern',nativeIds:r.summaryBars.map(m=>m.bar),liveAmountBindings:r.vars.SummaryAmount,liveLabelBinding:r.vars.SummaryLabel,description:'Contained label/amount beside fixed action area; original numeric pricing/actions unchanged'});
write(dir+'observed-system.json',JSON.stringify(observed,null,2));

const preview='exports/mobile-M2-13-18-v0.3/';
write('design/M2-13-18-review.md',`# M2 review — Customer13–18 / BK-07, arrangement revision v0.3

Updated17 November2026 UTC. **Pending owner visual approval.** This is the requested layout revision; it does not authorise frame19 onward, Driver, Admin or implementation. All prototypes approved → all frontends accepted with mock data → backend integration.

[Editable native document](DumpIt-mobile-M2-13-18-v0.3.figcraft) · [Six-screen overview](${preview}M2-13-18-six-screen-overview.png) · [Preserved v0.2 review](checkpoints/2026-11-17-before-13-18-v03/M2-13-18-review.md).

## What changed

| Area | Concrete revision |
|---|---|
|13 / bin cards|Image left; name, simple GH₵12 / bin (20/32), and stepper in one aligned column. Stepper below price,18-point gap normally/22 enlarged.148-high normal and172-high enlarged cards provide balanced image and content space.|
|Copy|Removed Collection prefixes and “Company-owned bins · collection only.” without replacement. No ownership, pricing or service policy changed.|
|17 / washing and BK-07|Same image/name/price/stepper structure and spacing, retaining existing washing/replacement rates, optional choices, stock feedback and retrieval-rubbish inclusion.|
|Context|Home/Shop, Spintex / Baatsona and Pay as you go remain, at quieter12/16 normal or14/20 enlarged type. Purpose headings lead.|
|Summary/action area|Contained60-high charcoal bar, quiet outline, smaller Subtotal label and prominent right-aligned amount.12-point gap before fixed Continue. Included-plan Covered/Extras display remains supported; original pricing unchanged.|
|15 / vehicles|More space around the left image, aligned title and included/upgrade price, consistent radio on the right. Enlarged names wrap in taller rows. Ordinary binned collection still skips15; loose loads retain the separate vehicle branch.|
|Product colour|Small forest green, Medium ochre yellow, Large clay red. Open-bed truck subdued teal; Box truck slate blue. Only product materials gain colour; dark UI, white type and restrained success accent remain.|
|14/16/18|Compatible heading/context, section spacing and summary/action refinements.16 keeps chronological date cards and hides its redundant selected-date echo.18 retains the same original-bin IDs, return selection and no-further-paid-collection information.|

The five new [transparent artwork derivatives](assets/booking-catalogue-color-v1/PROMPTS.md) were edited with the built-in image_gen tool from the preserved originals. Nominal pigments:#3C8663/#C0A24B/#A65B53/#507C7B/#62748B; shading changes individual pixels. Labels, rates, quantities and selection controls remain editable native elements. These are raster illustrations inside reusable native components, not vector artwork. Original monochrome files and native masters remain preserved.

## Six main screens

|Number / inventory ID|Purpose|Live root|Preview|
|---|---|---:|---|
${r.screens.filter(s=>s.group==='main').map(s=>`|${s.number} / ${s.id}|${s.title}|${s.root}|[PNG](${preview}${s.number}-${s.id.toLowerCase()}.png)|`).join('\n')}

Overview copies7816/7879/7926/7967/8012/8081 show progressive binned selections through13→14→16→17→18 at20→20→35→42→42.15 is explicitly labelled as the separate six-item loose-load branch at60. Paid choices in these frozen stage captures are simulated selections, never entry defaults. Main bindings remain interactive.12 still enters13 and the existing outside-phone19 boundary remains the stopping point; no19 product screen was designed.

## Spacing comparisons and layout coverage

|Focus|Before|After|
|---|---|---|
|13 Medium card|[v0.2 crop](${preview}comparisons/before-13-medium-card.png)|[v0.3 crop](${preview}comparisons/after-13-medium-card.png)|
|15 Open-bed truck|[v0.2 crop](${preview}comparisons/before-15-open-bed-card.png)|[v0.3 crop](${preview}comparisons/after-15-open-bed-card.png)|
|17 washing card|[v0.2 crop](${preview}comparisons/before-17-medium-card.png)|[v0.3 crop](${preview}comparisons/after-17-medium-card.png)|
|Subtotal|[v0.2 loose line](${preview}comparisons/before-subtotal.png)|[v0.3 bar](${preview}comparisons/after-subtotal.png)|
|Context|[v0.2 crop](${preview}comparisons/before-context.png)|[v0.3 quiet metadata](${preview}comparisons/after-context.png)|

[Compact overview](${preview}M2-compact-overview.png) · [Enlarged-text overview](${preview}M2-large-overview.png) · [Normal13 lower scroll](${preview}comparisons/13-normal-lower-scroll.png) · [Enlarged13 lower scroll](${preview}large-text/13-bk-02-large-lower-scroll-study.png).

Coverage remains6 main,33 states,9 compact,9 enlarged,7 BK-07 scenes and6 overview copies, plus one additional normal13 lower-position study. Long lists intentionally extend through a clipped scroll viewport; upper screenshots do not show every option at once. Existing lower-position studies expose lower bin/content/washing controls. Layout overviews contain independent fixtures, not another consecutive price walkthrough. Programme ledgers remain60 main screens and22 sheet families.

BK-07 separately retains [optional](${preview}sheets/bk-07-optional.png), [selected](${preview}sheets/bk-07-selected.png), [declined](${preview}sheets/bk-07-declined.png), [unavailable](${preview}sheets/bk-07-unavailable.png), [partial stock](${preview}sheets/bk-07-partial-availability.png), [compact](${preview}sheets/bk-07-compact-selected.png) and [enlarged](${preview}sheets/bk-07-enlarged-selected.png). Its fee still includes **any new rubbish inside the temporary bin when collected back**. No selection means no fee; washing without replacement remains allowed, and the same originals must return without requiring a new paid collection.

## Review and observed corrections

**Static inspection:** inspected actual main/overview exports, before/after card and subtotal crops, normal lower13, compact/enlarged overviews, lower enlarged13 and enlarged BK-07. Checked hierarchy, price/stepper gap, image-to-text alignment, text wrapping, selection rings, quiet metadata, action clearance and retained context. Final16 and six-screen overview were inspected again after the date-line correction.

**Issues observed and corrected:** the first-pass fixed viewport reserved validation space even without feedback, unnecessarily cutting useful contents/date information. Live viewports now expand with no feedback and contract to reserve readable feedback; static variants and lower-position studies were adjusted to match. Actual unavailable-date playback then exposed a partially cut redundant chosen-date echo. It is hidden on all11 date scenes; date cards, selected indicator, month/year, surcharge, validation and date variable remain. No replacement helper was added. Cards now keep18/22 between price and stepper; transparent plus/minus targets were moved with the controls.

**FigCraft playback:** actual controls were clicked in the visible installed0.18.1 Windows presenter. One Medium/custom-date fixture retained35, washing added7→42, optional replacement added8→50;18 retainedDMP-M01 and the chosen return. Declining replacement returned42. Removing washing returned35 and cleared dependent replacement/return; Back retained custom24Nov and Forward skipped18. Separate loose-load13→14→15 retained six items/60cm/No bins/60; custom24Nov made75 and continued directly to the held boundary. Unavailable21Nov retained the prior valid date/35 with feedback. [Exact observations and limits](automation/mobile-m2-13-18-v03/playback-observations.json).

The final removal of the redundant date echo was statically rechecked after playback, not followed by another complete click replay. Not every stock/included-plan/Shop branch was clicked again; v0.2 evidence remains historical. No native-runtime, OS-keyboard, Dynamic Type or screen-reader tests were performed.

**Save/reopen and preservation:** saved and reloaded v0.3 as clean native document${audit.native.reopenedDocument};${audit.native.bytes.toLocaleString('en-US')}bytes,${audit.native.pages}pages,${audit.native.nodes.toLocaleString('en-US')}nodes,${audit.native.images}embedded images. All36 preservation-manifest file hashes are unchanged, all original nodes remain, and the owner's captured unsaved prototype settings match. The checkpoint is in checkpoints/2026-11-17-before-13-18-v03/.79 PNGs exist, including six main, overview/layout/state/sheet exports and11 comparison/lower-study images. [Audit](automation/mobile-m2-13-18-v03/final-audit.json) · [Native register](automation/mobile-m2-13-18-v03/screen-ids.json).

Every original interaction tree compares unchanged after removing only the three new display-variable actions and their empty wrappers. Existing variable definitions/defaults are unchanged. Seven amount character bindings intentionally move from the old combined PriceText to SummaryAmount; all other original bindings remain. New SummaryLabel/SummaryAmount/ContentHeight variables control presentation only, not prices or eligibility.

## Installed skills and concrete decisions

|Exact skill|Actual location / version|Applied guidance|
|---|---|---|
|design-taste-frontend|C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md; no version declared|Compatible reference preservation, shared alignment, typography hierarchy and deliberate spacing. Its scope excludes native/multistep UI; no marketing layout or palette defaults imported.|
|ui-ux-pro-max|C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; no version declared; references/pro-rules.md|Mobile controls, predictable Back/state retention, larger targets, visible selections/prices and clearance between scrolling content, validation and fixed actions.|
|impeccable|C:/Users/Nana Kwadwo/.codex/skills/impeccable/SKILL.md;4.0.4; reference/polish.md and craft-floor.md|Focused critique/refinement: simplify unnecessary copy, align price/stepper groups, use consistent summary containers, render/inspect/correct observed problems, then confirm. No new independent-agent review claimed.|

The explicit owner arrangement and product-only colour direction controls this revision. [DESIGN.md](../DESIGN.md) and the [native observed system](automation/mobile-m2-13-18-v03/observed-system.json) record it. Logo remains Splash-only; purpose headings and essential-copy rules remain.

## Remaining issues and policy limits

**Owner visual approval is pending.** No technical blocker remains for this batch. Static scrolling/layout studies require later mobile runtime validation, including OS insets/keyboard, native text scaling, touch targets and TalkBack/VoiceOver semantics. FigCraft playback cannot establish those results.

[Mock configuration](automation/mobile-m2-13-18-v03/mock-config.json) retains all previous illustrative prices, load/vehicle limits and appointment data unchanged; these are not approved commercial policies. O1–O8 remain unresolved, including included-plan/custom-date handling, proposed O4 compatibility limits and O5 return timing/availability. The four-collection monthly entitlement, optional replacement, same-original return and new-rubbish inclusion remain confirmed. No live services, bookings, payments or backend effects were introduced.

Frame19 onward, Driver, Admin and implementation remain held until the applicable owner acceptance gates.
`);
console.log('Updated current review, owner decisions, pointers, native sidecar, prompts and playback evidence.');
