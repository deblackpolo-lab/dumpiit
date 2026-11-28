import fs from 'node:fs';import{d,dir,C,cs,set,txt,on,nav,a,e,when,variable,bind,old,transform,walk,write,byName}from './common.mjs';import{fixture}from '../mobile-m3-31-36/model.mjs';
const r=JSON.parse(fs.readFileSync(dir+'resolved-screens.json'));
variable('rHomeNoUpcomingAction','View subscription');
for(const size of['normal','compact','large']){const s=r.home['none-'+size],p=walk(s.root).find(n=>n.name==='No next pickup');const t=txt(p.id,'Completed plan allowance','4 completed · 0 remaining',s.c-40,s.large?20:16,s.large?30:24,'Regular',C.quiet);bind(t,'characters','m7ProgressText');bind(t,'visible','m7HasPlan');const b=s.actions['View bookings'];bind(b,'componentProperties/Label','rHomeNoUpcomingAction');on(b,[when('m7HasPlan',[a('m7PlanFrom',6),nav(21523)],[nav(8892)])]);const n=d.nodes[s.root];cs.push({command:'proto.action.add',params:{id:s.root,index:0,action:when('m7HasPlan',[a('rHomeNoUpcomingAction','View subscription')],[a('rHomeNoUpcomingAction','View bookings')])}});}
// No upcoming date is inferred from a completed, inactive or paused package.
const isHomeRoot=id=>Object.values(r.home).some(s=>s.root===id);
function scoped(actions){return transform(actions,x=>x.type==='navigate'&&x.dest===r.home['plan-normal'].root?when('m7PlanState == 3 || m7PlanState == 5 || m7PlanState == 7',[nav(r.home['none-normal'].root)],[x]):x)}
for(const n of Object.values(d.nodes))if(n.interactions?.some(i=>i.trigger.type==='onClick')&&JSON.stringify(n.interactions).includes('"dest":43217'))on(n.id,scoped(old(n.id)));
for(const size of['normal','compact','large']){const b=r.home['temporary-'+size].actions['View temporary bin'];on(b,[a('m7ReturnNext','View bin return'),...old(b)])}
// Restore a coherent no-next-pickup review scenario using the existing four completed visits.
const launcher=walk(r.launcher).find(n=>n.name==='none'&&n.interactions?.length);on(launcher.id,[a('auditFreshAccount',false),a('m3HasConfirmedBooking',false),a('m9Business',false),a('m2Location',1),...Object.entries(fixture({PlanState:3,BinMode:1,BinStage:3})).filter(([k])=>byName['m7'+k]).map(([k,v])=>a('m7'+k,v)),nav(r.home['none-normal'].root)]);
// Match the frozen overview to the live existing-customer scenario.
const panel=walk(45478).find(n=>n.name==='No next pickup'),b=walk(45478).find(n=>n.name==='View bookings');txt(panel.id,'Completed allowance','4 completed · 0 remaining',302,16,24,'Regular',C.quiet);cs.push({command:'instance.setProperties',params:{ids:[b.id],properties:{Label:'View subscription'}}});
write('home-edge');
