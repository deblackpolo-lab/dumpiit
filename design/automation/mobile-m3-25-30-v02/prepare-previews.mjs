import fs from 'node:fs';
const b='design/automation/mobile-m3-25-30-v02/',r=JSON.parse(fs.readFileSync(b+'screen-ids.json')),d=JSON.parse(fs.readFileSync(b+'native-refined.json')),commands=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
for(const s of r.lowerStudies){const src=r.screens.find(q=>q.root===s.source),body=s.map[src.body],vp=s.map[src.viewport];set(body,{y:-Math.max(0,d.nodes[body].height-d.nodes[vp].height)});}
for(const s of r.focused){const src=r.screens.find(q=>q.root===s.source),nodes=desc(s.root),vp=nodes.find(n=>n.name==='Scrollable content'),body=nodes.find(n=>n.name==='Content'),top=vp.transform?.[5]??152,next=d.nodes[src.actions.next],tail=src.summary?(src.h-(d.nodes[src.summary].transform?.[5]??0)+14):(src.h-(next.transform?.[5]??0)+16),height=Math.ceil((top+body.height+tail)/4)*4;set(s.root,{height});set(vp.id,{height:body.height});set(body.id,{y:0});for(const n of nodes.filter(n=>n.name==='Gesture indicator'))set(n.id,{y:height-14});if(src.summary)set(s.map[src.summary],{y:height-(src.h-(d.nodes[src.summary].transform?.[5]??0))});for(const key of ['next','secondary'])if(src.actions[key])set(s.map[src.actions[key]],{y:height-(src.h-(d.nodes[src.actions[key]].transform?.[5]??0))});s.height=height;}
for(const s of r.binStudies){const src=r.screens.find(q=>q.root===s.source),body=s.map[src.body],vp=s.map[src.viewport],bin=desc(s.root).find(n=>n.name==='Plan bin configuration'),by=bin.transform?.[5]??0,offset=s.group==='overview'?by:by+bin.height-d.nodes[vp].height+24;set(body,{y:-Math.max(0,offset)});s.body=body;s.viewport=vp;s.bin=bin.id;}
const source=r.screens.find(s=>s.number==='27'&&s.group==='overview'),as='m6v02AdditionalPayment',root={$ref:as,field:'ids/0'};
run('edit.duplicate',{ids:[source.root],dx:0,dy:0,map:true},as);run('node.reparent',{ids:[root],parent:r.pages.states});set(root,{name:'27 / BK-14 · additional payment required',x:5100,y:4400,pluginData:{'dumpit.primary':'false','dumpit.variant':'Additional-payment sheet review study'}});
run('node.create',{type:'rectangle',name:'Payment overlay scrim',parent:root,x:0,y:0,width:390,height:844,props:{fill:'#00000099'},select:false},'m6v02PaymentScrim');
run('edit.duplicate',{ids:[r.paySheet.root],dx:0,dy:0,map:true},'m6v02PaymentStudySheet');const sheet={$ref:'m6v02PaymentStudySheet',field:'ids/0'},mapped=id=>({$ref:'m6v02PaymentStudySheet',field:'map/'+id});run('node.reparent',{ids:[sheet],parent:root});set(sheet,{x:0,y:(844-d.nodes[r.paySheet.root].height)/2});
for(const n of desc(r.paySheet.root)){
 for(const key of Object.keys(n.bound??{}))run('variable.bind',{ids:[mapped(n.id)],field:key,variable:null});
 if(n.interactions?.length)run('proto.interaction.clear',{ids:[mapped(n.id)]});
 if(n.name==='Payment amount')set(mapped(n.id),{characters:'GH₵20'});
 if(n.name==='Payment context')set(mapped(n.id),{characters:'Booking change · DEMO-0042'});
 if(['Payment state','Payment feedback'].includes(n.name))set(mapped(n.id),{visible:false});
}
r.additionalPaymentStudy={as,root,number:'27',purpose:'Static additional-payment review; actual gating tested separately in playback'};
fs.writeFileSync(b+'pending-preview-registry.json',JSON.stringify(r,null,2));fs.writeFileSync(b+'prepare-previews-request.json',JSON.stringify({document:r.documentPath,label:'Prepare revised scroll and additional-payment evidence',commands}));
console.log(JSON.stringify({commands:commands.length,binStudies:r.binStudies.map(s=>({root:s.root,group:s.group})),focused:r.focused.map(s=>({name:s.name,height:s.height}))}));
