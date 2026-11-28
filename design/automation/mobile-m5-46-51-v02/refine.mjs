import fs from 'node:fs';import{cs,C,run,set,frame,col,row,variable,a,e,on,ref,bind}from './common.mjs';
const p='design/automation/mobile-m5-46-51-v02/',d=JSON.parse(fs.readFileSync(p+'native-current.json')),r=JSON.parse(fs.readFileSync('design/automation/mobile-m5-46-51/registry.json')),v=JSON.parse(fs.readFileSync(p+'revision-resolved.json'));
const kids=id=>(d.nodes[id]?.children||[]).map(x=>d.nodes[x]),walk=id=>[d.nodes[id],...kids(id).flatMap(x=>walk(x.id))];
for(const [key,value]of [['m5UniqueNotes',false],['m5NonCollection',false],['m5NonCollectionSecond',false],['m5NonCollectionWash',false]])variable(key,value);
const calc=[e('m5UniqueNotes','!m5Collection'),e('m5NonCollection','!m5Collection'),e('m5NonCollectionSecond','!m5Collection && m5HasSecond'),e('m5NonCollectionWash','!m5Collection && m5NeedsWash')];
for(const s of r.screens){if(!Number.isInteger(s.num))continue;
 if(s.num===47){for(const n of walk(s.body)){if(n.type==='text'&&/Road ·|Lane ·/.test(n.characters||'')){const parts=n.characters.split(' · '),address=parts.shift();let rest=parts.join(' · ').replace(/(Completed \d\d:\d\d) · Completed/,'$1');set(n.id,{characters:address+'\n'+rest});}if(n.name==='Map'&&n.interactions?.length)run('proto.action.add',{id:n.id,index:0,action:a('m5JobFrom',47)});}}
 if(s.num===49&&s.state!=='assignment-removed'){const body=kids(s.body),loc=body.find(n=>n.name==='Location');if(loc){const items=kids(loc.id),route=items.find(n=>n.name==='Assigned route'),nav=items.find(n=>n.name==='Navigate');if(route&&nav){const bar=row(loc.id,'Route and navigation',s.c-32,8);run('node.reparent',{ids:[route.id,nav.id],parent:ref(bar)});run('node.reparent',{ids:[ref(bar)],parent:loc.id,index:4});set(route.id,{width:(s.c-40)/2});set(nav.id,{width:(s.c-40)/2});run('instance.setProperties',{ids:[route.id],properties:{Label:'Route'}});}}
 for(const n of walk(s.body)){if(n.name==='Job notes'||n.bound?.characters==='VariableID:778')bind(n.id,'visible','m5UniqueNotes');if(n.name==='Non-collection bin 1')bind(n.id,'visible','m5NonCollection');if(n.name==='Non-collection bin 2')bind(n.id,'visible','m5NonCollectionSecond');if(n.name.startsWith('Washing purchased'))bind(n.id,'visible','m5NonCollectionWash');}
 }
 if(s.num===51){const foot=walk(s.body).find(n=>n.characters==='Completion and any washing handover remain pending.');if(foot)set(foot.id,{characters:'Job completion remains pending.'});}
 const timed=d.nodes[s.root].interactions?.findIndex(x=>x.trigger.type==='afterDelay');if(timed>=0)for(const act of calc)run('proto.action.add',{id:s.root,index:timed,action:act});
}
// Header, assigned ID and Cancel remain fixed while the seven exception choices scroll.
const reasons=v.reasons,root=d.nodes[reasons.root],children=kids(reasons.root),cancel=children.find(x=>x.name==='Cancel');const choices=children.filter(n=>n.id!==children[0].id&&n.bound?.characters!=='VariableID:797'&&n.id!==cancel?.id);const assigned=children.find(n=>n.bound?.characters==='VariableID:797');
const target=children.find(n=>n.name==='DMP-M02');
const view=frame(reasons.root,'Exception choices scroll region',342,360,{clip:true,overflow:'vertical'}),content=col(view,'Exception choices',342,12,[0,0,24,0]);
const movable=children.filter(n=>n.id!==children[0].id&&n.id!==target?.id&&n.id!==cancel?.id);run('node.reparent',{ids:movable.map(n=>n.id),parent:ref(content)});run('node.reparent',{ids:[ref(view)],parent:reasons.root,index:2});set(reasons.root,{clip:true});
// Ready is an operational state, not an additional scanning action.
for(const s of r.screens.filter(x=>x.num===50))for(const n of walk(s.body))if(n.name==='Scan instruction')set(n.id,{characters:'Scanner ready\nAlign the bin QR code'});
set(50305,{name:'Historical M5 v0.1 · Numbered overview and focused exports'});
const aliases=new Set(cs.filter(x=>x.as).map(x=>x.as)),rename=x=>{if(typeof x==='string'&&aliases.has(x))return'z5fix2'+x.slice(2);if(Array.isArray(x))return x.map(rename);if(!x||typeof x!=='object')return x;return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,rename(v)]));};
fs.writeFileSync(p+'refine.json',JSON.stringify(rename(cs)));console.log(JSON.stringify({commands:cs.length,movedChoices:movable.length,target:target?.id}));
