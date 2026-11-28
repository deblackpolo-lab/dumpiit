import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids-layout.json')),d=JSON.parse(fs.readFileSync(dir+'native-layout.json')),z=JSON.parse(JSON.parse(fs.readFileSync(dir+'post-layout-results.json'))[0].content[0].text),commands=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
r.failedReturn.root=z[0].ids[0];r.failedReturn.label=z[4].id;const src=r.screens.find(s=>s.root===r.failedReturn.source);
r.screens.push({...src,root:r.failedReturn.root,body:z[0].map[src.body],viewport:z[0].map[src.viewport],label:r.failedReturn.label,variant:'unsuccessful-original-return',f:{...src.f,DetailReturn:'Mon30Nov ·09:00–12:00\nReturn unsuccessful · access unavailable\nOriginal still owed'}});
for(const s of r.screens.filter(s=>s.group==='overview'&&s.number==='19')){
 const nodes=desc(s.root);for(const n of nodes.filter(n=>['Photo 01','Video · 00:12','Selected media actions','Upload progress','Check uploads','Retry upload'].includes(n.name)))set(n.id,{visible:false});for(const n of nodes.filter(n=>['Empty media state','Skip for now'].includes(n.name)))if(n.parent===s.body)set(n.id,{visible:true});s.f.Photo=false;s.f.Video=false;
}
for(const s of r.screens.filter(s=>s.group==='overview'&&s.number==='23')){for(const id of d.nodes[s.body].children){const n=d.nodes[id];if(n.name!=='Upcoming booking'&&(n.name.includes('booking')||n.name.includes('Pending')||n.name.includes('Empty')))set(n.id,{visible:false});}}
for(const l of r.lowerStudies){const source=r.screens.find(s=>s.root===l.source),body=l.map[source.body],viewport=l.map[source.viewport];set(body,{y:-Math.max(0,d.nodes[body].height-d.nodes[viewport].height)});}
for(const f of r.focused){const nodes=desc(f.root),body=nodes.find(n=>n.name==='Content'),vp=nodes.find(n=>n.name==='Scrollable content');set(body.id,{y:-Math.max(0,body.height-vp.height)});}
r.fullReviews=[];
for(const group of ['overview','compact','large']){
 const s=r.screens.find(s=>s.number==='20'&&s.group===group),height=Math.ceil((d.nodes[s.body].height+(s.large?164:152)+178)/4)*4,as='fullReview_'+group,rr={$ref:as,field:'ids/0'},mapped=id=>({$ref:as,field:'map/'+id});
 run('edit.duplicate',{ids:[s.root],dx:0,dy:0,map:true},as);run('node.reparent',{ids:[rr],parent:r.pages.studies});set(rr,{x:group==='overview'?0:group==='compact'?454:908,y:4900,width:s.w,height,name:'20 / BK-10 · full scroll audit · '+group,pluginData:{'dumpit.primary':'false','dumpit.number':'20','dumpit.variant':'Full scroll audit; not an initial phone viewport'}});set(mapped(s.viewport),{y:s.large?164:152,height:d.nodes[s.body].height});set(mapped(s.body),{y:0});const nodes=desc(s.root);for(const n of nodes.filter(n=>n.name==='Amount due summary'))set(mapped(n.id),{y:height-164});for(const n of nodes.filter(n=>n.type==='instance'&&n.parent===s.root&&n.name==='Continue to payment'))set(mapped(n.id),{y:height-92});for(const n of nodes.filter(n=>n.name==='Gesture indicator'))set(mapped(n.id),{y:height-14});
 r.fullReviews.push({as,group,source:s.root,root:rr,height});
}
// An external annotation remains visible when reviewing payment by itself.
const p21=r.screens.find(s=>s.number==='21'&&s.group==='overview'),n21=d.nodes[p21.root];r.paymentReviewNote=Object.values(d.nodes).find(n=>n.parent===p21.page&&n.name==='Prototype review annotation'&&(n.transform?.[4]??0)===(n21.transform?.[4]??0)&&(n.transform?.[5]??0)===(n21.transform?.[5]??0)-40)?.id;
fs.writeFileSync(dir+'screen-ids-export-pending.json',JSON.stringify(r,null,2));
fs.writeFileSync(dir+'prepare-exports-request.json',JSON.stringify([{name:'batch',arguments:{document:15,label:'Prepare clean primary fixtures and full-scroll review studies',commands}},{name:'save_file',arguments:{document:15,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.2.figcraft'}}],null,2));
console.log({commands:commands.length,fullReviews:r.fullReviews.map(s=>({group:s.group,height:s.height})),states:r.screens.filter(s=>s.group==='state').length});
