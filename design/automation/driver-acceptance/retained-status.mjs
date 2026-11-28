import fs from 'node:fs';import{d,cs,run,a,e,when,bind,variable,nav}from './common.mjs';
const r5=JSON.parse(fs.readFileSync('design/automation/mobile-m5-46-51-v02/registry.json')),r6=JSON.parse(fs.readFileSync('design/automation/mobile-m5-52-57/registry.json')),m6=JSON.parse(fs.readFileSync('design/automation/mobile-m5-52-57/model-resolved.json'));
const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)].filter(Boolean);
for(const[n,v]of Object.entries({auditBinObligations:'Bins · 1 delivery · 1 return · 1 retrieval',auditDeliveryLine:'8 Market Lane\n12:00–15:00 · Assigned',auditAttention:'Ama Mensah · Original return due',auditAttentionDetail:'DMP-M01 · 09:00–12:00 · Open stop'}))variable(n,v);
const calc=[];
for(let k=0;k<8;k++){const n=(k&1?1:0)+(k&2?1:0)+(k&4?1:0),expr=[(k&1?'':'!')+'m6PickupAccepted',(k&2?'':'!')+'m6ReturnAccepted',(k&4?'':'!')+'m6DeliveryAccepted'].join(' && ');calc.push(when(expr,[a('m6DaySummary',`5 assigned · ${2+n} completed · ${3-n} remaining`),a('m6OldWorkCount',`${3-n} remaining · ${2+n} completed`)]))}
calc.push(when('m6NoWork',[a('m6DaySummary','0 assigned · 0 completed · 0 remaining'),a('m6OldWorkCount','0 remaining · 0 completed')]));
for(let k=0;k<8;k++)calc.push(when([(k&1?'':'!')+'m6DeliveryAccepted',(k&2?'':'!')+'m6OrigReturned',(k&4?'':'!')+'m6TmpRetrieved'].join(' && '),[a('auditBinObligations',`Bins · ${k&1?0:1} delivery · ${k&2?0:1} return · ${k&4?0:1} retrieval`)]));
calc.push(when('m6DeliveryAccepted',[a('auditDeliveryLine','8 Market Lane\n12:00–15:00 · Completed')],[a('auditDeliveryLine','8 Market Lane\n12:00–15:00 · Assigned')]),when('m6OrigReturned',[a('auditAttention','Ama Mensah · Temporary retrieval due'),a('auditAttentionDetail','TMP-M01 · 09:00–12:00 · Open stop')],[a('auditAttention','Ama Mensah · Original return due'),a('auditAttentionDetail','DMP-M01 · 09:00–12:00 · Open stop')]),
 e('m5Show1','m5Filter == "All assigned" || m5Filter == "Collections" || (m5Filter == "Completed" && m6PickupAccepted)'),
 e('m5Show2','m5Filter == "All assigned" || m5Filter == "Bin movements" || (m5Filter == "Completed" && m6ReturnAccepted)'),
 e('m5Show3','m5Filter == "All assigned" || m5Filter == "Bin movements" || (m5Filter == "Completed" && m6DeliveryAccepted)'),
 when('m5Selected == 1 && m6PickupAccepted',[a('m5JobStatus','Collection completed'),a('m5Progress','Collection completed'),a('m5JobAction','View completed pickup')]),
 when('m5Selected == 2 && m6ReturnAccepted',[a('m5Progress','Return task completed'),a('m5JobAction','View completed return')]),
 when('m5Selected == 3 && m6DeliveryAccepted',[a('m5Progress','Delivery completed'),a('m5JobAction','View delivered bin')])
);
// Resolve exact installed variable names, avoiding accidental new permissions/state.
const vars=d.variables.variables;for(const act of calc){const rec=x=>{if(x?.type==='setVariable'&&!String(x.variable).startsWith('VariableID:')&&typeof x.variable==='string')throw Error('Unresolved variable '+x.variable);if(x&&typeof x==='object')Object.values(x).forEach(y=>Array.isArray(y)?y.forEach(rec):rec(y))};/* alias new vars intentionally refs */}
const roots=[...r5.screens.filter(s=>[46,47,49].includes(s.num)),...r6.screens.filter(s=>s.num===57)];
for(const s of roots){const n=d.nodes[s.root],idx=n.interactions?.findIndex(i=>i.trigger.type==='afterDelay')??-1,actions=[...(idx>=0?n.interactions[idx].actions:[]),...([46,47].includes(s.num)?m6.calc:[]),...calc];run(idx>=0?'proto.interaction.set':'proto.interaction.add',{id:s.root,...idx>=0?{index:idx}:{trigger:{type:'afterDelay',ms:1}},actions});
if(s.num===46)for(const n of walk(s.root)){if(n.name==='3 remaining · 2 completed')bind(n.id,'characters','m6OldWorkCount');if(n.name==='Collections · 1 remaining')bind(n.id,'characters','m6OldCollectionCount');if(n.name==='Bins · 1 delivery · 1 return · 1 retrieval')bind(n.id,'characters','auditBinObligations');if(n.name==='RET-FEB-02 · Original return due'){bind(n.id,'characters','auditAttention');bind(n.parent,'visible','m6ShowReturnOutstanding')}if(n.name==='DMP-M01 · 09:00–12:00')bind(n.id,'characters','auditAttentionDetail');if(n.name==='Needs attention')bind(n.id,'visible','m6ShowReturnOutstanding')}
if(s.num===47)for(const n of walk(s.root)){if(n.name==='18 Baatsona Road · 09:00–12:00')bind(n.id,'characters','m6KofiListMeta');if(n.name==='22 Baatsona Road · 09:00–12:00')bind(n.id,'characters','m6AmaListMeta');if(n.name==='8 Market Lane · 12:00–15:00')bind(n.id,'characters','auditDeliveryLine')}
}
fs.writeFileSync('design/automation/driver-acceptance/retained-status.json',JSON.stringify(cs));console.log(JSON.stringify({commands:cs.length,vars:vars.filter(v=>['VariableID:754','VariableID:780','VariableID:926','VariableID:927'].includes(v.id)).map(v=>({id:v.id,name:v.name}))}));


