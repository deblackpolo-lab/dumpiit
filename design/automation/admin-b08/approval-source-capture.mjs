import fs from 'node:fs';
import {Sim} from './simulate.mjs';
const d='design/automation/admin-b08/',m=JSON.parse(fs.readFileSync(d+'model.json')),out='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B08-v0.1/';
const jobs=[];
for(const [name,over] of [
 ['A45-purchase-approval-pending',{b8orderIdx:1,b8newExists:true,b8newStage:1,b8orderConfirmed:true}],
 ['A45-office-fuel-approval-source',{b8orderIdx:2,b8fuelExists:true,b8fuelStage:1,b8orderConfirmed:true}]
]){
 const s=new Sim(m.main[45].root,{...m.defaults,...over}).tick().press('Review order');
 jobs.push({name:'batch',arguments:{document:m.document,label:'B08 source-linked approval capture',onError:'abort',commands:Object.entries(m.V).map(([k,id])=>({command:'variable.set',params:{variable:id,value:s.v[id]??m.defaults[k]}})).filter(x=>x.params.value!==undefined)}},
 {name:'export',arguments:{document:m.document,ids:[m.dialogs['Order review'].root],format:'png',path:out+name+'.png',scale:1,colorProfile:'srgb'}});
}
fs.writeFileSync(d+'approval-source-capture-job.json',JSON.stringify(jobs));
console.log('Prepared two source-linked approval exports; no native mutation performed.');
