import fs from 'node:fs';
const dir='design/automation/mobile-m3-31-36-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-final.json')),flow=JSON.parse(fs.readFileSync(dir+'flow-commands.json')),cs=[];
const accepted=flow.find(c=>c.command==='proto.interaction.add'&&c.params.id===r.dateReview.accept);const i=accepted.params.actions.findIndex(a=>a.variable===r.vars.RenewStatus);
cs.push({command:'proto.action.set',params:{id:r.dateReview.accept,index:0,path:[i],action:{type:'setVariable',variable:r.vars.RenewStatus,value:'Ready to pay'}}});
for(const n of Object.values(d.nodes)){if(n.type!=='text'||n.characters!=='Ready to review')continue;let parent=d.nodes[n.parent],match=false;while(parent){if(parent.name?.includes('renewal-ready-dates-reviewed')){match=true;break;}parent=d.nodes[parent.parent];}if(match)cs.push({command:'node.set',params:{ids:[n.id],props:{characters:'Ready to pay'}}});}
fs.writeFileSync(dir+'reviewed-status-commands.json',JSON.stringify(cs));console.log({commands:cs.length});
