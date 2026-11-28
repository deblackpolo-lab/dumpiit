import fs from 'node:fs';
import {d,dir,C,cs,screens,run,set,frame,txt,col,inst,btn,on,nav,a,e,when,bind,variable,page,shell,old,transform,write,ref,walk} from './common.mjs';
import {fixture} from '../mobile-m3-31-36/model.mjs';
const pg=page('Customer acceptance · CU-01 required Home states','r12homePage'),eg=page('Customer acceptance · Enlarged entry and compact studies','r12entryPage');
variable('rHomeNextDate','Fri 19 Feb 2027');variable('rHomeNoUpcoming','No upcoming collection');
const h={};
const plain=(s,p,t,quiet=false)=>txt(p,t,t,s.c,s.large?20:16,s.large?30:24,'Regular',quiet?C.quiet:C.text);
function panel(s,title){const p=col(s.body,title,s.c,8,[20,20,20,20]);set(p,{fill:C.panel,stroke:C.line,strokeWeight:1,cornerRadius:20});return {p,w:s.c-40};}
function pt(s,p,w,n,t,b=false,quiet=false){const id=txt(p,n,t,w,s.large?20:b?22:16,s.large?30:b?30:24,b?'SemiBold':'Regular',quiet?C.quiet:C.text);return id}
function action(s,parent,label,acts,kind='Primary',w=s.c){const id=btn(parent,label,w,s.large,kind);on(id,acts);s.actions??={};s.actions[label]=id;return id}
function home(s,kind){s.kind=kind;s.number='06';s.id='CU-01';
 const notify=inst(s.root,'Notifications',367,s.w-60,64,24,24);set(notify,{pluginData:{'a11y.label':'Notifications'}});const hit=frame(s.root,'Open notifications',48,48,{fill:'none'},s.w-72,52);on(hit,old(583));
 plain(s,s.body,'Home · Spintex / Baatsona',true);
 if(kind==='plan'){
  const{p,w}=panel(s,'Next collection');pt(s,p,w,'Next collection','Next collection',false,true);bind(pt(s,p,w,'Next date','Fri 19 Feb 2027',true),'characters','rHomeNextDate');bind(pt(s,p,w,'Plan bins','1 medium · General waste'),'characters','m7PlanBins');action(s,p,'View subscription',[a('m7PlanFrom',6),nav(21523)],'Secondary',w);
 }else if(kind==='payment'){
  const{p,w}=panel(s,'Payment issue');pt(s,p,w,'Payment status','Renewal payment unsuccessful',true);pt(s,p,w,'Existing package','Current package unchanged',false,true);action(s,p,'Review payment',[a('m7RenewFrom',6),nav(21594)],'Secondary',w);
 }else if(kind==='none'){
  const{p,w}=panel(s,'No next pickup');pt(s,p,w,'Empty status','No upcoming collection',true);action(s,p,'View bookings',[nav(8892)],'Secondary',w);
 }else{
  const{p,w}=panel(s,'Collection complete');pt(s,p,w,'Collection complete','Waste collected',true);pt(s,p,w,'Collection record','COL-FEB-02 · Fri 12 Feb 2027',false,true);
  if(kind==='washing'){pt(s,p,w,'Washing status','DMP-M01 · Washing in progress');pt(s,p,w,'Return status','Original return outstanding',false,true);action(s,p,'View washing',old(27894),'Secondary',w);}
  else if(kind==='temporary'){pt(s,p,w,'Original status','DMP-M01 · Original returned');pt(s,p,w,'Temporary status','TMP-M01 · Retrieval outstanding');action(s,p,'View temporary bin',[a('m7SelectedBin',1),a('m7DetailFrom',6),a('m7IsTemporary',true),a('m7IsOriginal',false),a('m7DetailId','TMP-M01'),a('m7DetailTitle','Temporary · Medium bin'),a('m7DetailStatus','At Home'),a('m7DetailCustody','Customer premises'),a('m7DetailHistory','12 Feb · Temporary bin supplied\nRetrieval outstanding'),nav(21688)],'Secondary',w);}
  else {pt(s,p,w,'Original return','DMP-M01 · Ready for return');pt(s,p,w,'Temporary custody','TMP-M01 · At Home',false,true);pt(s,p,w,'Appointment','Mon 15 Feb · 09:00–12:00',false,true);action(s,p,'View bin return',[a('m7ReturnFrom',6),nav(21737)],'Secondary',w);}
 }
 if(kind==='noUpcomingReturn'){plain(s,s.body,'No upcoming collection',true);plain(s,s.body,'Original return remains owed. No new paid collection is required.');}
 if(!['none','noUpcomingReturn'].includes(kind)){
  const{p,w}=panel(s,'Monthly package');bind(pt(s,p,w,'Monthly title','Monthly · 4 collections',true),'characters','m7PlanTitle');bind(pt(s,p,w,'Monthly progress','2 completed · 2 remaining'),'characters','m7ProgressText');action(s,p,'View plan',[a('m7PlanFrom',6),nav(21523)],'Text',w);bind(p,'visible','m7HasPlan');
 }
 action(s,s.body,'Book a pickup',old(593));
 const navBar=frame(s.root,'Bottom navigation',s.w,84,{fill:'#141414',stroke:C.line,strokeWeight:1},0,s.h-114);
 for(const[i,[label,comp,dest]]of [['Home',351,s.root],['Bookings',355,8892],['Plans',360,15114],['Account',364,29834]].entries()){
  const cell=frame(navBar,'Tab '+label,s.w/4,80,{},i*s.w/4,0);inst(cell,label+' icon',comp,s.w/8-12,14,24,24);txt(cell,label,label,s.w/4,s.large?14:12,s.large?20:18,'Medium',C.text,0,44);on(cell,[nav(dest)]);
 }
}
let idx=0;for(const kind of ['plan','washing','return','temporary','noUpcomingReturn','none','payment'])for(const size of ['normal','compact','large']){
 const s=shell(pg,'Home',idx++,{home:true,compact:size==='compact',large:size==='large',label:'06 / CU-01 · '+kind+' · '+size});home(s,kind);h[kind+'-'+size]=s;
 on(s.root,[when('!m7VisitDone1',[e('rHomeNextDate','m7Visit1')],[when('!m7VisitDone2',[e('rHomeNextDate','m7Visit2')],[when('!m7VisitDone3',[e('rHomeNextDate','m7Visit3')],[e('rHomeNextDate','m7Visit4')])])])],{type:'afterDelay',ms:1});
}
const route=()=>[when('auditFreshAccount && !m3HasConfirmedBooking && !m7HasPlan && !m7HasBins',[nav(572)],[when('m7RenewState == 5 || m7RenewState == 6',[nav(h['payment-normal'].root)],[when('m7HasBins && m7NoFutureBooking && m7BinStage != 3',[nav(h['noUpcomingReturn-normal'].root)],[when('m7HasBins && (m7BinStage == 0 || m7BinStage == 7 || m7BinStage == 8)',[nav(h['washing-normal'].root)],[when('m7HasBins && (m7BinStage == 1 || m7BinStage == 4 || m7BinStage == 5 || m7BinStage == 6)',[nav(h['return-normal'].root)],[when('m7HasBins && m7BinStage == 2',[nav(h['temporary-normal'].root)],[when('m7HasPlan',[nav(h['plan-normal'].root)],[when('m3HasConfirmedBooking',[nav(12587)],[nav(h['none-normal'].root)])])])])])])])])];
// Route existing Home navigation from live Customer frames. No plan, price, bin or identity fixture is changed by navigation.
const eligiblePages=new Set([572,12587,8892,15114,29834]);
for(const n of Object.values(d.nodes)){if(!n.interactions?.some(i=>i.trigger.type==='onClick'))continue;let p=n;while(p.parent&&d.nodes[p.parent]?.type!=='page')p=d.nodes[p.parent];if(eligiblePages.has(p.id)&&(/(?:Tab |tab.?)(Home)$/i.test(n.name)||n.id===29844||n.id===8973))on(n.id,route());}
for(const [id,cond]of [[21534,'m7PlanFrom == 6'],[21748,'m7ReturnFrom == 6'],[21700,'m7DetailFrom == 6'],[21605,'m7RenewFrom == 6']])if(d.nodes[id])on(id,[when(cond,route(),old(id))]);
// Narrow orphan-heading repair: one bin responsibility per existing bin, no duplicate return section heading.
for(const n of Object.values(d.nodes))if(n.characters==='Return & retrieval'&&n.name==='Return still owed'){
 const group=d.nodes[n.parent];set(n.id,{visible:false});for(const c of group.children||[])if(d.nodes[c].name==='Company service responsibilities')set(c,{visible:false});
 const parent=d.nodes[group.parent];for(const q of walk(parent.id))if(q.type==='text'){
  if(q.characters==='Washed · original return outstanding')set(q.id,{text:'Washed · Company must return this original',textAutoResize:'height'});
  if(q.characters==='TMP-M01 · Temporary medium bin\nAt Home · retrieval outstanding')set(q.id,{text:'TMP-M01 · Temporary medium bin\nAt Home · Company must retrieve it',textAutoResize:'height'});
 }
 set(group.id,{padding:[0,0,0,0]});
}
// Explicit 20/30 enlarged studies; compact/enlarged also uses 375×667. Nothing is scaled down to fit.
const entry={},m1=JSON.parse(fs.readFileSync('design/automation/mobile-m1-v04/screen-ids.json'));
let ei=0;
for(const size of ['large','compact-large']){
 const compact=size==='compact-large',large=true;
 const welcome=shell(eg,'Welcome',ei++,{large,compact,label:'02 / SH-02 · '+size});set(welcome.back,{visible:false});
 inst(welcome.body,'Unbranded illustration',436,0,0,welcome.c,welcome.c);
 const get=btn(welcome.body,'Get started',welcome.c,true);on(get,old(471));
 const sign=btn(welcome.body,'Customer sign in',welcome.c,true,'Secondary');on(sign,old(473));
 const staff=col(welcome.body,'Authorised staff entry',welcome.c,8);const st=btn(staff,'Driver sign in',welcome.c,true,'Secondary');on(st,old(475));plain(welcome,staff,'Authorised staff only.',true);entry['02-'+size]=welcome;
 const states=['empty','entered','wrong','expired','failure','resent'];
 for(const state of states){const s=shell(eg,'Verify your email',ei++,{large,compact,label:'04 / SH-04 · '+state+' · '+size});on(s.back,old(519));plain(s,s.body,'Verification code');
  const code=inst(s.body,'Six-digit verification code',423,0,0,s.c,64,{...Object.fromEntries(Array.from({length:6},(_,i)=>['Digit'+(i+1),state==='empty'?'–':'482613'[i]]))});
  set(code,{pluginData:{'a11y.label':'Six-digit verification code','a11y.intent':'Single input, numeric keyboard, code paste/autofill; not runtime tested'}});
  if(state!=='empty'&&state!=='entered')plain(s,s.body,{wrong:'That code is incorrect. Try again.',expired:'That code has expired. Request a new code.',failure:'Couldn’t verify. Your code is kept; try again.',resent:'New code sent.'}[state]);
  s.verify=btn(s.body,'Verify email',s.c,true);s.code=code;on(code,[]);
  s.paste=btn(s.body,'Paste code',s.c,true,'Secondary');s.resend=btn(s.body,'Resend code',s.c,true,'Secondary');const change=btn(s.body,'Change email',s.c,true,'Text');on(change,old(528));
  entry['04-'+state+'-'+size]=s;
 }
 const success=shell(eg,'Email verified',ei++,{large,compact,label:'05 / SH-05 · static success · '+size});set(success.back,{visible:false});
 const art=frame(success.body,'Success illustration',success.c,success.c,{fill:'none'});inst(art,'Unbranded verification character',436,0,0,success.c,success.c);const check=frame(art,'Success check',40,40,{fill:C.green,cornerRadius:20},success.c-76,success.c*.42);inst(check,'Check',382,8,8,24,24);
 const homeBtn=btn(success.body,'Open Home',success.c,true);on(homeBtn,[nav(572)]);entry['05-'+size]=success;
 for(const state of states){const s=entry['04-'+state+'-'+size];on(s.code,[nav(entry['04-entered-'+size].root)]);on(s.paste,[nav(entry['04-entered-'+size].root)]);on(s.resend,[nav(entry['04-resent-'+size].root)]);on(s.verify,state==='empty'?[nav(entry['04-wrong-'+size].root)]:[nav(success.root)]);}
}
// External review scenarios are not added primary screens or customer product controls.
const rp=page('Customer acceptance · Review-only scenarios','r12reviewPage');
const launcher=shell(rp,'Customer state review',0,{label:'Review only · Synthetic states · not an app screen'});
let la=0;const fixtures={plan:{PlanState:2,BinMode:1,BinStage:3},washing:{PlanState:2,BinStage:0},return:{PlanState:2,BinStage:1},temporary:{PlanState:2,BinStage:2},noUpcomingReturn:{PlanState:6,BinStage:8},none:{PlanState:6,BinMode:4},payment:{PlanState:2,RenewState:5,BinMode:1,BinStage:3}};
for(const[k,o]of Object.entries(fixtures)){const b=btn(launcher.body,k,launcher.c,false,'Secondary');on(b,[a('auditFreshAccount',false),a('m3HasConfirmedBooking',false),a('m9Business',false),a('m2Location',1),...Object.entries(fixture(o)).filter(([k])=>Object.values(d.variables.variables).some(v=>v.name==='m7'+k)).map(([k,v])=>a('m7'+k,v)),...route()]);}
const reviewEntry=shell(rp,'Entry layout review',1,{label:'Review only · Enlarged entry/error/static checks'});for(const[key,s]of Object.entries(entry)){const b=btn(reviewEntry.body,key,reviewEntry.c,false,'Secondary');on(b,[nav(s.root)]);}
fs.writeFileSync(dir+'home-entry-aliases.json',JSON.stringify({h,entry,launcher,reviewEntry,route:route()},null,2));write('home-entry');
