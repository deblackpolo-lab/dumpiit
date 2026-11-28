import fs from 'node:fs';
import {Sim} from './simulate.mjs';
const d='design/automation/admin-b06/',m=JSON.parse(fs.readFileSync(d+'model.json'));
m.overview=JSON.parse(JSON.parse(fs.readFileSync(d+'overview-result.json')).content[0].text)[0].id;
fs.writeFileSync(d+'model.json',JSON.stringify(m,null,2));
const base=new Sim(m.main[28].root,m.defaults).tick();
const jobs=[{name:'batch',arguments:{document:m.document,label:'Restore B06 review baseline',onError:'abort',commands:Object.entries(m.V).map(([n,id])=>({command:'variable.set',params:{variable:id,value:base.v[id]??m.defaults[n]}})).filter(x=>x.params.value!==undefined)}},{name:'export',arguments:{document:m.document,ids:[m.overview],format:'png',path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B06-v0.1/B06-A28-33-overview.png',scale:1,colorProfile:'srgb'}},{name:'save_file',arguments:{document:m.document,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-Admin-B06-A28-33-v0.1.figcraft'},out:d+'final-save-result.json'}];
fs.writeFileSync(d+'finish-capture-job.json',JSON.stringify(jobs));
console.log(JSON.stringify({overview:m.overview,document:m.document}));
