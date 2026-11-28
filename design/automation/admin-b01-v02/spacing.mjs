import fs from 'node:fs';
const dir='design/automation/admin-b01-v02/',d=JSON.parse(fs.readFileSync(dir+'saved.json','utf8')),commands=[];
const tidy=s=>s.replace(/Feb2027/g,'Feb 2027').replace(/ *· */g,' · ');
for(const n of Object.values(d.nodes)){
 if(n.characters&&tidy(n.characters)!==n.characters)commands.push({command:'node.set',params:{ids:[n.id],props:{characters:tidy(n.characters)}}});
 if(n.type==='instance'&&n.props){const properties=Object.fromEntries(Object.entries(n.props).filter(([k,v])=>typeof v==='string'&&tidy(v)!==v).map(([k,v])=>[k,tidy(v)]));if(Object.keys(properties).length)commands.push({command:'instance.setProperties',params:{ids:[n.id],properties}});}
 for(let index=0;index<(n.interactions||[]).length;index++){
  const actions=structuredClone(n.interactions[index].actions);let changed=false;
  function visit(as){for(const a of as||[]){if(a.type==='setVariable'&&typeof a.value==='string'&&tidy(a.value)!==a.value){a.value=tidy(a.value);changed=true;}for(const b of a.blocks||[])visit(b.actions);}}
  visit(actions);if(changed)commands.push({command:'proto.interaction.set',params:{id:n.id,index,actions}});
 }
}
fs.writeFileSync(dir+'spacing-job.json',JSON.stringify({document:2,label:'B01 consistent date and separator spacing',onError:'abort',commands}));console.log(commands.length);
