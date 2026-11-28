import fs from 'node:fs';
const b='design/automation/mobile-m3-25-30/',r=JSON.parse(fs.readFileSync(b+'screen-ids.json')),d=JSON.parse(fs.readFileSync(b+'native-flow.json')),commands=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
r.lowerStudies=[];
for(const group of ['compact','large'])for(const s of r.screens.filter(q=>q.group===group)){
 const as='m6Lower'+s.number+group,root={$ref:as,field:'ids/0'},mapped=id=>({$ref:as,field:'map/'+id});run('edit.duplicate',{ids:[s.root],dx:0,dy:0,map:true},as);set(root,{name:s.number+' / '+s.id+' · '+group+' lower scroll',x:(Number(s.number)-25)%3*454,y:Math.floor((Number(s.number)-25)/3)*980+(group==='compact'?4600:6800),pluginData:{'dumpit.primary':'false','dumpit.variant':'Static lower-scroll study'}});set(mapped(s.body),{y:-Math.max(0,d.nodes[s.body].height-d.nodes[s.viewport].height)});r.lowerStudies.push({as,root,source:s.root,group,number:s.number,id:s.id});
}
r.focused=[];
const focuses=[['30-four-date-review',r.screens.find(s=>s.number==='30'&&s.group==='overview')],['27-amendment-price-comparison',r.screens.find(s=>s.number==='27'&&s.group==='overview')],['26-washing-in-progress-full',r.screens.find(s=>s.number==='26'&&s.group==='overview')],['26-original-awaiting-return-full',r.screens.find(s=>s.number==='26'&&s.variant==='ready-awaiting-return')],['25-partial-refund-full',r.screens.find(s=>s.number==='25'&&s.variant==='partly-refunded')],['30-four-date-review-large',r.screens.find(s=>s.number==='30'&&s.group==='large')]];
for(const [index,[name,s]]of focuses.entries()){
 const as='m6Focus'+index,root={$ref:as,field:'ids/0'},mapped=id=>({$ref:as,field:'map/'+id}),top=d.nodes[s.viewport].transform?.[5]??152,tail=s.number==='27'?188:s.number==='30'?178:128,height=Math.ceil((top+d.nodes[s.body].height+tail)/4)*4;
 run('edit.duplicate',{ids:[s.root],dx:0,dy:0,map:true},as);run('node.reparent',{ids:[root],parent:r.pages.studies});set(root,{name:s.number+' / '+s.id+' · '+name,x:index%3*454,y:9100+Math.floor(index/3)*1600,height,pluginData:{'dumpit.primary':'false','dumpit.variant':'Full-scroll review audit; taller than a phone viewport'}});set(mapped(s.viewport),{height:d.nodes[s.body].height});set(mapped(s.body),{y:0});
 for(const n of desc(s.root).filter(n=>n.name==='Gesture indicator'))set(mapped(n.id),{y:height-14});
 if(s.summary){const old=d.nodes[s.summary];set(mapped(s.summary),{y:height-(s.h-(old.transform?.[5]??0))});}
 for(const key of ['next','secondary'])if(s.actions[key]){const n=d.nodes[s.actions[key]];set(mapped(n.id),{y:height-(s.h-(n.transform?.[5]??0))});}
 r.focused.push({as,root,source:s.root,name,number:s.number,id:s.id,height});
}
fs.writeFileSync(b+'render-ids-pending.json',JSON.stringify(r,null,2));fs.writeFileSync(b+'prepare-render-request.json',JSON.stringify({document:r.documentPath,label:'Prepare full-scroll and lower-viewport evidence for25–30',commands}));console.log({commands:commands.length,lower:r.lowerStudies.length,full:r.focused.length});
