import fs from 'node:fs';
import {d,walk,names,byName} from './simulate.mjs';
import {fixture} from '../mobile-m3-31-36/model.mjs';
const dir='design/automation/mobile-m4-43-45-v02/',doc='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M4-43-45-v0.2.figcraft',cs=[];
const run=(command,params)=>cs.push({command,params}),a=(n,value)=>({type:'setVariable',variable:byName[n],value}),e=(n,expression)=>({type:'setVariable',variable:byName[n],expression}),nav=dest=>({type:'navigate',dest});
function expr(x){if(x.value)return x.value.type==='alias'?names[x.value.value]:JSON.stringify(x.value.value);const{op,args}=x.op,p=args.map(expr),ops={equals:'==',notEqual:'!=',and:'&&',or:'||',greater:'>',less:'<',greaterOrEqual:'>=',lessOrEqual:'<=',add:'+',subtract:'-',multiply:'*'};return op==='not'?'!('+p[0]+')':'('+p.join(' '+ops[op]+' ')+')';}
function convert(a){const z={...a};if(z.expr){delete z.expr;delete z.value;z.expression=expr(a.expr);}if(z.type==='conditional')z.blocks=z.blocks.map(b=>{const v={...b,actions:b.actions.map(convert)};delete v.condition;if(b.condition)v.expression=expr(b.condition);return v;});return z;}
const put=(id,actions)=>{run('proto.interaction.clear',{ids:[id]});run('proto.interaction.add',{id,actions});};
// Keep first-use reset short, scoped, and deterministic; do not hydrate unrelated fixture ledgers.
const freshValues={m7PlanState:6,m7HasPlan:false,m7NoPlan:true,m7PlanStatus:'No active subscription',m7PlanAction:'View plans',m7ShowManage:false,m7ShowLoad:false,m7ShowData:true,m7BinMode:4,m7HasBins:false,m7NoBins:true,m7ShowOriginal:false,m7ShowTemporary:false,m7HasMultiple:false,m7DeliveryPending:false,m7ShowBinIssue:false,m7InboxHas:false,m7InboxEmpty:true,m7InboxSummary:'0 unread',m7UnreadCount:0,m7NotifyFilter:2,auditBinExitLabel:'View plans'};
const old=d.nodes[471].interactions[0].actions.map(convert),tail=old.findIndex(x=>x.type==='setVariable'&&x.variable===byName.m3HistoryExamples);
put(471,[a('auditFreshAccount',true),...Object.entries(freshValues).map(([k,v])=>a(k,v)),...old.slice(tail)]);
// Purchase activates only the reviewed plan, never original-bin washing or temporary delivery.
const p=fixture({PlanState:0}),keys=Object.keys(p).filter(k=>/^(Plan|HasPlan$|NoPlan$|ProgressText$|PaidText$|Renew|Visit|CurrentPackage$|NextPackage$|PaymentReference$)/.test(k)&&byName['m7'+k]);
const activate=keys.map(k=>a('m7'+k,p[k]));
activate.push(e('m7Location','m6LocationText'),e('m7PlanBins','m6PlanBins + " · " + m6PlanWaste'),a('m7PlanFrequency','Four included collections'),e('m7PaidText','"Paid · " + m6PlanTotalText'));
for(let i=1;i<=4;i++)activate.push(e('m7Visit'+i,'m6PlanDate'+i));
put(19809,[{type:'conditional',blocks:[{expression:'m6PayState == 3 && m6PlanPaid',actions:[{type:'closeOverlay'},...activate,nav(21523)]},{actions:[{type:'closeOverlay'},nav(15280)]}]}]);
run('variable.bind',{ids:[21548],field:'characters',variable:byName.m7Location});
// The live service summary's new frequency text must use the retained paid-plan data.
run('variable.bind',{ids:[21581],field:'characters',variable:byName.m7PlanFrequency});
fs.writeFileSync(dir+'plan-handoff-fix.json',JSON.stringify([{name:'batch',arguments:{document:doc,label:'Keep reviewed plan activation separate from physical bin-service fixtures',commands:cs}},{name:'save_file',arguments:{document:doc}}]));
fs.writeFileSync(dir+'plan-handoff-fix-notes.json',JSON.stringify({finding:'C5',actions:cs.length,fix:'Paid plan handoff copies reviewed location, bins, waste, price and four dates; no physical bin/notification fixture hydration. Shortened first-use reset; corrected no-bin footer label on every first-use path.'},null,2));
console.log({commands:cs.length,planFields:keys.length});
