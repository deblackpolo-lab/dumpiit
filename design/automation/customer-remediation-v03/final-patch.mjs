import fs from 'node:fs';import{d,dir,C,cs,run,set,frame,col,btn,on,nav,close,a,e,when,bind,variable,old,transform,walk,write}from './common.mjs';
on(15009,[when('m8WashFrom == 6',[a('m7ReturnFrom',6),nav(21737)],old(15009))]);
for(const n of walk(45051))if(n.name==='Heading')set(n.id,{text:'Record review'});
for(const name of ['rCatBooking','rCatBin','rCatPayment','rCatPlan','rCatGeneral','rCategoryValid'])variable(name,false);
const cats=[e('rCatBooking','m9Concern == "Booking"'),e('rCatBin','m9Concern == "Assigned bin"'),e('rCatPayment','m9Concern == "Payment"'),e('rCatPlan','m9Concern == "Subscription"'),e('rCatGeneral','m9Concern == "Another service problem"')];
const valid=e('rCategoryValid','((m9Concern == "Booking" && (m9Category == "Collection was missed" || m9Category == "Waste not fully collected")) || (m9Concern == "Payment" && m9Category == "Incorrect charge") || (m9Concern == "Assigned bin" && (m9Category == "Bin damaged or missing" || m9Category == "Washing not completed" || m9Category == "Original bin not returned" || m9Category == "Temporary bin not retrieved")) || (m9Concern == "Subscription" && m9Category == "Subscription question") || (m9Concern == "Another service problem" && m9Category == "Service question"))');
const body=col(33768,'Categories for this issue type',342,8,0);set(body,{x:24,y:88});set(33768,{height:570});
for(const n of (d.nodes[33768].children||[]).map(x=>d.nodes[x]))if(n.interactions?.length&&n.name!=='Cancel'){
 run('node.reparent',{ids:[n.id],parent:{$ref:body}});const type=['Collection was missed','Waste not fully collected'].includes(n.name)?'rCatBooking':n.name==='Incorrect charge'?'rCatPayment':'rCatBin';bind(n.id,'visible',type);on(n.id,[when(type,[a('m9Category',n.name),a('m9ShowReportError',false),close()])]);
}
for(const[label,type]of [['Subscription question','rCatPlan'],['Service question','rCatGeneral']]){const b=btn(body,label,342,false,'Secondary');bind(b,'visible',type);on(b,[when(type,[a('m9Category',label),a('m9ShowReportError',false),close()])]);}
const cancel=walk(33768).find(n=>n.name==='Cancel'&&n.interactions?.length);if(cancel)set(cancel.id,{x:24,y:490});
for(const n of Object.values(d.nodes))if(n.interactions?.some(i=>i.trigger.type==='onClick')){
 const s=JSON.stringify(n.interactions);if(s.includes('"dest":33768'))on(n.id,[...cats,...old(n.id)]);
 if(n.type==='instance'&&n.name==='Submit issue'){
  const err=walk(n.parent).find(t=>t.bound?.characters===Object.values(d.variables.variables).find(v=>v.name==='m9ReportError').id);const scroll=err?[{type:'scrollTo',dest:err.id,offset:[0,-24]}]:[];
  on(n.id,[valid,when('!rCategoryValid',[a('m9ReportError','Choose an issue category for the selected issue type.'),a('m9ShowReportError',true),...scroll],old(n.id))]);
 }
}
write('final-patch');
