import fs from'node:fs';
import{C,cs,run,frame,txt,ref}from'../admin-b01/core.mjs';
const d='design/automation/admin-b05/',m=JSON.parse(fs.readFileSync(d+'model.json'));
if(m.overview)throw Error('Overview already exists; inspect before replay');
const root=frame(m.pages.review,'B05 · Numbered four-screen overview',1512,1130,{fill:C.bg,clip:true},0,1100);
txt(root,'Review title','B05 · A24–A27 · Owner visual review',1464,28,36,'Semibold',C.text,24,24);
txt(root,'Scope','Four registered primary screens · Synthetic records · A28 onward held',1464,14,20,'Regular',C.quiet,24,72);
let i=0;for(let n=24;n<=27;n++){const x=24+i%2*744,y=120+Math.floor(i/2)*504;
txt(root,'Screen identification',`A${n} / ${m.regs[n]} — ${m.names[n]}`,720,18,24,'Semibold',C.text,x,y);
run('image.place',{parent:ref(root),path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B05-v0.1/A'+n+'.png',width:720,height:450,x,y:y+28,mode:'fit',name:'A'+n+' · Actual native frame preview'});i++;}
fs.writeFileSync(d+'overview-job.json',JSON.stringify({name:'batch',arguments:{document:m.document,label:'B05 · Four-screen owner review overview',onError:'abort',commands:cs},out:d+'overview-result.json'}));
fs.writeFileSync(d+'overview-alias.json',JSON.stringify({root}));
