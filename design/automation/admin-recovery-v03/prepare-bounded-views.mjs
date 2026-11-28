import fs from 'node:fs';
import assert from 'node:assert/strict';
import {readNative,sha} from '../admin-acceptance/archive.mjs';
import {NativeSim} from '../admin-acceptance/simulate-native.mjs';
const p='design/automation/admin-recovery-v03/',m=JSON.parse(fs.readFileSync('design/automation/admin-remediation-v02/model.json')),d=readNative(m.path),base='C:/Users/Nana Kwadwo/Documents/DumpiiT/';
// Recheck only the one assertion affected by the wrapper's cross-realm [] comparison.
// The original source/action AST and the other32 successful assertions are unchanged.
const nav=[];for(const[label,num]of[['Dashboard',1],['Bookings',2],['Dispatch',4],['Routes & monitoring',5]]){const s=new NativeSim(d,m,m.main[70].root).tick();s.press(label);assert.equal(s.root,m.main[num].root);assert.deepEqual(s.missing,[]);nav.push({label,root:s.root,pass:true})}
fs.writeFileSync(p+'navigation-harness-recheck.json',JSON.stringify({reason:'The VM wrapper compared [] arrays from different JavaScript realms with deepStrictEqual. That is a harness error, not a changed native destination. Only this assertion was rechecked, in one realm; the full33 checks were not rerun.',pass:true,nav,sourceSha256:sha(fs.readFileSync(m.path))},null,2));
const roots=[1,2,21,33,39,49,60,66,70].map(num=>{const n=d.nodes[m.main[num].root];return{num,id:n.id,interactions:n.interactions?.map(i=>({trigger:i.trigger,topLevel:i.actions.length})),children:(n.children||[]).length}});
fs.writeFileSync(p+'focused-root-triggers.json',JSON.stringify(roots,null,2));
const caps=JSON.parse(fs.readFileSync(p+'v02-capture-scenarios.json')),targets=[],make=(num,w=1440)=>new NativeSim(d,m,w===1440?m.main[num].root:m.layouts[num+'-'+w].root).tick();
const add=(name,s,root=s.overlays.at(-1)||s.root)=>targets.push({name,root,values:s.v,method:'State selected from saved-action evaluator; rendered by installed FigCraft CLI. Static evidence only.'});
for(const num of[70,1,2,39,66])add('A'+String(num).padStart(2,'0')+'-saved-corrected-1440',make(num));
for(const[num,w]of[[70,1024],[1,1366]])add('A'+String(num).padStart(2,'0')+'-saved-corrected-'+w,make(num,w));
const s=make(70);s.press('Global search');add('Shared-workspace-drawer-corrected',s);
const f=caps.find(x=>/F-A21-accepted-original-temp-still-owed/.test(x.name));if(!f)throw Error('Expected accepted Ama source state missing');
targets.push({...f,name:'A21-original-with-Ama-temporary-owed'});const f33=new NativeSim(d,m,m.main[33].root,f.values).tick();add('A33-accepted-original-temporary-owed',f33);
const b=new NativeSim(d,m,m.main[39].root).tick();const value=(function walk(id){return[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)]})(b.root).find(n=>n.bound?.characters===m.V.b7Account);b.click(value.id);add('A49-settlement-source-account',b);b.press('Financial overview');add('A60-matched-settlement-overview',b);
const template=JSON.parse(fs.readFileSync('design/automation/admin-remediation-v02/render-template.json')),commands=[],manifest=[];fs.mkdirSync('design/exports/admin-acceptance-v0.3',{recursive:true});
for(const x of targets){const values=structuredClone(template);for(const v of Object.values(values.meta.variables))if(v.id in x.values)for(const mode of Object.keys(v.valuesByMode))v.valuesByMode[mode]=x.values[v.id];const varsPath=p+'values-'+x.name+'.json',path='design/exports/admin-acceptance-v0.3/'+x.name+'.png';fs.writeFileSync(varsPath,JSON.stringify(values));commands.push({command:'variable.import',params:{variables:base+varsPath}},{command:'file.export',params:{ids:[x.root],format:'png',path:base+path,scale:1,contentsOnly:true}});manifest.push({name:x.name,root:x.root,path,stateSource:x.method||'Saved v0.2 focused-check scenario; static state, not actual GUI playback'});}
fs.writeFileSync(p+'bounded-render-commands.json',JSON.stringify(commands));fs.writeFileSync(p+'bounded-render-plan.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify({recheckedNavigation:nav,roots,views:manifest.map(x=>x.name)},null,2));
