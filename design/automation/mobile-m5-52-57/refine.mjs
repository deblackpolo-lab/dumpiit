import fs from 'node:fs';import{cs,run,set,txt,col,frame,btn,on,nav,a,e,when,bind,variable,V,existing,ref,C}from './common.mjs';import{d,walk,vars}from './simulate.mjs';
const p='design/automation/mobile-m5-52-57/',m=JSON.parse(fs.readFileSync(p+'model-resolved.json')),r=JSON.parse(fs.readFileSync(p+'registry.json'));
Object.assign(existing,Object.fromEntries(vars.map(v=>[v.name,v.id])));
for(const[k,v]of Object.entries({m6ShowLocalPickup:true,m6ShowPickupQueue:false,m6ShowReturnQueue:false,m6ShowReportQueue:false,m6ReportCollection:true,m6ReportReturn:false,m6PickupQueueStatus:'Saved on device',m6ReturnQueueStatus:'Saved on device',m6ReportQueueStatus:'Saved on device'}))variable(k,v);
const extra=[e('m6ShowLocalPickup','m6LocalDraft && !m6QueuedCompletion && !m6PickupPending && !m6PickupAccepted && !m6PickupFailed'),e('m6ShowPickupQueue','m6QueuedCompletion || m6PickupPending || m6PickupFailed || m6PickupAccepted'),e('m6ShowReturnQueue','m6ReturnDraft || m6ReturnPending || m6ReturnFailed || m6ReturnAccepted'),e('m6ShowReportQueue','m6ReportLocal || m6ReportFailed || m6ReportAccepted'),e('m6ReportCollection','m6ReportContext == 1'),e('m6ReportReturn','m6ReportContext == 2'),
 when('m6PickupAccepted',[a('m6PickupQueueStatus','Accepted · No duplicate record')],[when('m6PickupFailed',[a('m6PickupQueueStatus','Failed · Retry available')],[when('m6Offline',[a('m6PickupQueueStatus','Waiting to sync · Not accepted')],[a('m6PickupQueueStatus','Waiting for confirmation')])])]),
 when('m6ReturnAccepted',[a('m6ReturnQueueStatus','Accepted · Required handovers recorded')],[when('m6ReturnFailed',[a('m6ReturnQueueStatus','Failed · Recorded handovers retained')],[when('m6ReturnPending',[a('m6ReturnQueueStatus','Waiting for confirmation')],[a('m6ReturnQueueStatus','Saved on device · Not accepted')])])]),
 when('m6ReportAccepted',[a('m6ReportQueueStatus','Accepted · Related work stays open')],[when('m6ReportFailed',[a('m6ReportQueueStatus','Failed · Report retained')],[a('m6ReportQueueStatus','Saved on device · Not submitted')])])];
const guard=xs=>[when('m5Authorised',xs,[nav(46479)])];
const short={'Record included rubbish collected':'Record rubbish collected','Ama · Original return / temporary retrieval':'Ama · Return & retrieval','Kofi · Pickup / washing handover':'Kofi · Pickup handover','Mensah Stores · Bin delivery':'Mensah Stores · Delivery'};
for(const s of r.screens){for(const n of walk(s.root)){if(short[n.name]&&n.type==='instance')run('instance.setProperties',{ids:[n.id],properties:{Label:short[n.name]}});if(n.type==='text'&&n.characters?.includes('Mon15 Feb'))set(n.id,{characters:n.characters.replace('Mon15 Feb2027','Mon 15 Feb 2027').replace('Mon15 Feb','Mon 15 Feb')});}
 const native=d.nodes[s.root],int=native.interactions?.find(x=>x.trigger.type==='afterDelay');if(int){run('proto.interaction.clear',{ids:[s.root]});on(s.root,[...m.calc,...extra,...int.actions],int.trigger);}}
