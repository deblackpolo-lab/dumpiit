import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),doc=JSON.parse(fs.readFileSync(dir+'native-inspection.json'));
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.2.figcraft',base='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-13-18-v0.2/';
const descend=id=>[doc.nodes[id],...(doc.nodes[id]?.children??[]).flatMap(descend)],commands=[],changed=[];
for(const s of r.screens.filter(s=>!s.live&&['17','18'].includes(s.number)&&s.f.BinCount===1&&s.f.Medium===1&&s.f.Date===1)){
 const f=s.f;f.Date=3;f.DateFee=15;f.Total=f.Collection+f.VehicleFee+f.DateFee+f.WashFee+f.TempFee;f.PriceText='Subtotal · GH₵ '+f.Total;f.DateText='Tue 24 Nov 2026 · custom';f.D1Selected=false;f.D2Selected=false;f.D3Selected=true;
 const amount=descend(s.root).find(n=>n.name==='Draft amount');if(amount.bound?.characters)throw Error('Variant amount must remain frozen');commands.push({command:'node.set',params:{ids:[amount.id],props:{characters:f.PriceText}}});changed.push({root:s.root,variant:s.variant,exportPath:s.exportPath,total:f.Total});
}
const calls=[{name:'batch',arguments:{document:file,label:'Align single-Medium selected washing/return variants with A/B/C custom-date examples',commands}}];
for(const s of changed)calls.push({name:'export',arguments:{document:file,ids:[s.root],scale:2,path:s.exportPath}});
for(const group of ['compact','large'])calls.push({name:'export',arguments:{document:file,ids:r.screens.filter(s=>s.group===group&&!s.lowerStudy).map(s=>s.root),scale:1,path:base+'M2-'+group+'-overview.png'}});
calls.push({name:'save_file',arguments:{document:file,path:file}},{name:'open_file',arguments:{path:file,reload:true}},{name:'inspect_document',arguments:{document:file,depth:2,allPages:true,maxBytes:600000}});
fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(r,null,2));fs.writeFileSync(dir+'variant-alignment-plan.json',JSON.stringify(changed,null,2));fs.writeFileSync(dir+'variant-alignment-request.json',JSON.stringify(calls,null,2));console.log(JSON.stringify(changed));
