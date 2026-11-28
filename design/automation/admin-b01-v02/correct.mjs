import fs from 'node:fs';
import {cs,run,set,ref} from '../admin-b01/core.mjs';
const dir='design/automation/admin-b01-v02/',d=JSON.parse(fs.readFileSync(dir+'saved.json','utf8')),n=d.nodes,m=JSON.parse(fs.readFileSync('design/automation/admin-b01/model.json','utf8'));
function walk(id){return[n[id],...(n[id].children||[]).flatMap(walk)]}
const prop=(id,properties)=>run('instance.setProperties',{ids:[id],properties});
run('file.rename',{name:'DumpIt-Admin-B01-A01-06-v0.2'});
for(const z of Object.values(n)){
 if(z.type==='instance'&&z.component===150){
  const p=z.props||{};
  if(z.name==='Cell Payment'&&p.Secondary?.startsWith('GH₵'))set(z.children[1],{visible:true});
  if(/^(Completed|Recorded)\d/.test(p.Secondary||''))prop(z.id,{Secondary:p.Secondary.replace(/^(Completed|Recorded)(\d)/,'$1 $2')});
 }
 if(z.name==='Assignment review'&&z.layout?.mode==='vertical')set(z.id,{gap:12});
 if(z.name==='Search focus ring')set(z.id,{y:186});
}
for(const s of m.screens.filter(s=>s.num===5)){
 const ns=walk(s.root),stops=ns.find(z=>z.name==='Ordered stops'),outer=ns.find(z=>z.name==='Table horizontal scroll'),table=ns.find(z=>z.name==='Structured table'),added=ns.find(z=>z.name==='Added collection'),moved=ns.find(z=>z.name==='Row RET-M5-05'&&z.parent===stops.id),monthly=ns.find(z=>z.name==='Assigned monthly collection');
 const tw=Math.max(1064,s.c),widths=[56,224,240,tw-688,168];
 for(const rid of table.children){const r=n[rid];r.children.forEach((id,i)=>set(id,{width:widths[i]}));}
 moved.children.forEach((id,i)=>set(id,{width:widths[i]}));
 monthly.children.forEach((id,i)=>set(id,{width:widths[i]}));
 let x=0;for(let i=0;i<4;i++){const c=ns.find(z=>z.parent===added.id&&z.name==='Assigned stop / '+i);set(c.id,{x,width:widths[i]});x+=widths[i];}
 // Keep all dynamically visible stops inside the existing rounded horizontal viewport.
 run('node.reparent',{ids:[added.id,moved.id,monthly.id],parent:table.id});
 set(outer.id,{width:s.c,stroke:'#414141'});set(added.id,{stroke:'none',cornerRadius:0});
}
fs.writeFileSync(dir+'correct-job.json',JSON.stringify({name:'batch',arguments:{document:2,label:'B01 v0.2 inspection corrections',onError:'abort',commands:cs},quiet:true,out:dir+'correct-result.json'}));
console.log(JSON.stringify({commands:cs.length}));
