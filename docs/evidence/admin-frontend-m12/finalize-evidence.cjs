// Rebuild the A56–A59 evidence indexes after a completed final Chrome run.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../../..');
const read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),'utf8'));
const write=(n,v)=>fs.writeFileSync(path.join(__dirname,n),JSON.stringify(v,null,2)+'\n');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const selected=new Set([
 ...[56,57,58,59].flatMap(n=>[`A${n}-1024.png`,`A${n}-390.png`,`A${n}-390-scrolled.png`]),
 'A56-office40-consumption-unmeasured.png', 'A57-accepted60-one-source.png',
 'A58-unknown-real-eligibility-blocked.png','A58-insufficient41-available40.png',
 'A58-read-only-confirm-denied.png','A59-count40-measured38-ledger40.png',
 'A59-authorised-correction38.png','A59-stale-count-keeps39.png','A58-usable-return2.png',
]);
const previews=fs.readdirSync(__dirname).filter(n=>/^A5[6-9].*\.png$/.test(n)).sort().map(file=>{
 const bytes=fs.readFileSync(path.join(__dirname,file));return {file,bytes:bytes.length,width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),sha256:hash(bytes),selectedForVisualInspection:selected.has(file)};
});
if(previews.length!==35||previews.filter(p=>p.selectedForVisualInspection).length!==21)throw new Error('Unexpected preview set');
write('preview-inspection.json',{
 date:'2026-11-27',milestone:'Admin A56–A59',captured:35,selectedOpenedAndInspected:21,
 scope:'Eight main1024/390 views, four compact horizontally scrolled tables and nine selected source/error/count/return states opened with the local image viewer. Other14 images have browser assertions but were not independently visually inspected.',
 timing:'Inspection spans the27-case fuel/workforce run, final full suite and final3-case presentation correction recaptures. Some repeated captures replace generated IDs/time text; this is visual inspection of the final interface, not a byte-for-byte review of every repeated capture. Corrected count and return source labels were reopened after their final recapture.',
 observedAndCorrected:['Reused existing toolbar and paired-form layout instead of unstyled stacked filter/form containers.','Removed inapplicable outcome actions from completed request rows to reduce excessive compact table height.','Replaced raw internal transition names with readable statuses.','Kept tables in the incumbent focusable horizontal scroll containers, with last-column bounds and ArrowRight keyboard checks.','Replaced the generic Vehicle destination fallback for count corrections with an explicit quantity-correction label and signed litres; usable returns identify Vehicle as their source.'],
 remaining:'Long tables/forms intentionally scroll; general visual polishing is deferred. Selected previews show readable purpose headings, labels, blocked/error states and quantity summaries without page overflow. No native, OS-keyboard or screen-reader certification is claimed.',
 previews,
});
const unit=read('unit-results.json'),full=read('browser-final-full-results.json'),focused=read('browser-final-fuel-workforce-results.json'),labels=read('browser-final-ledger-label-results.json'),preservation=read('preservation.json');
if(unit.numFailedTests||full.stats.unexpected||focused.stats.unexpected||labels.stats.unexpected||preservation.changed.length)throw new Error('Unresolved verification failure');
const sources=['packages/domain/src/fuel.ts','packages/domain/src/fuelSources.ts','packages/domain/src/business.ts','packages/domain/src/purchasing.ts','packages/domain/src/treasury.ts','apps/admin/src/data/persistence.ts','apps/admin/src/data/seed.ts','apps/admin/src/data/store.ts','apps/admin/src/pages/Fuel.tsx','apps/admin/src/test/fuel.test.ts','apps/admin/e2e/fuel.spec.ts'];
write('verification-summary.json',{
 date:'2026-11-27',milestone:'Admin A56–A59',ownerStatus:'Pending functional review',
 routes:['/fuel','/fuel-purchases','/fuel-issues','/fuel-counts'],
 commands:{
  typecheck:{command:'npm run typecheck',result:'PASS'},lint:{command:'npm run lint',result:'PASS'},
  build:{command:'npm run build',result:'PASS',viteReportedJavaScriptKB:864.80,viteReportedJavaScriptGzipKB:225.29,viteReportedCssKB:20.18,advisory:'Existing Vite500kB chunk advisory remains; no profiling or broad optimisation claimed.'},
  unit:{file:'unit-results.json',total:unit.numTotalTests,passed:unit.numPassedTests,failed:unit.numFailedTests,newFuelCases:20,priorCases:212},
 },
 installedChrome:{executable:'C:/Program Files/Google/Chrome/Application/chrome.exe',
  full:{file:'browser-final-full-results.json',...full.stats},focusedFuelAndWorkforce:{file:'browser-final-fuel-workforce-results.json',...focused.stats},finalLedgerLabelAndCapture:{file:'browser-final-ledger-label-results.json',...labels.stats},
  interpretation:'Final148 distinct full-suite cases =132 prior +16 fuel cases. The focused27 cases repeat16 fuel +11 workforce cases; they are not additional distinct tests. After the full suite, a final presentation-only source-label/sign correction was verified with three repeated fuel cases; domain/state transitions were unchanged.',
  earlierRuns:[{file:'browser-initial-fuel-results.json',...read('browser-initial-fuel-results.json').stats,explanation:'13/15. Harness tried settings behind an open dialog and used obsolete settings/reset labels; corrected.'},{file:'browser-initial-full-results.json',...read('browser-initial-full-results.json').stats,explanation:'146/147. Real regression: read-only profile inadvertently gained fuel-read. Original scope restored; affected workforce and new fuel access checks passed, then clean full suite rerun.'}],
 },
 invariants:['Exact integer millilitres;0.001 L; extra precision rejected without rounding','One shared physical A45/A57 receipt identity and one fuel-stock effect','Separate B11 invoice900/payment300/payable600; earlier40 L/600 source retained','Independent12 L and8 L issues;40 L ledger; consumption unmeasured','Unknown real compatibility blocked; explicit isolated test fixture does not alter GA vehicle configuration','40/38 discrepancy stays unadjusted until one specific correction; stale/duplicate corrections rejected','Fuel movements do not create another expense/cash payment/payroll deduction/customer charge/bin custody movement'],
 persistence:{key:'dumpiit.admin.synthetic.v1',fromVersion:9,version:10,noHydrationWrite:true,emptyNewJournal:true,studyOptIn:true,corruptRawRetained:true,confirmedReset:true},
 preservation,artworkCopies:read('artwork-copy-hashes.json'),
 previews:{index:'preview-inspection.json',captured:35,selectedOpenedAndInspected:21},
 policies:{unresolved:['O1','O2','O3','O4','O5','O6','O7','O8'],emphasis:['O4','O7','O8'],realVehicleFuelEligibility:'UNRESOLVED',historicalFullFigcraftAcceptance:'BLOCKED'},
 limits:['Synthetic browser-local records only','No real refuelling, hardware-meter measurement, supplier payment processing, telemetry, accounting compliance, payroll enforcement or backend authorisation','No native mobile, OS-keyboard, screen-reader or FigCraft playback tests'],
 stop:'A59 for owner functional review. A60 onward, broad polish, mobile/public, backend/database/providers, real operations and production remain held.',
 sourceFiles:sources.map(file=>({file,sha256:hash(fs.readFileSync(path.join(root,file)))})),
});
console.log(JSON.stringify({unitPassed:unit.numPassedTests,fullBrowserPassed:full.stats.expected,focusedPassed:focused.stats.expected,previews:previews.length,selected:21,preserved:preservation.checked}));
