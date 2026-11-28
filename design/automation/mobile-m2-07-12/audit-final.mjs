import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='design/automation/mobile-m2-07-12/';
const r=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
const n=JSON.parse(fs.readFileSync(dir+'native-inspection.json'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').toUpperCase();
const preservation=JSON.parse(fs.readFileSync(dir+'preservation-before.json')).map(q=>({path:q.Path,unchanged:hash(q.Path)===q.Hash}));
const main=r.screens.filter(s=>s.group==='main');
const m1Visual=r.m1.mains.map(s=>{const base=s.number+'-'+s.id.toLowerCase()+'.png';return {screen:s.number,unchanged:hash(dir+'m1-preservation-previews/'+base)===hash('design/exports/mobile-M1-v0.4/'+base)};});
const nativeM1='design/DumpIt-mobile-M1-v0.4.figcraft';
const checkpoint='design/checkpoints/2026-11-16-before-M2-07-12/DumpIt-mobile-M1-v0.4.figcraft';
const paths=[...r.screens,...Object.values(r.sheets),...Object.values(r.bounds)].map(s=>s.exportPath);
const ids=new Set();
function visit(id){if(ids.has(id))return;ids.add(id);for(const c of n.nodes[id]?.children??[])visit(c);}
for(const s of [...r.screens,...Object.values(r.sheets)])visit(s.root);
const branding=[...ids].filter(id=>/dumpi+t/i.test(n.nodes[id]?.characters??'')).map(id=>({id,text:n.nodes[id].characters}));
const brokenDestinations=[];
function checkActions(value,node){if(!value||typeof value!=='object')return;if(value.dest!==undefined&&!n.nodes[value.dest])brokenDestinations.push({node,dest:value.dest});for(const child of Object.values(value))if(typeof child==='object')checkActions(child,node);}
for(const id of ids)checkActions(n.nodes[id]?.interactions,id);
const output={checkedAt:new Date().toISOString(),connection:{application:'FigCraft',version:'0.18.1',mode:'attached',port:7979},main:main.map(s=>({number:s.number,id:s.id,root:s.root,export:s.exportPath})),groups:Object.fromEntries([...new Set(r.screens.map(s=>s.group))].map(g=>[g,r.screens.filter(s=>s.group===g).length])),sheets:Object.keys(r.sheets).length,reviewBoundaries:Object.keys(r.bounds).length,missingExports:paths.filter(p=>!fs.existsSync(p)),duplicateExportPaths:paths.filter((p,i,a)=>a.indexOf(p)!==i),m1NativeUnchanged:hash(nativeM1)===hash(checkpoint),m1PrimaryVisuals:m1Visual,preservedFiles:preservation.length,preservationChanged:preservation.filter(q=>!q.unchanged),native:{pages:n.pages.length,nodes:Object.keys(n.nodes).length,styles:Object.keys(n.styles).length},limits:['Static native design/export inspection and FigCraft prototype playback only.','No React Native runtime, OS keyboard, real permission dialog, screen-reader or backend test.','M2 visual approval and complete Customer acceptance remain pending.']};
fs.writeFileSync(dir+'final-audit.json',JSON.stringify(output,null,2));
output.nativeGraphChecks={scope:'74 M2 phone frames/studies and 14 sheets, including child layers',leftoverBranding:branding,missingInteractionDestinations:brokenDestinations,primaryMetadata:r.screens.filter(s=>s.group==='main').map(s=>({root:s.root,number:n.nodes[s.root].plugin_data?.['dumpit.number'],canonicalId:n.nodes[s.root].plugin_data?.['dumpit.canonicalId']}))};
if(fs.existsSync(dir+'reopen-results.json')){const q=JSON.parse(fs.readFileSync(dir+'reopen-results.json'));const doc=JSON.parse(q[0].content[0].text).document;output.reopen={document:doc.id,dirty:doc.dirty,rendered:!q.some(x=>x.isError),result:dir+'reopen-results.json'};}
output.finishReview={disposition:'ship',findings:[{finding:'Shop fallback context',status:'resolved'},{finding:'Multiple-location preview collision',status:'resolved'},{finding:'Product/design approval persistence',status:'resolved'}],scope:'Static prototype reviewed fixes only; owner review pending'};
fs.writeFileSync(dir+'final-audit.json',JSON.stringify(output,null,2));
fs.writeFileSync(dir+'playback-observations.json',JSON.stringify({surface:'Existing Windows FigCraft presenter',method:'Sky window screenshots and clicks',observed:['Returning-customer filled Sign in → sending → shared email verification.','Paste code → verify → checking → Home directly, skipping new-registration celebration.','Home booking action with returning profile fixture → saved locations.','Select Shop → Use this location → Start a pickup shows Shop / 8 Market Lane / Mensah Stores with pay-as-you-go and price not calculated.','Choose bins opens a wide reviewer-only frame-13 boundary; no bin-selection app screen, booking or payment is created.'],issueObservedAndCorrected:'During the initial playback a loading frame briefly displayed Home before Shop. The loading frame now shows neutral service-eligibility progress; revised export inspected.',notTested:['Real email sending/authentication or staff authorisation','React Native runtime','OS keyboard','Actual OS permissions or location services','Screen reader','Real payment or booking','Every prototype branch via click playback']},null,2));
console.log(JSON.stringify(output,null,2));
