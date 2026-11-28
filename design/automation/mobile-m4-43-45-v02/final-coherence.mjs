import fs from 'node:fs';import {d,walk,byName,names} from './simulate.mjs';
const dir='design/automation/mobile-m4-43-45-v02/',cs=[],run=(command,params,as)=>cs.push({command,params,...as?{as}:{}}),nav=dest=>({type:'navigate',dest}),a=(n,value)=>({type:'setVariable',variable:byName[n],value});
// Preserve chronological notification order after correcting the issue's date.
for(const n of Object.values(d.nodes))if(n.name==='Support issue updated'&&d.nodes[n.parent]?.name==='Notification rows')run('node.reparent',{ids:[n.id],parent:n.parent,index:0});
// Fresh accounts can purchase a plan later; deletion must then reflect that existing service.
const coll='M4 · Deletion request · synthetic only';
for(const [key,name]of [['live','auditDeletionPlanSummary'],['submitted','auditDeletionSubmittedPlanSummary']])run('variable.create',{collection:coll,name,type:'string',value:'Monthly · 2 of 4 collections remaining'},key);
const oldDefault=d.nodes[29947].interactions[0].actions[0].blocks[1].actions;
run('proto.interaction.clear',{ids:[29947]});
run('proto.interaction.add',{id:29947,actions:[{type:'conditional',blocks:[{expression:'auditFreshAccount && m7HasPlan',actions:[a('m11Scenario','subscription'),{type:'setVariable',variable:{$ref:'live'},expression:'"Monthly · " + m7ProgressText'},nav(37951)]},{expression:'auditFreshAccount',actions:[a('m11Scenario','none'),nav(37919)]},{actions:oldDefault}]}]});
run('variable.bind',{ids:[37980],field:'characters',variable:{$ref:'live'}});
run('variable.bind',{ids:[39282],field:'characters',variable:{$ref:'submitted'}});
// Freeze the entitlement summary together with the deletion request, not a later mutable account view.
for(const id of[38877])run('proto.action.add',{id,index:0,path:[0],action:{type:'setVariable',variable:{$ref:'submitted'},expression:'auditDeletionPlanSummary'}});
// Existing overview snapshot31 must follow the same address/frequency bindings as its source.
const maps=JSON.parse(fs.readFileSync(dir+'audit-board-aliases.json'));
const map=maps.auditCopy31?.map;
if(map)for(const [source,variable]of[[21548,byName.m7Location],[21581,byName.m7PlanFrequency]])run('variable.bind',{ids:[map[source]],field:'characters',variable});
fs.writeFileSync(dir+'final-coherence-commands.json',JSON.stringify(cs));console.log({commands:cs.length});
