import fs from'node:fs';import{readNative}from'../admin-acceptance/archive.mjs';
const p='design/automation/admin-remediation-v02/',m=JSON.parse(fs.readFileSync(p+'model.json')),d=readNative('design/checkpoints/admin-acceptance-v02/imported-before-remediation.figcraft'),q=JSON.parse(fs.readFileSync(p+'inspection.json'));
// Preparation only. Every mutation is executed through FigCraft MCP by phase-b.mjs.
const names=Object.fromEntries(d.variables.variables.map(v=>[v.id,v.name]));
const select=[39,45,47,49,52,56,57,58,59,60,61,63,64,66];
const info={};const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);
for(const n of select){const s=m.main[n];info[n]=walk(s.root).filter(x=>x.type==='text'||x.interactions?.length).map(x=>({id:x.id,parent:x.parent,name:x.name,text:x.characters,bound:Object.fromEntries(Object.entries(x.bound||{}).map(([k,v])=>[k,names[v]||v])),xy:x.transform?.slice(4),w:x.width,h:x.height}));}
const detail={};for(const[k,s]of Object.entries(m.dialogs))if(/B10|B11|B12|B06/.test(k))detail[k]=walk(s.root).filter(x=>x.type==='text'||x.interactions?.length).map(x=>({id:x.id,parent:x.parent,name:x.name,text:x.characters,bound:Object.fromEntries(Object.entries(x.bound||{}).map(([k,v])=>[k,names[v]||v])),xy:x.transform?.slice(4)}));
fs.writeFileSync(p+'focused-inspection.json',JSON.stringify({screens:info,dialogs:detail}));console.log('Focused source inspection saved');
