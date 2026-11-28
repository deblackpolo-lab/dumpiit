import fs from 'node:fs';
const b='design/automation/mobile-m2-19-24-v03/',r=JSON.parse(fs.readFileSync(b+'screen-ids.json')),d=JSON.parse(fs.readFileSync(b+'native-layout.json')),file=r.documentPath,commands=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
for(const s of r.lowerStudies){const src=r.screens.find(q=>q.root===s.source);if(src.number==='21')continue;const body=s.map[src.body],viewport=s.map[src.viewport];set(body,{y:-Math.max(0,d.nodes[body].height-d.nodes[viewport].height)});}
for(const s of r.focused){const nodes=desc(s.root),body=nodes.find(n=>n.name==='Content'),vp=nodes.find(n=>n.name==='Scrollable content');set(body.id,{y:-Math.max(0,body.height-vp.height)});}
for(const s of r.fullReviews){const nodes=desc(s.root),body=nodes.find(n=>n.name==='Content'),vp=nodes.find(n=>n.name==='Scrollable content'),top=vp.transform?.[5]??152,height=Math.ceil((top+body.height+178)/4)*4;set(s.root,{height});set(vp.id,{height:body.height});set(body.id,{y:0});for(const n of nodes.filter(n=>n.name==='Amount due summary'))set(n.id,{y:height-164});for(const n of nodes.filter(n=>n.type==='instance'&&n.parent===s.root&&n.name==='Continue to payment'))set(n.id,{y:height-92});for(const n of nodes.filter(n=>n.name==='Gesture indicator'))set(n.id,{y:height-14});s.height=height;}
for(const s of r.fullDetails){const nodes=desc(s.root),body=nodes.find(n=>n.name==='Content'),vp=nodes.find(n=>n.name==='Scrollable content'),height=Math.ceil(((vp.transform?.[5]??152)+body.height+40)/4)*4;set(s.root,{height});set(vp.id,{height:body.height});set(body.id,{y:0});for(const n of nodes.filter(n=>n.name==='Gesture indicator'))set(n.id,{y:height-14});}
r.v03.receiptFocus=[];
for(const group of ['main','compact','large']){
 const src=group==='main'?r.main['24']:r.screens.find(s=>s.number==='24'&&s.group===group),as='receiptFocus'+group,root={$ref:as,field:'ids/0'},mapped=id=>({$ref:as,field:'map/'+id});
 run('edit.duplicate',{ids:[src.root],dx:0,dy:0,map:true},as);run('node.reparent',{ids:[root],parent:r.pages.studies});set(root,{name:'24 / HI-02 · accessible receipt · '+group,x:group==='main'?0:group==='compact'?454:908,y:7300,pluginData:{'dumpit.primary':'false','dumpit.variant':'Focused receipt scroll position; ordinary confirmed booking'}});
 set(mapped(src.body),{y:-Math.max(0,d.nodes[src.body].height-d.nodes[src.viewport].height)});
 r.v03.receiptFocus.push({as,root,source:src.root,group,exportPath:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-19-24-v0.3/focused/24-accessible-receipt-'+group+'.png'});
}
fs.writeFileSync(b+'prepare-render-request.json',JSON.stringify({document:file,label:'Prepare full-scroll and receipt inspection views',commands}));fs.writeFileSync(b+'screen-ids-render-pending.json',JSON.stringify(r,null,2));console.log({commands:commands.length});
