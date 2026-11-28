import fs from 'node:fs';
import{d,dir,C,cs,run,set,frame,txt,col,btn,on,nav,close,overlay,a,e,when,bind,variable,page,shell,old,transform,write,walk,ref,byName}from './common.mjs';
const defs={rRecordKey:'original',rRecordScope:'household-home',rCurrentScope:'household-home',rPickerLoading:false,rPickerFailed:false,rRecordUnavailable:false,rPickerStatus:'',rShowEmpty:false,rShowRows:true,rCanSeed:true,rCanBins:true,rCanPlan:true,rCanCurrent:false,rShowOriginal:true,rShowTemporary:true,rShowFeb:false,rShowBooking:false,rShowPlanPayment:false,rShowBookingPayment:false,rShowPlan:false,rRecordValid:true,rPickerFailureText:'Couldn’t load your records. Try again.',rPickerEmptyText:'No eligible records for this issue type.'};
for(const[k,v]of Object.entries(defs))variable(k,v);
const seed='!auditFreshAccount && !m9Business && m2Location == 1';
const allowedContext='((!m9Business && m2Location == 1) || (m9Business && m2Location == 2))';
const current=`${allowedContext} && bkLocation == m2Location && (m3HasConfirmedBooking || (!auditFreshAccount && m3HistoryExamples))`;
const plan=`m7HasPlan && ${allowedContext} && ((!m9Business && m7Location == "Home · Spintex / Baatsona\\n22 Baatsona Road") || (m9Business && m7Location == "Shop · Spintex / Baatsona\\nMensah Stores · 8 Market Lane"))`;
const clearSelection=()=>[a('rRecordKey',''),a('rRecordScope',''),a('m9Related','Choose related record'),a('m9RelatedInfo','')];
const scope=()=>[when('auditFreshAccount',[a('rCurrentScope','new-account')],[when('m9Business && m2Location == 2',[a('rCurrentScope','business-shop')],[when('!m9Business && m2Location == 1',[a('rCurrentScope','household-home')],[a('rCurrentScope','unavailable-context')])])]),when('rRecordScope != "" && rRecordScope != rCurrentScope',[...clearSelection(),a('m9ReportError','Your service context changed. Choose an eligible record again.'),a('m9ShowReportError',true)])];
const calc=()=>[...scope(),e('rCanSeed',seed),e('rCanBins',`(${seed}) && m7HasBins`),e('rCanPlan',plan),e('rCanCurrent',current),
 e('rShowRows','!rPickerLoading && !rPickerFailed && !rRecordUnavailable'),
 e('rShowOriginal','rShowRows && rCanBins && m9Concern == "Assigned bin" && m7ShowOriginal'),e('rShowTemporary','rShowRows && rCanBins && m9Concern == "Assigned bin" && m7TemporaryCurrent'),
 e('rShowFeb','rShowRows && rCanSeed && m9Concern == "Booking"'),e('rShowBooking','rShowRows && rCanCurrent && m9Concern == "Booking"'),
 e('rShowPlanPayment','rShowRows && rCanPlan && m9Concern == "Payment"'),e('rShowBookingPayment','rShowRows && rCanCurrent && m3PayState == 3 && m9Concern == "Payment"'),e('rShowPlan','rShowRows && rCanPlan && m9Concern == "Subscription"'),
 e('rShowEmpty','rShowRows && !rShowOriginal && !rShowTemporary && !rShowFeb && !rShowBooking && !rShowPlanPayment && !rShowBookingPayment && !rShowPlan'),
 when('m9Concern == "Another service problem"',[a('rPickerEmptyText','No related record is required for this issue.')],[a('rPickerEmptyText','No eligible records for this issue type.')]),
 e('rRecordValid','!rRecordUnavailable && !rPickerLoading && !rPickerFailed && rRecordScope == rCurrentScope && ((rRecordKey == "original" && rCanBins && m7ShowOriginal && m9Concern == "Assigned bin") || (rRecordKey == "temporary" && rCanBins && m7TemporaryCurrent && m9Concern == "Assigned bin") || (rRecordKey == "feb-booking" && rCanSeed && m9Concern == "Booking") || (rRecordKey == "current-booking" && rCanCurrent && m9Concern == "Booking") || (rRecordKey == "plan-payment" && rCanPlan && m9Concern == "Payment") || (rRecordKey == "booking-payment" && rCanCurrent && m3PayState == 3 && m9Concern == "Payment") || (rRecordKey == "plan" && rCanPlan && m9Concern == "Subscription") || (rRecordKey == "none" && m9Concern == "Another service problem"))')];
