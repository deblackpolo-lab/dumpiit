import fs from 'node:fs';
const p='design/automation/mobile-m5-52-57/',d=JSON.parse(fs.readFileSync(p+'native-current.json')),r=JSON.parse(fs.readFileSync(p+'registry.json'));
const ids=Object.fromEntries(d.variables.variables.map(v=>[v.name,v.id]));
const set=(name,value)=>({type:'setVariable',variable:ids[name],value});
const choose=(expression,yes,no)=>({type:'conditional',blocks:[{expression,actions:yes},{actions:no}]});
const queue=choose('m6PickupAccepted',[set('m6PickupQueueStatus','Accepted · No duplicate record')],[choose('m6PickupFailed',[set('m6PickupQueueStatus','Failed · Retry available')],[choose('!m6PickupPending',[set('m6PickupQueueStatus','Waiting to sync · Not accepted')],[set('m6PickupQueueStatus','Waiting for confirmation')])])]);
const status=[
 choose('m6OrigReturned',[set('m6OriginalLabel','DMP-M01 · Medium\nWashing completed · Returned to customer')],[set('m6OriginalLabel','DMP-M01 · Medium\nWashing completed · Return outstanding')]),
 choose('m6Orig2Returned',[set('m6Original2Label','DMP-M05 · Medium\nReturned to customer')],[set('m6Original2Label','DMP-M05 · Medium\nReturn outstanding')]),
 choose('m6TmpRetrieved',[choose('m6TmpWaste',[set('m6TemporaryLabel','TMP-M01 · Medium\nRetrieved · Included rubbish collected')],[set('m6TemporaryLabel','TMP-M01 · Medium\nRetrieved · Rubbish outstanding')])],[set('m6TemporaryLabel','TMP-M01 · Medium\nAt premises · Retrieval outstanding')])
];
const commands=[];
for(const s of r.screens.filter(s=>s.num===56)){
 const i=d.nodes[s.root].interactions.findIndex(i=>i.trigger.type==='keyPress'&&i.trigger.key==='N');
 commands.push({command:'proto.interaction.set',params:{id:s.root,index:i,actions:[choose('m5Authorised',[set('m6Offline',false),set('m6MockResponse','accept'),queue,{type:'navigate',dest:54561}],[{type:'navigate',dest:46479}])]}});
 commands.push({command:'proto.interaction.add',params:{id:s.root,trigger:{type:'afterDelay',ms:16},actions:[queue]}});
}
const walk=id=>[d.nodes[id],...(d.nodes[id]?.children||[]).flatMap(walk)];
for(const s of r.screens.filter(s=>s.num===53)){
 commands.push({command:'proto.interaction.add',params:{id:s.root,trigger:{type:'afterDelay',ms:16},actions:status}});
 for(const n of walk(s.root).filter(n=>n.characters==='Transport the same original to the customer.'))commands.push({command:'variable.bind',params:{ids:[n.id],field:'visible',variable:ids.m6OriginalAction}});
}
// Keep the source calculation in step with the targeted native screen handlers.
const extra=JSON.parse(fs.readFileSync(p+'extra-calc-aliases.json'));
function correct(x){if(!x||typeof x!=='object')return;if(x.type==='conditional'&&x.blocks?.[0]?.expression==='m6Offline'&&JSON.stringify(x).includes('z5m6refvm6PickupQueueStatus'))x.blocks[0].expression='!m6PickupPending';Object.values(x).forEach(v=>Array.isArray(v)?v.forEach(correct):correct(v))}
extra.forEach(correct);fs.writeFileSync(p+'extra-calc-aliases.json',JSON.stringify(extra));
fs.writeFileSync(p+'final-corrections.json',JSON.stringify(commands));
console.log(JSON.stringify({commands:commands.length,bytes:JSON.stringify(commands).length}));
