import fs from'node:fs';import crypto from'node:crypto';
const p='design/automation/admin-acceptance/',f='docs/DumpIt-Admin-Prototype-Acceptance-v0.1.md';let text=fs.readFileSync(f,'utf8');
const skillSection=`## Focused installed guidance

|Exact installed skill|Definition / version|Application in this audit|
|---|---|---|
|design-taste-frontend|C:/Users/Nana Kwadwo/.codex/skills/design-taste-frontend/SKILL.md; no declared version|Reference fidelity, typography, spacing and alignment only. Its dashboard/table/multistep exclusion was respected; no website layout or style defaults applied.|
|ui-ux-pro-max|C:/Users/Nana Kwadwo/.codex/skills/ui-ux-pro-max/SKILL.md; no declared version|Relevant references/quick-reference.md forms/feedback, navigation and charts/data guidance: labelled controls, state-preserving recovery, meaningful destinations, contained tables and source-labelled charts.|
|impeccable|C:/Users/Nana Kwadwo/.agents/skills/impeccable/SKILL.md;4.10.0|Operate restraint, actual rendered inspection and evidence-based audit. The audit playbook's web implementation checks were not misapplied to static FigCraft. No arbitrary visual score, new-work pipeline, Doctor repair or design-system rewrite.|

No browser detector or technical accessibility/performance score was run: no product frontend exists. The owner reference, current requirements and prototype stage take priority over generic defaults. This is an audit-only handoff; there was no UI edit requiring another new-surface finish/documentation cycle.

`;
if(!text.includes('## Focused installed guidance'))text=text.replace('## Prior evidence reused and new checks',skillSection+'## Prior evidence reused and new checks');fs.writeFileSync(f,text);
const notice='Audit result (24 November 2026): **BLOCKED**, with three unresolved Major defects: MAJ-01 missing shared navigation/session destinations in B08–B14; MAJ-02 incomplete cross-batch journeys/state handoffs; MAJ-03 A33 accepted original return versus stale A21 custody projection. See docs/DumpIt-Admin-Prototype-Acceptance-v0.1.md. No approved native design, component or asset changed. Stop after this audit; further remediation/design and later stages require owner authorisation.';
for(const file of['AGENTS.md','docs/DumpIt-decisions.md','docs/DumpIt-Admin-Screen-Register-v0.1.md']){let s=fs.readFileSync(file,'utf8');if(!s.includes(notice)){const marker='Owner authorisation (24 November 2026; attachment d65e69b0-85e0-4fb9-b639-24790047a78b)',at=s.indexOf(marker),end=s.indexOf('\n\n',at);s=s.slice(0,end)+'\n\n'+notice+s.slice(end);fs.writeFileSync(file,s)}}
const checks=JSON.parse(fs.readFileSync(p+'critical-replay.json')),coverage=JSON.parse(fs.readFileSync(p+'screen-coverage.json')),prior=JSON.parse(fs.readFileSync(p+'prior-evidence.json')),preserve=JSON.parse(fs.readFileSync(p+'preservation-after.json'));
const report={date:'2026-11-24',verdict:'BLOCKED',report:f,reportSHA256:crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),uniquePrimaries:new Set(coverage.map(x=>x.number||x.num)).size,groups:new Set(coverage.map(x=>x.canonical.slice(0,5))).size,widthStudies:coverage.reduce((n,x)=>n+x.widths.filter(w=>w.exists).length,0),nativeManifestMatches:prior.filter(x=>x.nativeHashFoundInPriorManifest).length,priorPNGHashesChecked:prior.reduce((n,x)=>n+x.previewHashesChecked,0),newAssertions:checks.reduce((n,x)=>n+x.total,0),newAssertionsPassed:checks.reduce((n,x)=>n+x.passed,0),newAssertionFailures:checks.flatMap(x=>x.failures.map(f=>({...f,batch:x.batch}))),additionalCustodyFailure:'MAJ-03',criticalDefectsDemonstrated:0,majorDefects:['MAJ-01','MAJ-02','MAJ-03'],newNativeFiles:0,newPNGExports:0,preservation:preserve,stopped:true};
if(report.uniquePrimaries!==75||report.groups!==21||preserve.changed.length||/verification pending/.test(text))throw Error('Incomplete handoff evidence');
fs.writeFileSync(p+'handoff.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
