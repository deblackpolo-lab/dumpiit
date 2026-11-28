import fs from 'node:fs';
const p='design/automation/admin-b13/',manifest=JSON.parse(fs.readFileSync(p+'delivery-manifest.json'));
const evidence=['checks.json','additional-checks.json','coverage-checks.json'].map(n=>JSON.parse(fs.readFileSync(p+n)));
if(evidence.some(e=>e.passed!==e.total))throw Error('Open callback check');
const passed=evidence.reduce((n,e)=>n+e.passed,0),total=evidence.reduce((n,e)=>n+e.total,0);
const path='design/DumpIt-Admin-B13-review.md';let s=fs.readFileSync(path,'utf8');
s=s.replace(/\*\*69\/69 checks pass\*\*[^\n]*/,`**${passed}/${total} checks pass**: 54 source/permission/financial/custody/media/notification/deletion callback checks, 15 binding/template/version/case-scope/width checks and 10 overdue/recovery-exception checks. These execute callbacks read from FigCraft, not a replacement implementation.`);
s=s.replace(/native file [\d,]+ bytes/,`native file ${manifest.native.bytes.toLocaleString('en-US')} bytes`);
s=s.replace(/\*\*Exports:\*\*[^\n]*/,`**Exports:** ${manifest.publicPNGs} public PNGs: five main views, one numbered overview, one control-state strip and 24 essential state/narrow examples. ${manifest.internalPNGs} internal captures comprise ten main width studies, two overdue width studies and reopened A65; no unrelated batch exports were recreated.`);
if(!s.includes('### Focused independent-review corrections'))s=s.replace('## Verification record',`### Focused independent-review corrections

The initial finish reviewer requested explicit overdue, failed-access and appointment-conflict coverage. These were added as reachable review scenarios and existing A65/A66/A67 variants, with no new primary screen numbers or system changes.

- **F1 — Overdue staff follow-up:** [A65 list](exports/admin-B13-v0.1/F1-overdue-A65-1440.png) and [linked case](exports/admin-B13-v0.1/F1-overdue-linked-case.png). Case reported 19 February 2027 at 13:00, recorded staff follow-up 13:15, synthetic fixture clock 13:30. The label is overdue relative to that recorded follow-up, not a response-time policy. Source, owner, original appointment and unperformed return remain intact. The 1366/1024 studies retain this state and matching-width navigation; the narrow table scrolls to its remaining columns.
- **F2 — Failed access:** [recovery arrangement](exports/admin-B13-v0.1/F2-failed-access.png) and [owning source](exports/admin-B13-v0.1/F2-failed-access-source.png). The synthetic access attempt ACC-B13-19 performed no service. Recovery remains owed; reason and context persist when inspecting the source.
- **F2 — Conflicting appointment:** [blocked proposal](exports/admin-B13-v0.1/F2-conflicting-appointment.png) and [source references/times](exports/admin-B13-v0.1/F2-conflicting-appointment-source.png). The proposed 22 February 10:00–12:00 window overlaps the isolated CAP-B13-01 10:00–11:00 capacity fixture. It remains unbooked; review/confirmation/result/retry guards retain the reason and prevent effects. The original booking is not cancelled or replaced. This establishes no capacity or remedy policy.

Unavailable/restricted sources keep exception evidence masked. Existing partial-return state still owes temporary-bin retrieval and included rubbish. Baseline scenario selection clears exception flags. Checkpoint: [before coverage correction](checkpoints/admin-b13/B13-before-finish-coverage.figcraft).

These later fixtures were checked through actual saved callback AST and inspected native exports; they were **not** separately replayed manually through CUA. The five original visible journeys below remain separate evidence. See [coverage checks](automation/admin-b13/coverage-checks.json) and [chronology](automation/admin-b13/coverage-chronology.json).

## Verification record`);
if(!s.includes('pre-existing mobile metadata'))s=s.replace('Existing `DESIGN.md` and `.impeccable/design.json` are preserved.','Existing `DESIGN.md` and `.impeccable/design.json` are preserved. Known pre-existing mobile metadata drift is reported without repair; the scoped Admin system governs this extension.');
fs.writeFileSync(path,s);
manifest.verification={callbackChecks:passed,total,visibleFigCraftJourneys:5,laterCoverageFixtures:'Actual saved callback AST and static native exports; no additional manual CUA playback',initialFinishReview:'.impeccable/review/admin-b13/finish-review.md',finishVerdict:'.impeccable/review/admin-b13/finish-verdict.md',documentationComparison:'.impeccable/review/admin-b13/documentation-comparison-final.md'};
fs.writeFileSync(p+'delivery-manifest.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify({checks:passed,pngs:manifest.pngs.length,nativeBytes:manifest.native.bytes}));
