import fs from 'node:fs';
const dir='design/automation/mobile-m3-31-36-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),old=JSON.parse(fs.readFileSync(r.previousPath)),commands=JSON.parse(fs.readFileSync(dir+'flow-commands.json'));
const c=commands.find(x=>x.command==='proto.interaction.add'&&x.params.id===r.notification.actions['View record']);
const fixes=[];for(const b of [3,4,5]){const actions=c.params.actions[0].blocks[b].actions,j=actions.findIndex(a=>a.variable===old.previous.vars.DetailDueText);if(j<0)throw Error('Missing included-package total');fixes.push({command:'proto.action.set',params:{id:r.notification.actions['View record'],index:0,path:[0,b,j],action:{type:'setVariable',variable:old.previous.vars.DetailDueText,value:'Included'}}});}
fs.writeFileSync(dir+'linked-total-fix-commands.json',JSON.stringify(fixes));
