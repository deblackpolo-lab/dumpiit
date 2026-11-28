import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-corrected.json')),commands=[];
const set=(id,props)=>commands.push({command:'node.set',params:{ids:[id],props}}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
const roots=[...r.screens.filter(s=>s.large).map(s=>s.root),...r.lowerStudies.filter(s=>s.group==='large').map(s=>s.root),...r.fullReviews.filter(s=>s.group==='large').map(s=>s.root)];
for(const root of roots)for(const n of desc(root).filter(n=>n.type==='instance'&&n.component===r.lib.buttons.Text))for(const t of desc(n.id).filter(t=>t.type==='text'))set(t.id,{textAlign:'center'});
set(r.overviewNote,{characters:'Synthetic B:20 +15 +7 =42. Paystack is simulated.22–24 retain DEMO-0042; later service outcomes are separate variants.'});
for(const s of r.screens.filter(s=>s.number==='23')){const node=d.nodes[s.root];const note=Object.values(d.nodes).find(n=>n.parent===s.page&&n.name==='Prototype review annotation'&&(n.transform?.[4]??0)===(node.transform?.[4]??0)&&(n.transform?.[5]??0)===(node.transform?.[5]??0)-40);if(note)set(note.id,{characters:s.group==='state'?'Synthetic history variant · '+s.variant+'.':s.group==='compact'||s.group==='large'?'Layout study · synthetic booking history.':'Confirmed scenario · DEMO-0042. Empty account is a separate variant.'});}
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.2.figcraft';
fs.writeFileSync(dir+'align-and-label-request.json',JSON.stringify([{name:'batch',arguments:{document:file,label:'Restore centered enlarged text actions and truthful external scenario labels',commands}},{name:'save_file',arguments:{document:file,path:file}}],null,2));
console.log({commands:commands.length});
