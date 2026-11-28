import fs from 'node:fs';
const dir='design/automation/mobile-m3-31-36/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),old=JSON.parse(fs.readFileSync(r.previousPath)),d=JSON.parse(fs.readFileSync(dir+'native-refined.json')),aliases=JSON.parse(fs.readFileSync(dir+'preview-aliases.json')),cs=[];
const run=(command,params,as)=>cs.push({command,params,...as?{as}:{}}),nav=dest=>({type:'navigate',dest});
// R1: restore the approved prior support destination and exact November context.
run('instance.setProperties',{ids:[15057],properties:{Label:'Contact support'}});run('proto.interaction.clear',{ids:[15057]});run('proto.interaction.add',{id:15057,actions:[{type:'setVariable',variable:old.vars.HeldReturn,value:26},nav(old.held.root)]});
// R2: chronology is external review metadata, not a new commercial scheduling rule.
for(const s of r.screens.filter(s=>s.number==='31'&&['newly-active','zero-used'].includes(s.variant)))run('node.set',{ids:[s.annotation],props:{characters:'Synthetic snapshot · 29 Jan 2027. Four configured February dates; O1–O8 remain open.'}});
// R3: the unconfigured second original has no identification image rather than a wrong/empty QR region.
run('variable.create',{collection:'M3 · Active plans, renewal and bin obligations',name:'m7ShowIdentification',type:'boolean',value:true},'m7ShowIdentification');r.vars.ShowIdentification={$ref:'m7ShowIdentification'};r.defaults.ShowIdentification=true;
run('variable.bind',{ids:[21724],field:'visible',variable:{$ref:'m7ShowIdentification'}});
for(const [id,visible]of [[r.main[33].actions.original,true],[r.main[33].actions.temp,true],[r.main[33].actions.original2,false],[r.main[35].actions.next,true],[r.notification.actions['View record'],true]])run('proto.action.add',{id,index:0,action:{type:'setVariable',variable:{$ref:'m7ShowIdentification'},value:visible}});
// R4: full-content evidence receives the actual added My bins control and its space.
const s=r.main[31],m=aliases.m7Full0.map,root=aliases.m7Full0.ids[0],view=d.nodes[m[s.viewport]],body=d.nodes[m[s.body]],oldHeight=d.nodes[root].height,extra=72;
run('instance.create',{component:r.lib.buttons.Text,parent:m[s.body],x:0,y:0},'m7FullPlanBinsLink');run('node.set',{ids:[{$ref:'m7FullPlanBinsLink'}],props:{name:'View assigned bins',width:342,height:48}});run('instance.setProperties',{ids:[{$ref:'m7FullPlanBinsLink'}],properties:{Label:'View my bins'}});
run('node.set',{ids:[root],props:{height:oldHeight+extra}});run('node.set',{ids:[m[s.viewport]],props:{height:view.height+extra}});run('node.set',{ids:[m[s.actions.next]],props:{y:oldHeight+extra-92}});const indicator=d.nodes[root].children.map(id=>d.nodes[id]).find(n=>n.name==='Gesture indicator');run('node.set',{ids:[indicator.id],props:{y:oldHeight+extra-14}});
// R6: the live empty/unread state uses the same no-action composition as its static variant.
run('variable.bind',{ids:[r.main[36].actions.next],field:'visible',variable:r.vars.InboxHas});
fs.writeFileSync(dir+'reviewer-fix-commands.json',JSON.stringify(cs));fs.writeFileSync(dir+'reviewer-register-alias.json',JSON.stringify(r));console.log({commands:cs.length});
