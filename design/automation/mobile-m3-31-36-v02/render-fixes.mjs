import fs from 'node:fs';
import {fixture} from './model.mjs';
const dir='design/automation/mobile-m3-31-36-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-before-review.json')),old=JSON.parse(fs.readFileSync(r.previousPath)),cs=[];
const set=(id,props)=>cs.push({command:'node.set',params:{ids:[id],props}});
function walk(id){return[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(walk)].filter(Boolean);}
for(const s of r.screens){const ns=walk(s.root),f=fixture(s.input??{});
 if(s.number==='32'&&!s.live){const values={'Plan':f.PlanTitle,'Current paid period':f.CurrentPackage,'Next period proposal':f.NextPackage,'Payment status value':f.RenewStatus,'RenewFeedback':f.RenewFeedback,'PaymentReference':f.PaymentReference};for(const n of ns)if(n.type==='text'&&Object.hasOwn(values,n.name))set(n.id,{characters:values[n.name]});}
 if(s.number==='36'&&!s.live){for(const n of ns.filter(n=>n.name==='Unread total'))set(n.id,{characters:f.InboxSummary});for(let i=0;i<13;i++){set(s.actions['notice'+i],{visible:f['NoticeShow'+i]});for(const n of walk(s.actions['notice'+i]).filter(n=>n.name==='Unread marker'))set(n.id,{visible:f['NoticeUnread'+i]});}}
 if(s.number==='35'){for(const n of ns.filter(n=>n.name==='Loaded records'))set(n.id,{gap:16});}
 if(s.large&&[32,36].includes(+s.number)){for(const n of walk(s.actions.next).filter(n=>n.type==='text'))set(n.id,{fontSize:20,lineHeight:28});}
}
for(const s of old.screens.filter(s=>s.number==='26'&&(s.group!=='state'||s.variant==='ready-awaiting-return'))){for(const n of walk(s.root)){if(n.name==='Collection outcome'){set(n.id,{characters:'Waste collected · Fri 12 Feb 2027'});if(s.live)cs.push({command:'variable.bind',params:{ids:[n.id],field:'characters',variable:old.vars.WashCollection}});}if(n.name==='Stage label'&&n.characters==='Washing in progress')set(n.id,{characters:'Washing'});}}
for(const n of walk(r.washInProgress.root))if(n.name==='Collection outcome')set(n.id,{characters:'Waste collected · Fri 12 Feb 2027'});
// Identity labels stay valid across the explicitly separate progress/returned scenarios.
for(const [key,label]of [['original','Original medium bin DMP-M01, view details'],['temp','Temporary medium bin TMP-M01, view details']])set(r.main[33].actions[key],{pluginData:{'a11y.role':'button','a11y.label':label}});
// Update the external ready-fixture explanation; it approves no automatic calendar rule.
for(const n of walk(r.renewalFixtures.root))if(n.name==='Explanation')set(n.id,{characters:'REVIEW ONLY. The separate ready fixture has four manually configured March Fridays and an illustrative total80. The customer must review those dates before simulated payment. Awaiting dates cannot proceed. O1 remains unresolved.'});
for(const n of walk(r.payment.root))if(n.name==='Explanation')set(n.id,{characters:'REVIEW ONLY. Four proposed dates and GH₵80 were reviewed in the separate ready fixture. Return success still needs Check payment. No real charge, recurring debit or inferred billing anchor.'});
fs.writeFileSync(dir+'render-fix-commands.json',JSON.stringify(cs));console.log({commands:cs.length});
