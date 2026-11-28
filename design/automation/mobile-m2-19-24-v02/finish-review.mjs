import fs from 'node:fs';
const p='design/M2-19-24-review.md';
const marker='---\n\n## Preserved v0.1 review — historical, superseded by v0.2 above';
let text=fs.readFileSync(p,'utf8'),at=text.indexOf(marker);
if(at<0)throw new Error('Historical review boundary missing');
let current=text.slice(0,at),historical=text.slice(at);
const fixes=[
 ['Customer19–24','Customer 19–24'],['November2026','November 2026'],['approval of19–24','approval of 19–24'],['Frame25','Frame 25'],['controls;96-point','controls; 96-point'],['itemised20+15+7=42','itemised 20 + 15 + 7 = 42'],
 ['Canvas070707, Surface191919, TextF6F6F6, SupportingB9B9B9','Canvas #070707, Surface #191919, Text #F6F6F6, Supporting #B9B9B9'],
 ['reused:4/8','reused: 4/8'],['content,12','content, 12'],['choices,16','choices, 16'],['stacks,24','stacks, 24'],['sections,32','sections, 32'],['and32','and 32'],['remain24','remain 24'],['and20 compact','and 20 compact'],['remain104×48','remain 104×48'],['measured926','measured 926'],['and792','and 792'],['is514','is 514'],['compact337','compact 337'],['enlarged502','enlarged 502'],['and20/15/7','and 20/15/7'],['from264 to136','from 264 to 136'],['from304 to176','from 304 to 176'],
 ['feedback,48-point','feedback, 48-point'],['impeccable4.0.4','impeccable 4.0.4'],['existing32-point','existing 32-point'],['centered20/28','centered 20/28'],['just-confirmed22–24','just-confirmed 22–24'],['now1 bin rather than1 bin(s)','now “1 bin” rather than “1 bin(s)”'],['FigCraft0.18.1/7979','FigCraft 0.18.1 / port 7979'],
 ['Actual connected playback, final save/reopen and preservation outcomes are recorded below when complete.','Completed playback, final save/reopen and preservation results are recorded below.']
];
for(const [from,to] of fixes)current=current.replaceAll(from,to);
for(const skill of ['ui-ux-pro-max','design-taste-frontend','impeccable']){
 const file=`C:/Users/Nana Kwadwo/.codex/skills/${skill}/SKILL.md`;
 current=current.replace(file,`[installed definition](<${file}>)`);
}
current+=`## Completed checks — 17 November 2026

|Check|Observed result and evidence|
|---|---|
|Static FigCraft artwork|Six primary frames, clean overview, full Review, compact/enlarged upper/lower studies, media/payment states and later collection/washing/return variants exported and visually inspected. Fixed Review summary starts 14 logical points below its scroll viewport in all three layouts; the content has 32 points of end padding. No authored green outline in the media subtree or clean PNG.|
|Change bins and contents|Actual playback exposed the premature edit-flag reset. After correction, two Medium bins returned through contents to Review at GH₵62; restoring one Medium returned to GH₵42 with the washing selection and return appointment retained. [Updated amount](automation/mobile-m2-19-24-v02/playback/B-06-review-updated-62.jpg) · [restored 42](automation/mobile-m2-19-24-v02/playback/B-07-review-restored-42.jpg). Earlier B01–B04 captures predate this functional correction; the passing continuation is B05–B17.|
|Successful simulated payment|Review GH₵42 → externally labelled Paystack simulation → success return still awaiting verification → Check payment → payment confirmed → DEMO-0042 confirmation → same details/reference/location/date/services/42 → Back to populated My bookings → reopen same details. [Checked payment](automation/mobile-m2-19-24-v02/playback/B-12-payment-checked-confirmed-42.jpg) · [confirmation](automation/mobile-m2-19-24-v02/playback/B-13-confirmation-DEMO-0042.jpg) · [populated history](automation/mobile-m2-19-24-v02/playback/B-16-populated-history-DEMO-0042.jpg).|
|Failed payment|D01–D03 showed failed payment with Retry/Review recovery and retained the unconfirmed GH₵20 draft. No booking confirmation was reached; native action inspection confirms that the failed-payment branch cannot create the confirmed snapshot. [Failure](automation/mobile-m2-19-24-v02/playback/D-02-failed-no-confirmation.jpg) · [retained draft](automation/mobile-m2-19-24-v02/playback/D-03-draft-retained-after-failure.jpg).|
|Included collection|E01–E02 showed Covered → Confirm collection → confirmed, without entering the Paystack handoff. [Covered confirmation](automation/mobile-m2-19-24-v02/playback/E-02-confirmed-without-payment-handoff.jpg). No live entitlement was consumed.|
|Actual scroll in FigCraft|Presented compact and enlarged-text Review studies were scrolled from top to bottom. The original-bin appointment and GH₵20/15/7 rows were reachable above the fixed GH₵42 and Continue area. [Compact bottom](automation/mobile-m2-19-24-v02/playback/compact-20-bottom-all-charges-clear.jpg) · [enlarged bottom](automation/mobile-m2-19-24-v02/playback/large-20-bottom-all-charges-clear.jpg). These are editable layout studies, not OS text-scaling tests.|
|Media interaction|Add sample photo showed a thumbnail and relevant progress; individual Preview opened; removing the last attachment returned to the compact empty state and single Skip action, with no stale progress. [Selected/progress](automation/mobile-m2-19-24-v02/playback/media-01-thumbnail-progress.jpg) · [individual preview](automation/mobile-m2-19-24-v02/playback/media-02-individual-preview.jpg) · [removed](automation/mobile-m2-19-24-v02/playback/media-03-last-removal-single-skip.jpg). No actual upload or device picker was run.|
|Native save and reopen|Saved v0.2, reopened it through the attached installed FigCraft copy and inspected the reopened document: clean, 22 pages, 14 image assets, 242 prototype variables and 14,419 editable nodes. Final operation sequence completed 103 tool calls with no tool errors, including 98 PNG exports.|
|Preservation and coverage|All 47 pre-existing native documents, source assets and references in the pre-edit SHA-256 manifest remain unchanged. All 98 final PNGs have valid non-empty headers/dimensions. The register remains 60 unique main screens: 7 Shared + 38 Customer + 15 Driver, plus 22 sheet/dialog families. Illustrative numeric configuration is unchanged. [Final audit](automation/mobile-m2-19-24-v02/final-audit.json).|

The direct My bookings review frame intentionally displays the labelled DEMO-0042 fixture. The saved default does **not** set HasConfirmedBooking; actual navigation derives history from a confirmed snapshot. A new-account verification path therefore does not acquire a fictional booking. The playback success scenario creates only its in-memory synthetic record. Scenario controls and prototype-only payment disclosures remain outside the customer phone interface.

The bounded Impeccable source detector returned no findings for the refinement authoring source ([detector result](automation/mobile-m2-19-24-v02/detector.json)); that regex scan does not validate the native document or certify accessibility. No fresh independent agent approval is claimed. Static rendering and installed FigCraft playback are the checks performed here; native runtime, OS keyboard, screen reader, real services and policies remain subject to the limits above.

**Remaining:** owner visual approval of 19–24 v0.2, unresolved O1–O8/proposed media and quote configuration, and later native/accessibility acceptance. No observed material layout issue remains from this inspection. Frame 25 onward, Driver, Admin and implementation remain held.

`;
fs.writeFileSync(p,current+historical);
const design='DESIGN.md';
let d=fs.readFileSync(design,'utf8');
d=d.replace('For 19–24, use the [native registry](design/automation/mobile-m2-19-24/screen-ids.json), [successful refinement results](design/automation/mobile-m2-19-24/refine-results.json) and [current exports](design/exports/mobile-M2-19-24-v0.1/). The native-first-render snapshot predates the final history-toolbar refinement; current PNGs show the status selector and Filters toolbar. Prototype playback results are recorded separately;', 'For 19–24 v0.2, use the [native registry](design/automation/mobile-m2-19-24-v02/screen-ids.json), [final save/reopen audit](design/automation/mobile-m2-19-24-v02/final-audit.json), [current exports](design/exports/mobile-M2-19-24-v0.2/) and [completed review/playback record](design/M2-19-24-review.md). Earlier first-render snapshots remain historical. Static rendering and actual FigCraft playback are recorded separately from product runtime;');
fs.writeFileSync(design,d);
console.log('Added completed checks; preserved the historical v0.1 review verbatim; refreshed current evidence links.');
