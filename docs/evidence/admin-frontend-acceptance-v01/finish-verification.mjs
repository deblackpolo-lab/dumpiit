import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root=process.cwd(),out=path.join(root,'docs/evidence/admin-frontend-acceptance-v01');
const read=n=>JSON.parse(fs.readFileSync(path.join(out,n),'utf8'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const compare=rows=>rows.filter(r=>!fs.existsSync(r.path)||hash(r.path).toLowerCase()!==r.sha256.toLowerCase()).map(r=>r.path);
const full=read('browser-results.json'),unit=read('unit-results.json');
const before=read('full-source-freeze-before.json'),changed=compare(before);
fs.writeFileSync(path.join(out,'full-source-check.json'),JSON.stringify({checked:before.length,changed,time:new Date().toISOString(),scope:'Application, domain, browser tests and audit tooling held fixed during final full Chrome run'},null,2));
const production=read('source-before-correction.json');
fs.writeFileSync(path.join(out,'application-correction.json'),JSON.stringify({checked:production.length,changed:compare(production),correction:'Access.tsx outer auth-shell div changed to main; no business logic/style/data changes'},null,2));
const previews=read('preview-inspection-before-final.json');
const previewChanges=previews.filter(r=>hash(path.join(out,r.file)).toLowerCase()!==r.sha256.toLowerCase()).map(r=>r.file);
fs.writeFileSync(path.join(out,'preview-inspection.json'),JSON.stringify({inspected:previews.length,files:previews,changedSinceInspection:previewChanges,time:new Date().toISOString(),scope:'Nine actual functional viewport captures plus one required-action gap capture; scroll/focus checks and bounded visual inspection, no screen-reader/OS-native test'},null,2));
const assetNames=['small.png','medium.png','large.png','open-bed-truck.png','box-truck.png'];
const assets=assetNames.map(name=>({name,matches:hash(path.join(root,'apps/admin/public/assets/catalogue',name))===hash(path.join(root,'design/assets/booking-catalogue-color-v1',name))}));
const cases=[];
function walk(s,p=[]){for(const spec of s.specs??[])for(const t of spec.tests??[])cases.push({file:spec.file??s.file,title:[...p,s.title,spec.title].filter(Boolean).join(' > '),status:t.status,results:t.results.map(r=>({status:r.status,duration:r.duration,retry:r.retry})),annotations:t.annotations});for(const x of s.suites??[])walk(x,[...p,s.title].filter(Boolean));}
for(const s of full.suites)walk(s);
fs.writeFileSync(path.join(out,'case-index.json'),JSON.stringify(cases,null,2));
const byFile={};for(const c of cases){const f=path.basename(c.file??'unknown');byFile[f]=(byFile[f]??0)+1;}
const defects=read('defects.json');
const summary={time:new Date().toISOString(),verdict:'BLOCKED',openCritical:defects.filter(d=>d.severity==='Critical'&&d.status==='OPEN').map(d=>d.id),openMajor:defects.filter(d=>d.severity==='Major'&&d.status==='OPEN').map(d=>d.id),openMinor:defects.filter(d=>d.severity==='Minor'&&d.status==='OPEN').map(d=>d.id),fixed:defects.filter(d=>d.status==='FIXED').map(d=>d.id),fullChrome:full.stats,distinctCases:cases.length,byFile,existingCases:cases.filter(c=>!c.file?.endsWith('acceptance.spec.ts')).length,newAuditCases:cases.filter(c=>c.file?.endsWith('acceptance.spec.ts')).length,importantCountLimit:'Known-gap reproduction passes by detecting absent required controls; it is not a PASS for reassignment/ordering or whole Admin acceptance. Focused reruns are not added.',focused21:read('browser-focused-21.json').stats,focused4:read('browser-focused-4.json').stats,initial:read('browser-initial.json').stats,unit:{total:unit.numTotalTests,passed:unit.numPassedTests,failed:unit.numFailedTests,pending:unit.numPendingTests,files:unit.testResults.length,success:unit.success},codeChecks:{productionTypeScriptBuild:0,eslint:0,strictAuditTypeScript:0},screens:read('coverage-75.json').length,groups:read('coverage-21.json').length,navigationTargets:read('navigation-targets.json').length,sourceFiles:{checked:before.length,changed},assetCopies:{checked:assets.length,changed:assets.filter(a=>!a.matches)},previews:{checked:previews.length,changed:previewChanges},historicalFigCraft:'BLOCKED; unchanged; no playback attempted',notRun:['Native mobile/runtime','OS keyboard','Screen reader','Physical devices','Safari/Firefox','Production security/authentication','Real providers, financial operations or messaging','Actual storage/cache deletion or restore','Backend transactions or database migration/deployment']};
fs.writeFileSync(path.join(out,'verification-summary.json'),JSON.stringify(summary,null,2));
console.log(JSON.stringify({full:summary.fullChrome,cases:cases.length,new:summary.newAuditCases,old:summary.existingCases,sourceChanges:changed,previewChanges,assetsChanged:summary.assetCopies.changed,verdict:summary.verdict}));
if(changed.length||full.stats.unexpected||full.stats.skipped||previewChanges.length||!unit.success||summary.assetCopies.changed.length)process.exitCode=1;
