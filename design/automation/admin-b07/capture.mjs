import fs from 'node:fs';import{Sim,walk}from'./simulate.mjs';
const d='design/automation/admin-b07/',m=JSON.parse(fs.readFileSync(d+'model.json')),out='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B07-v0.1/',internal='C:/Users/Nana Kwadwo/Documents/DumpiiT/.impeccable/review/admin-b07/',jobs=[];
const state=s=>({name:'batch',arguments:{document:m.document,label:'B07 render fixture',onError:'abort',commands:Object.entries(m.V).map(([n,id])=>({command:'variable.set',params:{variable:id,value:s.v[id]??m.defaults[n]}})).filter(x=>x.params.value!==undefined)}}),png=(id,path)=>({name:'export',arguments:{document:m.document,ids:[id],format:'png',path,scale:1,colorProfile:'srgb'}});
for(const s of m.screens){const fixture=new Sim(s.root,m.defaults).tick();jobs.push(state(fixture),png(s.root,s.w===1440?out+'A'+s.num+'.png':internal+'A'+s.num+'-'+s.w+'.png'));}
for(const c of JSON.parse(fs.readFileSync(d+'capture-states.json'))){const s={v:c.values};let id=c.id;if(c.full)id=walk(c.id).find(n=>n.name==='Loaded financial records')?.id||id;jobs.push(state(s),png(id,out+c.name+'.png'));}
let s=new Sim(m.main[35].root,m.defaults).tick().press('Receipt preview');jobs.push(state(s),png(s.overlays.at(-1),out+'A35-receipt-preview.png'));
s=new Sim(m.main[35].root,m.defaults).tick();jobs.push(state(s),png(walk(s.root).find(n=>n.name==='Loaded financial records').id,out+'A35-complete-charge-review.png'));
s=new Sim(m.main[34].root,{...m.defaults,b7Focus:true}).tick();jobs.push(state(s),png(s.root,out+'A34-keyboard-focus-representation.png'));
for(const n of [34,38]){const s=new Sim(m.layouts[n+'-1024'].root,m.defaults).tick();jobs.push(state(s),png(s.root,out+'A'+n+'-narrow-1024.png'));}
const base=new Sim(m.main[34].root,m.defaults).tick();jobs.push(state(base),{name:'save_file',arguments:{document:m.document,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-Admin-B07-A34-39-v0.1.figcraft'},out:d+'save-result.json'});
fs.writeFileSync(d+'capture-job.json',JSON.stringify(jobs));console.log(JSON.stringify({exports:jobs.filter(x=>x.name==='export').length}));
