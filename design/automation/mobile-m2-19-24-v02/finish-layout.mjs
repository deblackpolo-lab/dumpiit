import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-corrected.json')),commands=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
for(const l of r.lowerStudies){const source=r.screens.find(s=>s.root===l.source),body=l.map[source.body],vp=l.map[source.viewport];set(body,{y:-Math.max(0,d.nodes[body].height-d.nodes[vp].height)});}
for(const f of r.focused){const nodes=desc(f.root),body=nodes.find(n=>n.name==='Content'),vp=nodes.find(n=>n.name==='Scrollable content');set(body.id,{y:-Math.max(0,body.height-vp.height)});}
r.fullDetails=[];
for(const [i,variant]of ['collection-complete-washing-pending','unsuccessful-original-return'].entries()){
 const s=r.screens.find(s=>s.number==='24'&&s.variant===variant),as='fullDetails_'+i,root={$ref:as,field:'ids/0'},mapped=id=>({$ref:as,field:'map/'+id}),height=Math.ceil((d.nodes[s.body].height+152+40)/4)*4;
 run('edit.duplicate',{ids:[s.root],dx:0,dy:0,map:true},as);run('node.reparent',{ids:[root],parent:r.pages.studies});set(root,{x:i*454,y:6500,height,name:'24 / HI-02 · full scroll audit · '+variant,pluginData:{'dumpit.primary':'false','dumpit.number':'24','dumpit.variant':'Full scroll service-state audit; not an initial phone viewport'}});set(mapped(s.viewport),{y:152,height:d.nodes[s.body].height});set(mapped(s.body),{y:0});for(const n of desc(s.root).filter(n=>n.name==='Gesture indicator'))set(mapped(n.id),{y:height-14});r.fullDetails.push({as,source:s.root,root,variant,height});
}
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.2.figcraft';
fs.writeFileSync(dir+'screen-ids-final-pending.json',JSON.stringify(r,null,2));fs.writeFileSync(dir+'finish-layout-request.json',JSON.stringify([{name:'batch',arguments:{document:file,label:'Measure final lower scroll offsets and full service-state audits',commands}},{name:'save_file',arguments:{document:file,path:file}},{name:'open_file',arguments:{path:file,reload:true}},{name:'inspect_document',arguments:{depth:1,maxBytes:10000}}],null,2));console.log({commands:commands.length,fullDetails:r.fullDetails.map(s=>({variant:s.variant,height:s.height}))});