// Match defaults to the default no-temporary fixture on the editable canvas too.
run('variable.set',{variable:existing.m6TempAction,value:false});
// A context-ineligible ID is neither offered nor accepted by the affected-bin sheet.
for(const s of r.sheets.filter(x=>x.title==='Affected bin'))for(const n of walk(s.root)){if(['DMP-M02','DMP-M03'].includes(n.name)&&n.type==='instance')bind(n.id,'visible','m6ReportCollection');if(['DMP-M01','TMP-M01'].includes(n.name)&&n.type==='instance')bind(n.id,'visible','m6ReportReturn');}
for(const s of r.screens.filter(x=>x.num===56&&x.state!=='empty')){
 run('edit.delete',{ids:[...(d.nodes[s.body].children||[]),...(d.nodes[s.footer].children||[])]});
 const text=(p,label,quiet=false)=>txt(p,label,label,s.c,s.large?20:16,s.large?30:24,'Regular',quiet?C.quiet:C.text);
 const row=(label,status,visibility,actions)=>{const g=col(s.body,label,s.c,8);if(visibility)bind(g,'visible',visibility);text(g,label);if(status?.startsWith('m6')){const t=text(g,'Saved on device · Not accepted',true);bind(t,'characters',status)}else text(g,status,true);if(actions){const b=btn(g,'Review',s.c,s.large,'Text');on(b,guard(actions))}frame(g,'Divider',s.c,1,{fill:C.line});};
 row('COL-M5-01 · Pickup draft','Saved on device · Not submitted','m6ShowLocalPickup',[nav(m.main[52].root)]);
 row('ACT-COL-M5-01 · Pickup','m6PickupQueueStatus','m6ShowPickupQueue',[when('m6PickupAccepted',[nav(m.states['52-accepted'].root)],[nav(m.main[52].root)])]);
 row('ACT-RET-FEB-02 · Return','m6ReturnQueueStatus','m6ShowReturnQueue',[when('m6ReturnAccepted',[nav(m.states['54-accepted'].root)],[nav(m.main[54].root)])]);
 row('EXC-M6-01 · Problem report','m6ReportQueueStatus','m6ShowReportQueue',[nav(m.main[55].root)]);
 if(['conflict','stale-assignment'].includes(s.state)){text(s.body,s.state==='conflict'?'Conflict · Review required':'Assignment changed · Review required');text(s.body,'RET-FEB-02 · TMP-M01',true);}
 row('COL-M5-02 · Earlier collection','Accepted · 08:10');row('RET-M5-02 · Earlier return','Accepted · 08:35');
 const retry=btn(s.footer,['conflict','stale-assignment'].includes(s.state)?'Review conflict':'Retry pending actions',s.c,s.large);on(retry,guard([when('m6Conflict || m6Stale',[a('m6ReportContext',2),nav(m.main[55].root)],[when('m6Offline',[nav(m.states['56-saved-on-device'].root)],[a('m6MockResponse','accept'),when('m6ReportLocal',[a('m6ReportAccepted',true),a('m6ReportLocal',false),a('m6ReportCount',1),nav(m.states['55-submitted'].root)],[when('m6ReturnDraft || m6ReturnPending || m6ReturnFailed',[when('m6ReturnReady',[a('m6ReturnPending',true),a('m6ReturnFailed',false),nav(m.states['54-pending-sync'].root)],[nav(m.main[54].root)])],[when('m6PickupAccepted',[nav(m.states['56-accepted'].root)],[when('m6PickupReady',[a('m6PickupPending',true),a('m6PickupFailed',false),nav(m.states['52-pending'].root)],[nav(m.main[52].root)])])])])])])]));s.actions={'Retry pending actions':retry};
}
// Explicit authoring-only environmental control, not a product permission or policy.
const b=btn(m.review.body,'Restore mock network',m.review.c,false,'Secondary');on(b,[a('m6Offline',false),a('m6MockResponse','accept'),nav(m.main[56].root)]);
// Bridge counters in this consolidated copy; approved 46–51 file stays byte-identical.
const old=JSON.parse(fs.readFileSync('design/automation/mobile-m5-46-51-v02/model-resolved.json'));
for(const s of Object.values(old.main).concat(Object.values(old.states),Object.values(old.sizes))){for(const n of walk(s.root)){if(existing.m5WorkCount&&n.bound?.characters===existing.m5WorkCount)bind(n.id,'characters','m6OldWorkCount');if(existing.m5CollectionCount&&n.bound?.characters===existing.m5CollectionCount)bind(n.id,'characters','m6OldCollectionCount');if(n.name==='Kofi job summary')bind(n.id,'characters','m6KofiListMeta');if(n.name==='Ama job summary')bind(n.id,'characters','m6AmaListMeta');}}
const aliases=new Set(cs.filter(x=>x.as).map(x=>x.as)),rename=x=>typeof x==='string'&&aliases.has(x)?'z5m6ref'+x.slice(2):Array.isArray(x)?x.map(rename):!x||typeof x!=='object'?x:Object.fromEntries(Object.entries(x).map(([k,v])=>[k,rename(v)]));
fs.writeFileSync(p+'refine.json',JSON.stringify(rename(cs)));fs.writeFileSync(p+'extra-calc-aliases.json',JSON.stringify(rename(extra)));console.log(JSON.stringify({commands:cs.length}));


