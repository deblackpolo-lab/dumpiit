import fs from 'node:fs';
import {d,walk,names,byName} from './simulate.mjs';
import {fixture} from '../mobile-m3-31-36/model.mjs';
const dir='design/automation/mobile-m4-43-45-v02/',doc='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M4-43-45-v0.2.figcraft';
const r=JSON.parse(fs.readFileSync('design/automation/mobile-m4-37-42-v02/screen-ids.json')),m11=JSON.parse(fs.readFileSync('design/automation/mobile-m4-43-45/screen-ids.json')),cs=[],log=[],edited=new Map();
const run=(command,params,as)=>cs.push({command,params,...as?{as}:{}}),nav=dest=>({type:'navigate',dest}),a=(name,value)=>({type:'setVariable',variable:byName[name],value}),e=(name,expression)=>({type:'setVariable',variable:byName[name],expression}),when=(expression,yes,no=[])=>({type:'conditional',blocks:[{expression,actions:yes},...(no.length?[{actions:no}]:[])]});
function expr(x){if(x.value)return x.value.type==='alias'?names[x.value.value]:JSON.stringify(x.value.value);const {op,args}=x.op,p=args.map(expr),ops={equals:'==',notEqual:'!=',and:'&&',or:'||',greater:'>',less:'<',greaterOrEqual:'>=',lessOrEqual:'<=',add:'+',subtract:'-',multiply:'*',divide:'/'};return op==='not'?'!('+p[0]+')':'('+p.join(' '+ops[op]+' ')+')';}
function convert(a){const z={...a};if(z.expr){delete z.expr;delete z.value;z.expression=expr(a.expr);}if(z.type==='conditional')z.blocks=z.blocks.map(b=>{const v={...b,actions:b.actions.map(convert)};delete v.condition;if(b.condition)v.expression=expr(b.condition);return v;});return z;}
const old=id=>edited.get(id)||d.nodes[id]?.interactions?.find(i=>i.trigger.type==='onClick')?.actions.map(convert)||[],put=(id,actions)=>edited.set(id,actions);
function transform(actions,f){return actions.map(x=>{let z={...x};if(z.type==='conditional')z.blocks=z.blocks.map(b=>({...b,actions:transform(b.actions,f)}));return f(z);});}
// C1: preserve the saved Shop address through all booking macros, including recovery copies.
for(const n of Object.values(d.nodes))if(n.interactions?.some(i=>JSON.stringify(i.actions).includes('Shop · Spintex / Baatsona\\nMensah Stores · 22 Baatsona Road'))){
 const aa=old(n.id);if(aa.length){put(n.id,transform(aa,x=>({...x,...typeof x.value==='string'&&x.value.includes('Shop · Spintex / Baatsona\nMensah Stores · 22 Baatsona Road')?{value:x.value.replace('Shop · Spintex / Baatsona\nMensah Stores · 22 Baatsona Road','Shop · Spintex / Baatsona\nMensah Stores · 8 Market Lane')}:{}})));}
}
log.push({id:'C1',screens:'12–24',fix:'Shop remains 8 Market Lane across booking macros. Home remains 22 Baatsona Road.'});
// C2: replace obsolete later-Customer boundaries with existing functional destinations.
for(const root of [8751,8832])for(const n of walk(root))if(old(n.id).length)put(n.id,transform(old(n.id),x=>x.type==='navigate'&&x.dest===12567?nav(root===8832?30042:8998):x));
put(8850,[a('m9HelpFrom',21),...old(8850)]);
put(30052,when('m9HelpFrom == 21',[nav(8832)],old(30052)) instanceof Array?[]:[when('m9HelpFrom == 21',[nav(8832)],old(30052))]);
// Booking-origin reports start with the actual record and require a deliberate issue choice.
const report=[a('m9ReportFrom',24),a('m9Concern','Booking'),a('m9Category','Choose issue category'),e('m9Related','m3DetailReference'),e('m9RelatedInfo','m3DetailLocationText + " · " + m3DetailDateText'),a('m9Description',''),a('m9DescriptionEmpty',true),a('m9ShowReportError',false),a('m9ShowReturn',false),nav(30129)];
for(const id of[9016,13699])put(id,report);
put(30139,[when('m9ReportFrom == 24',[nav(8998)],old(30139))]);
const submit=transform(old(30147),x=>x.type==='setVariable'&&x.variable===byName.m9IssueUpdate?{...x,value:'Your report has been received.'}:x);
put(30147,[when('m9Category == "Choose issue category"',[a('m9ReportError','Choose an issue category before submitting.'),a('m9ShowReportError',true)],submit)]);
put(r.input.actions['Use return description'],[when('m9ReportFrom == 24',[a('m9Description','Please review the linked collection booking.'),a('m9DescriptionEmpty',false),a('m9ShowReportError',false),nav(30129)],old(r.input.actions['Use return description']))]);
// Do not attach return obligations to unrelated newly submitted issues after opening their list row.
const issue0=r.main['41'].actions.issue0;
put(issue0,old(issue0).flatMap(x=>x.type==='navigate'?[when('m9Submitted && m9Concern != "Assigned bin"',[a('m9ShowReturn',false),a('m9IssueUpdate','Your report has been received.')]),x]:[x]));
log.push({id:'C2',screens:'20,21,24,39–42',fix:'Existing booking and Help destinations replace obsolete held boundaries; Report issue retains selected booking and validates category. Unrelated reports no longer assert an original-bin return.'});
// C3: washing detail retains the entry booking on both exits. February bin-service routes remain intact.
const buttonAlias='washExitLabel';run('variable.create',{collection:'M3 · Active plans, renewal and bin obligations',name:'auditWashExitLabel',type:'string',value:'View bin return'},buttonAlias);
run('variable.bind',{ids:[15009],field:'componentProperties/Label',variable:{$ref:buttonAlias}});
put(9035,[a('m8WashFrom',24),{type:'setVariable',variable:{$ref:buttonAlias},value:'View booking'},...old(9035)]);
put(15001,[when('m8WashFrom == 24',[nav(8998)],old(15001))]);
put(15009,[when('m8WashFrom == 24',[nav(8998)],old(15009))]);
for(const root of[21688,21737,21785])for(const n of walk(root))if(old(n.id).length)put(n.id,transform(old(n.id),x=>x.type==='navigate'&&x.dest===14990?{type:'conditional',blocks:[{actions:[{type:'setVariable',variable:{$ref:buttonAlias},value:'View bin return'},x]}]}:x));
log.push({id:'C3',screens:'24,26',fix:'Washing Back/footer return to the selected booking; existing bin-service entry still uses View bin return.'});
// C4: first registration has no paid plan, assigned bins, synthetic notifications or deletion obligations.
run('variable.create',{collection:'M2 prototype context',name:'auditFreshAccount',type:'boolean',value:false},'fresh');
const fresh=()=>({type:'setVariable',variable:{$ref:'fresh'},value:true}),existing=()=>({type:'setVariable',variable:{$ref:'fresh'},value:false});
const freshSet=Object.entries(fixture({PlanState:6,BinMode:4,NotifyFilter:2})).filter(([k])=>byName['m7'+k]).map(([k,v])=>a('m7'+k,v));
for(const n of walk(456))if(n.name.endsWith('/Get started'))put(n.id,[fresh(),...freshSet,a('m3HistoryExamples',false),a('m3HasConfirmedBooking',false),...old(n.id)]);
for(const n of walk(456))if(n.name.endsWith('/Customer sign in'))put(n.id,[existing(),...old(n.id)]);
// The action parser resolves variable names, including the new collection alias.
const isFresh='auditFreshAccount';
for(const root of[572,12587,29834,8892,15114])for(const n of walk(root))if(/(?:Tab |tab.?)(Home|Plans)$/i.test(n.name)||n.id===29844){
 if(/Home$/i.test(n.name)||n.id===29844)put(n.id,[when(isFresh+' && !m3HasConfirmedBooking',[nav(572)],old(n.id).length?old(n.id):[nav(12587)])]);
 if(/Plans$/i.test(n.name))put(n.id,[nav(15114)]);
}
put(610,[nav(15114)]);
put(583,[when(isFresh,[nav(24453)],old(583))]);
// Empty inventory footer becomes the already-designed plan route rather than a fictional washing record.
const binNext=JSON.parse(fs.readFileSync('design/automation/mobile-m3-31-36-v02/screen-ids.json')).main['33'].actions.next;
put(binNext,[when('m7NoBins',[nav(15114)],old(binNext))]);
run('variable.create',{collection:'M3 · Active plans, renewal and bin obligations',name:'auditBinExitLabel',type:'string',value:'View washing & return'},'binExit');
run('variable.bind',{ids:[binNext],field:'componentProperties/Label',variable:{$ref:'binExit'}});
put(29902,[when(isFresh,[{type:'setVariable',variable:{$ref:'binExit'},value:'View plans'}],[{type:'setVariable',variable:{$ref:'binExit'},value:'View washing & return'}]),...old(29902)]);
// The frozen empty inbox is made navigable without fabricating messages.
put(24464,[nav(572)]);put(24480,[a('m9PrefFrom',36),nav(29960)]);
for(const id of[29947])put(id,[when(isFresh,[a('m11Scenario','none'),nav(37919)],old(id))]);
log.push({id:'C4',screens:'02,06,28,31,33,36,37,44',fix:'First-use entry resets later review fixtures to no active subscription/no bins/no notices. Home Plans tab is linked; empty inventory has a useful plan exit; fresh deletion opens no-obligation variant.'});
for(const[id,actions]of edited){run('proto.interaction.clear',{ids:[id]});run('proto.interaction.add',{id,actions});}
fs.writeFileSync(dir+'critical-fix-log.json',JSON.stringify(log,null,2));
fs.writeFileSync(dir+'critical-fixes.json',JSON.stringify([{name:'batch',arguments:{document:doc,label:'Customer acceptance critical journey and record corrections',commands:cs}},{name:'save_file',arguments:{document:doc}}]));
console.log(JSON.stringify({commands:cs.length,interactiveNodes:edited.size,findings:log.length}));

