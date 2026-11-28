import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='design/automation/mobile-m2-13-18-v03/';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const before=read(dir+'native-before.json'),after=read(dir+'native-inspection.json'),r=read(dir+'screen-ids.json');
const display=new Set([r.vars.SummaryLabel,r.vars.SummaryAmount,r.vars.ContentHeight]);
function canonical(x){if(Array.isArray(x))return x.map(canonical);if(x&&typeof x==='object')return Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));return x;}
const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
function stripActions(list){return (list??[]).flatMap(action=>{if(action.type==='setVariable'&&display.has(action.variable))return [];const a=structuredClone(action);if(a.blocks){a.blocks=a.blocks.map(b=>({...b,actions:stripActions(b.actions)}));if(a.blocks.every(b=>b.actions.length===0))return [];}return [a];});}
const interactions=x=>(x??[]).map(t=>({...t,actions:stripActions(t.actions)}));
const missingNodes=[],actionDifferences=[],bindingDifferences=[],expectedAmountRebindings=[];
for(const [id,n] of Object.entries(before.nodes)){
 const m=after.nodes[id];if(!m){missingNodes.push({id:Number(id),name:n.name,type:n.type,parent:n.parent});continue;}
 if(!eq(interactions(n.interactions),interactions(m.interactions)))actionDifferences.push(Number(id));
 for(const [field,variable]of Object.entries(n.bound??{}))if(m.bound?.[field]!==variable){const expected=field==='characters'&&variable===r.vars.PriceText&&m.bound?.[field]===r.vars.SummaryAmount; (expected?expectedAmountRebindings:bindingDifferences).push({id:Number(id),field,before:variable,after:m.bound?.[field]??null});}
}
const originalFiles=read(dir+'preservation-before.json').map(f=>({path:f.Path,unchanged:crypto.createHash('sha256').update(fs.readFileSync(f.Path)).digest('hex').toUpperCase()===f.Hash}));
function descendants(id){return [after.nodes[id],...(after.nodes[id]?.children??[]).flatMap(descendants)].filter(Boolean);}
const owned=[...r.screens,...r.overviews,...r.sheets,{root:r.normalLower13.root}];
const ownNodes=[...new Map(owned.flatMap(s=>descendants(s.root)).map(n=>[n.id,n])).values()];
const visibleText=ownNodes.filter(n=>n.type==='text'&&n.visible!==false).map(n=>({id:n.id,text:n.characters}));
const oldCopy=visibleText.filter(n=>/Company-owned bins · collection only|Collection · GH|Draft subtotal/.test(n.text));
const file='design/DumpIt-mobile-M2-13-18-v0.3.figcraft';
const reopened=JSON.parse(read(dir+'reopen-results.json')[0].content[0].text).document;
const exports=fs.readdirSync('design/exports/mobile-M2-13-18-v0.3',{recursive:true}).filter(p=>p.endsWith('.png'));
const dateScenes=owned.filter(s=>s.number==='16').map(s=>{const dates=descendants(s.root).filter(n=>n.name==='Chosen collection date');const body=descendants(s.root).find(n=>n.name==='Content');return {root:s.root,duplicateDateHidden:dates.every(n=>n.visible===false),bodyHeight:body?.height,cardNames:(body?.children??[]).map(id=>after.nodes[id]).filter(n=>n?.type==='frame').map(n=>n.name)};});
const card=after.nodes[4921],cardChildren=card.children.map(id=>after.nodes[id]);
const price=cardChildren.find(n=>n.type==='text'&&/GH/.test(n.characters)),stepper=cardChildren.find(n=>n.type==='instance'&&n.component===4868);
const variableChanges=before.variables.variables.filter(v=>!eq(v,after.variables.variables.find(w=>w.id===v.id))).map(v=>v.id);
const audit={date:'2026-11-17',scope:'13–18 + BK07 layout revision v0.3; pending owner visual approval',native:{path:fs.realpathSync(file),bytes:fs.statSync(file).size,reopenedDocument:reopened.id,reopenedDirty:reopened.dirty,pages:after.pages.length,nodes:Object.keys(after.nodes).length,images:reopened.images},preservation:{originalFiles,allOriginalFilesUnchanged:originalFiles.every(f=>f.unchanged),missingNodes,originalArtworkMasters:[4872,4874,4876,4878,4880].map(id=>({id,present:!!after.nodes[id]})),prototypeSettingsUnchanged:eq(before.nodes[4864].prototype,after.nodes[4864].prototype)},interactionAudit:{method:'Compare every original native node interaction after recursively removing only new display-variable actions and their empty conditional wrappers. Numerical pricing, eligibility, guards and navigation remain in the comparison.',actionDifferences,originalVariablesChanged:variableChanges,expectedAmountRebindings,unexpectedLostBindings:bindingDifferences,displayOnlyVariables:[...display]},coverage:{primary:r.screens.filter(s=>s.group==='main').length,registeredScenes:r.screens.length,states:r.screens.filter(s=>s.group==='state').length,compact:r.screens.filter(s=>s.group==='compact').length,enlarged:r.screens.filter(s=>s.group==='large').length,bk07Scenes:r.sheets.length,overviewCopies:r.overviews.length,additionalNormalLowerStudy:r.normalLower13.root,totalProgrammeMain:60,totalProgrammeSheetFamilies:22},layout:{normalMediumCard:{height:card.height,priceY:price?.transform?.[5]??0,priceHeight:price?.height,stepperY:stepper?.transform?.[5],stepperHeight:stepper?.height,priceToStepperGap:stepper?.transform?.[5]-(price?.transform?.[5]??0)-price?.height},summaryBars:r.summaryBars.length,dateScenes,removedCopyStillVisible:oldCopy},exports:{count:exports.length,files:exports},result:originalFiles.every(f=>f.unchanged)&&!missingNodes.length&&!actionDifferences.length&&!bindingDifferences.length&&!variableChanges.length?'Preservation and native interaction comparison pass. Static inspection and recorded FigCraft playback only; owner visual approval pending.':'Review audit findings before delivery.'};
fs.writeFileSync(dir+'final-audit.json',JSON.stringify(audit,null,2));
console.log(JSON.stringify({native:audit.native,originalFiles:originalFiles.length,allOriginalFilesUnchanged:audit.preservation.allOriginalFilesUnchanged,missingNodes,prototypeSettingsUnchanged:audit.preservation.prototypeSettingsUnchanged,actionDifferences,variableChanges,expectedAmountRebindings:expectedAmountRebindings.length,bindingDifferences,coverage:audit.coverage,card:audit.layout.normalMediumCard,removedCopy:oldCopy,exports:exports.length},null,2));
