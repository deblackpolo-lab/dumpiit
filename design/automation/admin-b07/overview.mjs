import fs from'node:fs';import{C,cs,run,frame,txt,ref}from'../admin-b01/core.mjs';
const d='design/automation/admin-b07/',m=JSON.parse(fs.readFileSync(d+'model.json')),root=frame(m.pages.review,'B07 · Numbered six-screen overview',2256,1130,{fill:C.bg,clip:true},0,1100);
txt(root,'Review title','B07 · A34–A39 · Owner visual review',2208,28,36,'Semibold',C.text,24,24);
txt(root,'Scope','Six registered primary screens · Synthetic financial records · A40 onward held',2208,14,20,'Regular',C.quiet,24,72);
let i=0;for(let n=34;n<=39;n++){const x=24+i%3*744,y=120+Math.floor(i/3)*504;txt(root,'Screen identification',`A${n} / ${m.regs[n]} — ${m.names[n]}`,720,18,24,'Semibold',C.text,x,y);run('image.place',{parent:ref(root),path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/admin-B07-v0.1/A'+n+'.png',width:720,height:450,x,y:y+28,mode:'fit',name:'A'+n+' · Actual native frame preview'});i++;}
run('page.select',{id:m.pages.review});run('select.set',{ids:[ref(root)]});run('view.zoomSelection',{});
fs.writeFileSync(d+'overview-job.json',JSON.stringify({name:'batch',arguments:{document:m.document,label:'B07 · Six-screen owner review overview',onError:'abort',commands:cs},out:d+'overview-result.json'}));fs.writeFileSync(d+'overview-alias.json',JSON.stringify({root}));