const error=()=>[a('m9ReportError','That record is unavailable in this context. Choose an eligible record.'),a('m9ShowReportError',true),...clearSelection()];
// The original concern picker selects a type only. It cannot silently attach a fixture record.
for(const[id,kind]of [[33756,'Booking'],[33758,'Assigned bin'],[33760,'Payment'],[33762,'Subscription'],[33764,'Another service problem']])on(id,[a('m9Concern',kind),a('m9Category','Choose issue category'),...clearSelection(),a('m9ShowReportError',false),when('m9Concern == "Another service problem"',[a('rRecordKey','none'),...scope(),e('rRecordScope','rCurrentScope'),a('m9Related','No related record')]),close()]);
// Reuse the failed related-record sheet, replacing mixed record types with a filtered list.
for(const id of[33788,33790,33792,33794,33796,33798]){set(id,{visible:false});on(id,[])}
set(33786,{height:650});set(33787,{text:'Related record'});
const vp=frame(33786,'Eligible record list',342,460,{clip:true,overflow:'vertical'},24,80),body=col(vp,'Owned records',342,12,[0,0,24,0]);
const ctx=txt(body,'Selected service context','Home · Spintex / Baatsona',342,14,20,'Regular',C.quiet);bind(ctx,'characters','rPickerStatus');
const controls={};
function option(key,label,show,guard,related,info){const b=btn(body,label,342,false,'Secondary');bind(b,'visible',show);const sets=[a('rRecordKey',key),e('rRecordScope','rCurrentScope'),typeof related==='object'?e('m9Related',related.expr):a('m9Related',related),typeof info==='object'?e('m9RelatedInfo',info.expr):a('m9RelatedInfo',info),a('m9ShowReportError',false),close()];on(b,[...calc(),when(guard,sets,error())]);controls[key]=b;return b}
option('original','DMP-M01 · Original bin','rShowOriginal','rShowOriginal','DMP-M01 · Original medium bin','COL-FEB-02 · Collected Fri 12 Feb\nReturn · Mon 15 Feb, 09:00–12:00');
option('temporary','TMP-M01 · Temporary bin','rShowTemporary','rShowTemporary','TMP-M01 · Temporary medium bin','Home · Retrieval outstanding');
option('feb-booking','COL-FEB-02 · Collected','rShowFeb','rShowFeb','COL-FEB-02 · Home','Fri 12 Feb 2027 · Waste collected');
const currentBtn=option('current-booking','DEMO-0042 · Booking','rShowBooking','rShowBooking',{expr:'m3BookingReference'},{expr:'m3DetailLocationText + " · " + m3DetailDateText'});bind(currentBtn,'componentProperties/Label','m3BookingReference');
option('plan-payment','DEMO-PLAN-PAY-01 · Payment','rShowPlanPayment','rShowPlanPayment','DEMO-PLAN-PAY-01 · Monthly package',{expr:'m7PaidText'});
option('booking-payment','DEMO-PAY-0042 · Payment','rShowBookingPayment','rShowBookingPayment','DEMO-PAY-0042 · Booking payment',{expr:'m3BookingReference + " · " + m3LocationText'});
option('plan','Monthly · Four collections','rShowPlan','rShowPlan','Monthly · Four collections',{expr:'m7Location + " · " + m7ProgressText'});
const empty=col(body,'Empty eligible result',342,16);bind(empty,'visible','rShowEmpty');bind(txt(empty,'Empty result','No eligible records for this issue type.',342),'characters','rPickerEmptyText');const change=btn(empty,'Change issue type',342,false,'Secondary');on(change,[close(),overlay(33754)]);
const loading=txt(body,'Loading','Loading your records…',342);bind(loading,'visible','rPickerLoading');
const fail=col(body,'Load failure',342,16);bind(fail,'visible','rPickerFailed');bind(txt(fail,'Failure','Couldn’t load your records. Try again.',342),'characters','rPickerFailureText');const retry=btn(fail,'Try again',342,false,'Secondary');on(retry,[a('rPickerFailed',false),a('rPickerLoading',false),a('rRecordUnavailable',false),...calc()]);
const unavailable=col(body,'Unavailable record',342,16);bind(unavailable,'visible','rRecordUnavailable');txt(unavailable,'Unavailable','This record is no longer available. Choose another record.',342);const refresh=btn(unavailable,'Refresh records',342,false,'Secondary');on(refresh,[a('rRecordUnavailable',false),...clearSelection(),...calc()]);
const cancel=btn(33786,'Cancel',342,false,'Secondary');set(cancel,{x:24,y:570});on(cancel,[close()]);controls.cancel=cancel;
// Recheck on every open and after context changes; loading/failure are synthetic fixtures.
const opening=[...calc(),when('m9Business',[a('rPickerStatus','Shop · Spintex / Baatsona')],[a('rPickerStatus','Home · Spintex / Baatsona')]),overlay(33786)];
for(const n of Object.values(d.nodes))if(n.interactions?.some(i=>JSON.stringify(i.actions).includes('"dest":33786')))on(n.id,transform(old(n.id),x=>x.type==='openOverlay'&&x.dest===33786?{type:'conditional',blocks:[{actions:opening}]}:x));
// Preserve direct owned-record handoffs while assigning a verifiable key. New-account generic reports remain generic.
const initialise=[...scope(),when('m9ReportFrom == 24 && m9Concern == "Booking" && m9Related == m3DetailReference',[when('m3DetailReference == "COL-FEB-02"',[a('rRecordKey','feb-booking')],[a('rRecordKey','current-booking')]),e('rRecordScope','rCurrentScope')],[when('m9Concern == "Assigned bin" && m9Related == "DMP-M01 · Original medium bin"',[a('rRecordKey','original'),e('rRecordScope','rCurrentScope')],[when('m9Concern == "Another service problem"',[a('rRecordKey','none'),e('rRecordScope','rCurrentScope')])])]),...calc()];
on(30129,initialise,{type:'afterDelay',ms:1});
for(const n of Object.values(d.nodes))if(n.type==='instance'&&n.name==='Submit issue'&&n.interactions?.length){const prior=old(n.id),err=walk(n.parent).find(t=>t.bound?.characters===byName.m9ReportError);const scroll=err?[{type:'scrollTo',dest:err.id,offset:[0,-24]}]:[];on(n.id,[...calc(),when('!rRecordValid',[...error(),...scroll],prior),when('m9ShowReportError',scroll)]);}
// Explicit invalidation on a real location/business/identity change. Repeated assignment of the same context preserves a report draft.
const watched=new Map([[byName.m2Location,'m2Location'],[byName.m9Business,'m9Business'],[byName.auditFreshAccount,'auditFreshAccount']]);
for(const n of Object.values(d.nodes))if(n.interactions?.some(i=>i.trigger.type==='onClick')&&!['Submit issue','What is this about? selector','Related record selector'].includes(n.name)){
 let changed=false;const aa=transform(old(n.id),x=>{if(x.type==='setVariable'&&watched.has(x.variable)&&x.value!==undefined){changed=true;return{type:'conditional',blocks:[{expression:watched.get(x.variable)+' != '+JSON.stringify(x.value),actions:[...clearSelection(),x]},{actions:[x]}]}}return x});if(changed)on(n.id,aa);
}
// Review fixtures expose synthetic loading/failure/stale state without adding controls to the product form.
const pg=page('Customer acceptance · Record eligibility review fixtures','r12pickerReview');const review=shell(pg,'Record eligibility review',0,{label:'Review only · fixture account/scope · no authentication'});
const tests={
 'Owned bins':{fresh:false,business:false,location:1,concern:'Assigned bin'},
 'Owned booking':{fresh:false,business:false,location:1,concern:'Booking'},
 'Owned payment':{fresh:false,business:false,location:1,concern:'Payment'},
 'Owned plan':{fresh:false,business:false,location:1,concern:'Subscription'},
 'Fresh account · empty':{fresh:true,business:false,location:1,concern:'Assigned bin'},
 'Authorised Shop · empty bins':{fresh:false,business:true,location:2,concern:'Assigned bin'},
 'Loading':{fresh:false,business:false,location:1,concern:'Booking',loading:true},
 'Load failure':{fresh:false,business:false,location:1,concern:'Booking',failed:true},
 'Unavailable record':{fresh:false,business:false,location:1,concern:'Assigned bin',unavailable:true},
 'Stale Home bin in Shop':{fresh:false,business:true,location:2,concern:'Assigned bin',stale:true},
};
const launch={};for(const[label,o]of Object.entries(tests)){const b=btn(review.body,label,review.c,false,'Secondary');launch[label]=b;on(b,[a('auditFreshAccount',o.fresh),a('m9Business',o.business),a('m9Household',!o.business),a('m2Location',o.location),a('m9Concern',o.concern),a('m9Category','Choose issue category'),a('m9ReportFrom',39),a('m9Description',''),a('m9DescriptionEmpty',true),a('m9ShowReportError',false),a('rPickerLoading',!!o.loading),a('rPickerFailed',!!o.failed),a('rRecordUnavailable',!!o.unavailable),...clearSelection(),...(o.stale?[a('rRecordKey','original'),a('rRecordScope','household-home'),a('m9Related','DMP-M01 · Original medium bin')]:[]),nav(30129)]);}
fs.writeFileSync(dir+'picker-aliases.json',JSON.stringify({controls,review,launch,calc:calc(),clearSelection:clearSelection(),tests},null,2));write('pickers');
