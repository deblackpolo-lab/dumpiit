import fs from 'node:fs';
const d='design/automation/admin-b06/',m=JSON.parse(fs.readFileSync(d+'model.json')),t=JSON.parse(fs.readFileSync(d+'native-trees.json')),s=m.layouts['30-1366'];
const walk=n=>[n,...(n.children||[]).flatMap(walk)],nodes=walk(t['30-1366']),get=id=>nodes.find(n=>n.id===id),inside=get(s.table.inner),commands=[];
const set=(id,props)=>commands.push({command:'node.set',params:{ids:[id],props}});
set(inside.id,{width:s.c});
for(const r of inside.children){
 set(r.id,{width:s.c});
 set(r.children[0].id,{width:199});
 set(r.children[3].id,{width:280});
 if(r.name!=='Table header')for(const x of r.children[0].children)set(x.id,{width:175});
}
fs.writeFileSync(d+'table-fit-fix-job.json',JSON.stringify([{name:'batch',arguments:{document:m.document,label:'B06 review correction · fit1366 washing queue',onError:'abort',commands},out:d+'table-fit-fix-result.json'},{name:'export',arguments:{document:m.document,ids:[s.root],format:'png',path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/.impeccable/review/admin-b06/A30-1366.png',scale:1,colorProfile:'srgb'}},{name:'save_file',arguments:{document:m.document,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-Admin-B06-A28-33-v0.1.figcraft'},out:d+'final-save-result.json'}]));
console.log(JSON.stringify({commands:commands.length,viewport:s.c,columns:[199,308,275,280]}));
