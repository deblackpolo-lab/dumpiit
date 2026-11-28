import fs from 'node:fs';
import {fixture,proposed} from './model.mjs';
const dir='design/automation/mobile-m3-31-36-v02/',r=JSON.parse(fs.readFileSync('design/automation/mobile-m3-31-36/screen-ids.json')),d=JSON.parse(fs.readFileSync('design/automation/mobile-m3-31-36/native-final.json')),old=JSON.parse(fs.readFileSync(r.previousPath)),cs=[],C=r.C;let seq=0;
const run=(command,params,as)=>{cs.push({command,params,...as?{as}:{}});return as;},ref=x=>typeof x==='number'||typeof x==='object'||String(x).startsWith('Variable')?x:{$ref:x},set=(id,props)=>run('node.set',{ids:[ref(id)],props});
function node(type,name,parent,x,y,width,height,props={},text){const as='m8n'+seq++;run('node.create',{type,name,parent:ref(parent),x,y,width,height,props,select:false,...text===undefined?{}:{text}},as);return as;}
const frame=(p,name,w,h=1,props={},x=0,y=0)=>node('frame',name,p,x,y,w,h,{fill:'none',...props});
const text=(p,name,t,w,size=16,line=24,weight='Regular',fill=C.Text,x=0,y=0)=>node('text',name,p,x,y,w,line,{fontFamily:'Poppins',fontStyle:weight,fontSize:size,lineHeight:line,textAutoResize:'height',sizingH:'fixed',sizingV:'hug',fill},t);
function button(p,label,x,y,w=342,h=56,kind='Secondary'){const as='m8n'+seq++;run('instance.create',{component:r.lib.buttons[kind],parent:ref(p),x,y},as);set(as,{name:label,width:w,height:h});run('instance.setProperties',{ids:[ref(as)],properties:{Label:label}});return as;}
const varsById=Object.fromEntries(Object.values(d.variables.variables).map(x=>[x.id,x.name])),keyByVar=Object.fromEntries(Object.entries(r.vars).map(([k,v])=>[v,k]));
run('variable.createCollection',{name:'M3 v0.2 · Reviewed dates and scoped service context'},'m8Collection');
for(const [k,v]of Object.entries(fixture()).filter(([k])=>!r.vars[k])){const as='m8v'+k;run('variable.create',{collection:{$ref:'m8Collection'},name:'m8'+k,type:typeof v==='boolean'?'boolean':typeof v==='number'?'number':'string',value:v},as);r.vars[k]={$ref:as};}
for(const [k,v]of Object.entries({WashFrom:35,SharedWash:true})){const as='m8v'+k;run('variable.create',{collection:{$ref:'m8Collection'},name:'m8'+k,type:typeof v==='boolean'?'boolean':'number',value:v},as);r.vars[k]={$ref:as};}
function walk(id){return[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(walk)].filter(Boolean);}
function names(s,name){return walk(s.root).filter(x=>x.name===name);}
function cloneScreen(source,n,variant,input,x,y){const as='m8Clone'+seq++,rr={$ref:as,field:'ids/0'},m=id=>({$ref:as,field:'map/'+id});run('edit.duplicate',{ids:[source.root],dx:0,dy:0,map:true},as);run('node.reparent',{ids:[rr],parent:r.pages.states});set(rr,{name:`${n} / ${source.id} · ${variant}`,x,y,pluginData:{'dumpit.primary':'false','dumpit.variant':variant}});const actions=Object.fromEntries(Object.entries(source.actions).filter(([,v])=>typeof v==='number'&&walk(source.root).some(z=>z.id===v)).map(([k,v])=>[k,m(v)]));return{...source,root:rr,body:m(source.body),viewport:m(source.viewport),actions,group:'state',variant,input,live:false,number:String(n),f:fixture(input),source:source.root,mapAlias:as,m};}
const added=[cloneScreen(r.main[32],32,'renewal-ready-dates-reviewed',{RenewReady:true,DatesReviewed:true},0,18500),cloneScreen(r.main[32],32,'renewal-ready-review-required',{RenewReady:true,DatesReviewed:false},454,18500)];
const screens=[...r.screens,...added];
function mapNode(s,id){return s.m?s.m(id):id;}
function find(s,name){return names({root:s.source??s.root},name).map(n=>({...n,id:mapNode(s,n.id),sourceId:n.id}));}
function bind(id,field,key){run('variable.bind',{ids:[ref(id)],field,variable:ref(r.vars[key])});}
function show(s,id,key){if(s.live)bind(id,'visible',key);else set(id,{visible:!!s.f[key]});}
function boundText(s,id,key){set(id,{characters:s.f[key]});if(s.live)bind(id,'characters',key);}
for(const s of screens){s.f=fixture(s.input??{});if(s.number==='31'&&s.variant==='renewal-pending')s.f=fixture({PlanState:4,RenewState:3});
 // Reconcile inherited display bindings and frozen content against the corrected fixture.
 for(const n of walk(s.source??s.root)){for(const [field,variable]of Object.entries(n.bound??{})){const k=keyByVar[variable];if(k&&Object.hasOwn(s.f,k)){const id=mapNode(s,n.id);if(!s.live){run('variable.bind',{ids:[ref(id)],field,variable:null});if(field==='characters')set(id,{characters:s.f[k]});else if(field==='visible')set(id,{visible:s.f[k]});else if(field.startsWith('componentProperties/'))run('instance.setProperties',{ids:[ref(id)],properties:{[field.slice(20)]:s.f[k]}});}}}if(s.mapAlias&&n.interactions)run('proto.interaction.clear',{ids:[ref(mapNode(s,n.id))]});}
 if(s.number==='31'){
  const sub=find(s,'Subscription')[0],children=d.nodes[sub.sourceId].children,services=find(s,'Plan services')[0],dates=find(s,'Four collection schedule')[0];
  const identity=frame(sub.id,'Subscription identity',s.c,1,{layout:'vertical',gap:8,padding:0,sizingV:'hug'});
  for(const id of children.slice(0,3))run('node.reparent',{ids:[ref(mapNode(s,id))],parent:ref(identity)});
  const ordered=[identity,mapNode(s,children[3]),services.id,dates.id,...children.slice(6).map(x=>mapNode(s,x))];for(const id of ordered)run('node.reparent',{ids:[ref(id)],parent:ref(sub.id)});
  const loc=find(s,'Location')[0];if(loc){run('variable.bind',{ids:[ref(loc.id)],field:'characters',variable:null});set(loc.id,{characters:'Home · Spintex / Baatsona'});}
  const heading=find(s,'Your package')[0];if(heading)set(heading.id,{visible:false});set(services.id,{gap:4});set(dates.id,{gap:8});for(const n of find(s,'PlanFrequency'))boundText(s,n.id,'PlanFrequency');
 }
 if(s.number==='32'){
  set(find(s,'Loaded records')[0].id,{gap:16});set(s.body,{paddingBottom:s.large?112:96});
  for(const n of find(s,'Payment status label'))set(n.id,{characters:'Renewal status'});
  const next=find(s,'Next service package')[0];for(const n of find(s,'Included services'))set(n.id,{characters:'1 medium · General waste\nFriday collections'});
  const dates=frame(next.id,'Four proposed renewal dates',s.c,1,{layout:'vertical',gap:8,padding:0,sizingV:'hug'});show(s,dates,'HasProposedDates');
  for(let i=1;i<=4;i++){const id=text(dates,'Proposed date '+i,proposed[i-1],s.c,s.large?20:16,s.large?28:24);if(s.live)bind(id,'characters','RenewDate'+i);}
  const feedback=find(s,'RenewFeedback')[0];if(feedback)show(s,feedback.id,'ShowRenewFeedback');const payment=find(s,'PaymentReference')[0];if(payment)show(s,payment.id,'HasPaymentReference');
  if(s.live){show(s,s.actions.next,'RenewReady');const secondary=button(s.root,'Review dates',s.g,s.h-36-(s.large?64:56),s.c,s.large?64:56,'Secondary');show(s,secondary,'AwaitingDates');s.actions.awaitDates=secondary;}
  else if(!s.f.RenewReady){run('instance.swap',{ids:[ref(s.actions.next)],component:r.lib.buttons.Secondary});run('instance.setProperties',{ids:[ref(s.actions.next)],properties:{Label:'Review dates'}});set(s.actions.next,{height:s.large?64:56,width:s.c});}
  if(s.variant.includes('renewal-ready')){s.label=text(r.pages.states,'Review label',`32 / PL-06 · ${s.variant}`,390,14,20,'Medium',C.Text,s.variant.endsWith('reviewed')?0:454,18412);s.annotation=text(r.pages.states,'Prototype annotation','Separate ready fixture · Four manually configured March Fridays, not an O1 billing rule.',390,12,18,'Regular',C.Supporting,s.variant.endsWith('reviewed')?0:454,18438);}
 }
 if(s.number==='33'){run('instance.setProperties',{ids:[ref(s.actions.next)],properties:{Label:'View washing & return'}});set(s.actions.next,{width:s.c,height:s.large?64:56});}
 if(s.number==='34'){set(find(s,'Loaded records')[0].id,{gap:16});set(find(s,'Bin identity')[0].id,{height:128});set(s.body,{paddingBottom:s.large?112:96});}
 if(s.number==='35'){
  const washGroup=find(s,'Washing')[0];if(washGroup){const action=button(washGroup.id,'View washing progress',0,0,s.c,s.large?56:48,'Text');s.actions.washing=action;}
 }
 if(s.number==='36'){
  run('node.reparent',{ids:[ref(s.actions.settings)],parent:ref(s.root)});set(s.actions.settings,{x:s.w-s.g-112,y:52,width:112,height:48});run('instance.setProperties',{ids:[ref(s.actions.settings)],properties:{Label:'Settings'}});
  set(find(s,'Loaded records')[0].id,{gap:12});const sum=find(s,'Unread total')[0];if(sum)set(sum.id,{y:12});
  for(const row of find(s,'Subject and unread')){const t=d.nodes[row.sourceId].children.map(id=>d.nodes[id]).find(n=>n.type==='text');set(row.id,{height:Math.max(s.large?40:32,t?.height??24)});}
  for(let i=0;i<13;i++)set(s.actions['notice'+i],{padding:[12,0,12,0]});
  run('instance.swap',{ids:[ref(s.actions.next)],component:r.lib.buttons.Text});set(s.actions.next,{width:s.c,height:s.large?64:56});run('instance.setProperties',{ids:[ref(s.actions.next)],properties:{Label:s.f.UnreadCount?'Mark all as read':'All read'}});show(s,s.actions.next,'CanMarkRead');
 }
}
// Existing M6 washing screen becomes the shared February-ready record in this revision.
const washDefaults={WashMode:4,WashReference:'COL-FEB-02',WashCollection:'Waste collected · Fri 12 Feb 2027',WashHeadline:'Ready for return',WashCustody:'At washing location',WashReturn:'Mon 15 Feb · 09:00–12:00',WashReturnState:'Return pending',WashTemporary:true,TemporaryDelivered:'TMP-M01 · At customer premises',TemporaryRetrieved:'Retrieval outstanding',WashMedia:'Pickup media unavailable after collection completion',WashMultiple:false};
for(let i=0;i<6;i++){washDefaults['WashStep'+i]=i<4?'Completed':i===4?'Ready':'Pending';washDefaults['WashCurrent'+i]=i===4;washDefaults['WashDone'+i]=i<4;}
const oldKeys=Object.fromEntries(Object.entries(old.vars).map(([k,v])=>[v,k]));
for(const [k,value]of Object.entries(washDefaults))run('variable.set',{variable:old.vars[k],value});
for(const s of old.screens.filter(s=>s.number==='26')){
 const current=s.group!=='state'||s.variant==='ready-awaiting-return';
 if(current){for(const n of walk(s.root))for(const [field,id]of Object.entries(n.bound??{})){const k=oldKeys[id];if(k&&Object.hasOwn(washDefaults,k)&&!s.live){run('variable.bind',{ids:[n.id],field,variable:null});if(field==='characters')set(n.id,{characters:washDefaults[k]});else if(field==='visible')set(n.id,{visible:washDefaults[k]});}}
  if(!s.live)for(const n of walk(s.root).filter(n=>n.type==='text'&&/Nov|Washing in progress/.test(n.characters??''))){const replace=(n.characters??'').replace(/Tue 24 Nov 2026/g,'Fri 12 Feb 2027').replace(/Mon 30 Nov/g,'Mon 15 Feb').replace(/^Washing in progress$/,'Washing completed');set(n.id,{characters:replace});}
  run('instance.setProperties',{ids:[s.actions.next],properties:{Label:'View bin return'}});set(s.body,{paddingBottom:s.large?112:96});
  if(s.annotation)set(s.annotation,{characters:'Shared snapshot · 15 Feb 2027. Washing completed; original return and temporary retrieval outstanding.'});
 }else if(s.annotation)set(s.annotation,{characters:'Separate historical service scenario · '+s.variant+'. Does not describe the 15 February ready-for-return snapshot.'});
}
// App-owned renewal date states and review; no provider UI or O1 calendar rule.
const availability=frame(r.pages.sheets,'Collection dates unavailable',390,320,{fill:C.Surface,cornerRadius:24,stroke:C.ControlOutline,strokeWeight:1},4400,0);text(availability,'Title','Collection dates',342,26,36,'Bold',C.Text,24,24);text(availability,'Status','Four dates awaiting confirmation',342,20,28,'Medium',C.Text,24,92);const closeDates=button(availability,'Back to renewal',24,232,342,56,'Secondary');
const review=frame(r.pages.sheets,'Review renewal dates and total',390,560,{fill:C.Surface,cornerRadius:24,stroke:C.ControlOutline,strokeWeight:1},4400,500);text(review,'Title','Review renewal',342,26,36,'Bold',C.Text,24,24);text(review,'Location','Home · Spintex / Baatsona',342,14,20,'Regular',C.Supporting,24,76);for(let i=0;i<4;i++)text(review,'Proposed date '+(i+1),proposed[i],342,18,28,'Medium',C.Text,24,124+i*40);text(review,'Amount','Total · GH₵80',342,22,32,'SemiBold',C.Text,24,302);const acceptDates=button(review,'Confirm dates & total',24,384,342,56,'Primary'),backDates=button(review,'Back',24,456,342,48,'Text');
// A clearly separated in-progress February scenario, preserving the existing ready screen.
const progressAs='m8InProgress26';run('edit.duplicate',{ids:[old.main[26].root],map:true,dx:0,dy:0},progressAs);const progressRoot={$ref:progressAs,field:'ids/0'},progressMap=id=>({$ref:progressAs,field:'map/'+id});run('node.reparent',{ids:[progressRoot],parent:r.pages.states});set(progressRoot,{name:'26 / HI-04 · Separate washing-in-progress scenario',x:908,y:18500,pluginData:{'dumpit.primary':'false','dumpit.scenario':'Separate 12 Feb washing-in-progress snapshot'}});for(const n of walk(old.main[26].root)){for(const [field,id]of Object.entries(n.bound??{})){run('variable.bind',{ids:[progressMap(n.id)],field,variable:null});const k=oldKeys[id];let value=washDefaults[k];if(k==='WashHeadline')value='Washing in progress';if(k==='WashMode')value=3;if(k?.startsWith('WashStep')){const i=+k.slice(8);value=i<3?'Completed':i===3?'Current':'Pending';}if(k?.startsWith('WashCurrent'))value=+k.slice(11)===3;if(field==='characters'&&value!==undefined)set(progressMap(n.id),{characters:value});if(field==='visible'&&value!==undefined)set(progressMap(n.id),{visible:value});}if(n.interactions)run('proto.interaction.clear',{ids:[progressMap(n.id)]});}text(r.pages.states,'Scenario label','Separate scenario · 12 Feb 2027 · Washing in progress',390,14,20,'Medium',C.Text,908,18412);
// Set corrected primary fixture defaults; all other earlier variable defaults remain unchanged.
const defaults={...r.defaults,...fixture(),WashFrom:35,SharedWash:true};for(const [k,value]of Object.entries(defaults))if(r.vars[k])run('variable.set',{variable:ref(r.vars[k]),value});r.defaults=defaults;
r.screens=screens.map(({m,...s})=>s);r.main=Object.fromEntries(screens.filter(s=>s.live).map(s=>[s.number,(({m,...o})=>o)(s)]));r.dateAvailability={root:availability,back:closeDates};r.dateReview={root:review,accept:acceptDates,back:backDates};r.washDefaults=washDefaults;r.washInProgress={root:progressRoot};
fs.writeFileSync(dir+'refine-commands.json',JSON.stringify(cs));fs.writeFileSync(dir+'register-alias.json',JSON.stringify(r));console.log(JSON.stringify({commands:cs.length,addedVars:Object.keys(fixture()).filter(k=>!keyByVar[k]).length}));
