import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-inspection.json'));
const roots=[...r.screens.filter(s=>s.number==='15').map(s=>s.root),...r.overviews.filter(s=>s.number==='15').map(s=>s.root)],ids=[];
function walk(id){const n=d.nodes[id];if(n.name==='Compatibility feedback')ids.push(id);for(const c of n.children??[])walk(c);}
roots.forEach(walk);
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.1.figcraft';
const requests=[{name:'batch',arguments:{document:file,label:'Essential-copy refinement: show vehicle recovery feedback once',commands:[{command:'node.set',params:{ids,props:{visible:false}}}]}},{name:'save_file',arguments:{document:file,path:file}},{name:'open_file',arguments:{path:file,reload:true}},{name:'inspect_document',arguments:{document:file,allPages:true,depth:2,maxBytes:600000}}];
for(const s of r.screens.filter(s=>s.number==='15'&&s.group==='state'))requests.push({name:'export',arguments:{document:file,ids:[s.root],scale:2,path:s.exportPath}});
for(const s of r.screens.filter(s=>s.group==='main'))requests.push({name:'export',arguments:{document:file,ids:[r.overviews.find(o=>o.number===s.number).root],scale:2,path:s.exportPath}});
requests.push({name:'export',arguments:{document:file,ids:r.overviews.flatMap(s=>[s.root,s.label]),scale:1,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-13-18-v0.1/M2-13-18-six-screen-overview.png'}});
fs.writeFileSync(dir+'copy-dedup-request.json',JSON.stringify(requests,null,2));
fs.writeFileSync(dir+'copy-dedup-plan.json',JSON.stringify({ids,reason:'Live vehicle body and fixed footer used the same feedback binding. Hide redundant body message consistently; preserve one visible footer recovery message and disabled Continue where appropriate.'},null,2));
console.log(JSON.stringify({ids,calls:requests.length}));
