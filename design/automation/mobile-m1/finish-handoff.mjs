import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
const base=new URL('./',import.meta.url);const data=JSON.parse(await readFile(new URL('screen-ids.json',base),'utf8'));const aliases=JSON.parse(await readFile(new URL('screen-aliases.json',base),'utf8'));
const commands=[];
// Stable names are part of the prototype handoff, including matched motion layers.
for(const key of ['release','drop']){const raw=aliases.variants[key];for(const suffix of ['Illustration','Rubbish bag']){const id=data.nameToId[raw.root+'/'+suffix];if(id)commands.push({command:'node.set',params:{ids:[id],props:{name:suffix}}});}}
for(const suffix of ['Illustration','Rubbish bag']){const id=data.nameToId[aliases.mains[4].root+'/'+suffix];if(id)commands.push({command:'node.set',params:{ids:[id],props:{name:suffix}}});}
// The same foreground is present on both bag-motion endpoints, avoiding a
// fade-in of the occlusion layer while the bag crosses the opening.
commands.push({command:'node.set',params:{ids:[1485],props:{name:'Bin foreground'}}});
commands.push({command:'node.create',as:'releaseRim',params:{type:'frame',name:'Bin foreground',parent:data.variants.release.root,x:164,y:346,width:170,height:168,props:{fill:'none',clip:true},select:false}});
commands.push({command:'image.place',params:{path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/assets/dumpit-verification-character-v2.png',parent:{$ref:'releaseRim'},x:-140,y:-174,width:342,height:342,mode:'fit',name:'Exact foreground rim and bin body'}});
await writeFile(new URL('finish-requests.json',base),JSON.stringify([
 {name:'batch',arguments:{document:2,label:'M1 matched storyboard layer names',commands}},
 {name:'save_file',arguments:{document:2}},
 {name:'export',arguments:{ids:[data.variants.release.root],scale:2,path:data.variants.release.exportPath}},
 {name:'inspect_ui',arguments:{}},
 {name:'inspect_document',arguments:{depth:1,allPages:true}}
],null,2));
const root='C:/Users/Nana Kwadwo/Documents/DumpiiT';const out=`${root}/design/exports/mobile-M1-v0.2`;
await copyFile(new URL('confirmation-results.json.image-3-0.png',base),`${out}/M1-six-screen-overview.png`);
await copyFile(new URL('confirmation-results.json.image-32-0.png',base),`${out}/M1-compact-layout-overview.png`);
const order=await readFile(`${root}/docs/DumpIt-mobile-design-order.md`,'utf8');const section=order.split('## 3. Ordered primary full-screen register')[1].split('## 4. Exact custom overlay register')[0];const rows=[...section.matchAll(/^\| (\d{2}) \| ([A-Z]{2}-\d{2}) \| (.*?) \| (.*?) \|$/gm)].map(m=>({number:m[1],id:m[2],name:m[3]}));
if(rows.length!==60||new Set(rows.map(r=>r.number)).size!==60)throw new Error('Mobile register does not reconcile to 60; no ledger written.');
const quote=x=>'"'+String(x).replaceAll('"','""')+'"';
const lines=[['Order','Canonical ID','Main screen','Role','Status','Approval','Notes']];for(const r of rows){const n=Number(r.number);const role=r.id.startsWith('SH')?'Shared':r.id.startsWith('DR')?'Driver':'Customer';lines.push([r.number,r.id,r.name,role,n<=6?'Ready for owner review':n<=45?'Not started':'Held until Customer acceptance','Pending',n<=6?'M1 visual checkpoint only; states/layouts are additional':n>45?'Do not begin before complete Customer acceptance':'Continue in small groups only after M1 visual approval']);}
await writeFile(`${root}/design/mobile-design-register.csv`,lines.map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n');
const overlays=order.split('## 4. Exact custom overlay register')[1].split('## 5. State-only IDs')[0];const sheets=[...overlays.matchAll(/^\| (\d{2}) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm)].map(m=>[m[1],m[2].trim(),m[3].trim(),m[4].trim()]);if(sheets.length!==22)throw new Error('Overlay register did not reconcile to 22.');
await writeFile(`${root}/design/mobile-sheet-register.csv`,[['Family','Canonical IDs','Host','Obligation','Status'],...sheets.map(r=>[...r,r[0]==='01'?'Entry explanation only in M1; full family incomplete':r[1].startsWith('DR')?'Held until Customer acceptance':'Not started'])].map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n');
console.log(JSON.stringify({mainScreens:rows.length,shared:rows.filter(r=>r.id.startsWith('SH')).length,customer:rows.filter(r=>!r.id.startsWith('SH')&&!r.id.startsWith('DR')).length,driver:rows.filter(r=>r.id.startsWith('DR')).length,sheetFamilies:sheets.length}));
