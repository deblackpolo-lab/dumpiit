import fs from 'node:fs';
import{dir,cs,V,C,d,ref,run,set,node,frame,txt,col,row,btn,on,nav,close,overlay,a,e,when,variable,bind,page,text,action,shell,sheet,screens,sheets,write}from './common.mjs';
const defaults={d60Customer:false,d60Access:'active',d60Date:0,d60Type:0,d60Outcome:0,d60DateText:'All dates',d60TypeText:'All job types',d60OutcomeText:'All outcomes',d60Kofi:true,d60Ama:true,d60Stores:true,d60Combined:true,d60NoMatch:false,d60Fault:'Choose issue',d60Description:'',d60Report:false,d60ReportError:false,d60Email:'yaw.owusu@example.test',d60Phone:'+233 20 000 0007',d60EditEmail:'yaw.owusu@example.test',d60EditPhone:'+233 20 000 0007',d60ContactSaved:false,d60Notify:true,d60NotifyText:'Enabled'};
run('variable.createCollection',{name:'M5 · Driver history and account · synthetic only'});for(const[k,v]of Object.entries(defaults))variable(k,v);
const mainPg=page('M5 · 58–60 · Final Driver review','z8mainpage'),statePg=page('M5 · 58–60 · Essential states','z8statepage'),sheetPg=page('M5 · 58–60 · Focused sheets','z8sheetpage'),layoutPg=page('M5 · 58–60 · Compact enlarged','z8layoutpage');
const board=frame(mainPg,'58–60 numbered overview',1354,940,{fill:'#303030',clip:true},1800,0);
const main={},states={},layouts={},records={},sh={};
for(const[num,title]of [[58,'Work history'],[59,'Vehicle & fuel'],[60,'Account']])main[num]=shell(mainPg,title,num,num-58,{tabs:num===60});
const specifications=[[58,'empty'],[58,'loading'],[58,'failure'],[58,'record-collection'],[58,'record-return'],[58,'record-earlier'],[58,'record-combined'],[59,'no-vehicle'],[59,'fuel-not-issued'],[59,'unavailable'],[59,'reported'],[59,'stale'],[59,'failure'],[60,'dual-authorised'],[60,'unavailable-access'],[60,'revoked-access'],[60,'account-error']];
for(const[num,state]of specifications)states[num+'-'+state]=shell(statePg,num===58?(state.startsWith('record')?'Service record':'Work history'):num===59?'Vehicle & fuel':'Account',num,Object.keys(states).length,{state,tabs:num===60});
for(const[num,title]of [[58,'Work history'],[59,'Vehicle & fuel'],[60,'Account']])layouts[num]=shell(layoutPg,title,num,num-58,{size:'compact-large',state:'compact-enlarged',tabs:num===60});
for(const [i,title]of ['History filters','Report vehicle problem','Vehicle issue','Sign out?','Edit contact details','Notification preferences','Help & support','Privacy & account information','Switch to Customer?'].entries())sh[title]=sheet(sheetPg,title,i);
const guard=actions=>[when('m5Authorised && d60Access == "active"',actions,[nav(states['60-revoked-access'].root)])];
const go=num=>guard([nav(main[num].root)]);
const label=(s,p,t,opts={})=>text(s,p,t,opts);
const divider=(p,w)=>frame(p,'Divider',w,1,{fill:C.line});
function plain(s,title,detail,actions,p=s.body){const f=col(p,title,s.c,4,[12,0,12,0]);txt(f,title,title,s.c,s.large?20:16,s.large?30:24,'Medium');if(detail)txt(f,'Details',detail,s.c,s.large?20:14,s.large?30:20,'Regular',C.quiet);if(actions)on(f,actions);divider(p,s.c);return f}
const calc=[e('d60Kofi','(d60Date == 0 || d60Date == 1) && (d60Type == 0 || d60Type == 1) && (d60Outcome == 0 || d60Outcome == 1 || d60Outcome == 3)'),e('d60Ama','(d60Date == 0 || d60Date == 1) && (d60Type == 0 || d60Type == 2 || d60Type == 3) && (d60Outcome == 0 || d60Outcome == 1)'),e('d60Stores','(d60Date == 0 || d60Date == 2) && (d60Type == 0 || d60Type == 1) && (d60Outcome == 0 || d60Outcome == 1)'),e('d60Combined','(d60Date == 0 || d60Date == 2) && (d60Type == 0 || d60Type == 4) && (d60Outcome == 0 || d60Outcome == 2 || d60Outcome == 3)'),e('d60NoMatch','!d60Kofi && !d60Ama && !d60Stores && !d60Combined')];
function nativeControl(s,parent,name,valueVar,actions,w=s.c){const f=col(parent,name,w,0,[16,16,16,16]);set(f,{fill:C.panel,stroke:C.outline,strokeWeight:1,cornerRadius:16});const t=txt(f,name,name,w-32,s.large?20:16,s.large?30:24,'SemiBold');if(valueVar)bind(t,'characters',valueVar);if(actions)on(f,actions);return f}
const fixtures=[['Kofi', '15 Feb 2027 · COL-M5-01','Kofi Owusu','Collection completed','DMP-M02 washing / original return outstanding','record-collection'],['Ama','15 Feb 2027 · RET-FEB-02','Ama Mensah','Original returned · Temporary retrieved','Included rubbish collected','record-return'],['Stores','12 Feb 2027 · COL-M5-02','Mensah Stores','Collection completed','No outstanding handover recorded','record-earlier'],['Combined','12 Feb 2027 · VIS-FEB-01','Ama Mensah','Original returned · Collection partial','EXC-012 · Problem reported','record-combined']];
function history(s,state){
 if(state==='empty'){label(s,s.body,'No previous work',{bold:true});action(s,s.body,'Back to Account',go(60),'Secondary');return}
 if(state==='loading'){label(s,s.body,'Loading work history',{quiet:true});for(let i=0;i<3;i++)frame(s.body,'Loading row',s.c,88,{fill:C.panel,cornerRadius:16});on(s.root,guard([nav(main[58].root)]),{type:'afterDelay',ms:700});return}
 if(state==='failure'){label(s,s.body,'History could not load',{bold:true});label(s,s.body,'Try again to load your assigned work.',{quiet:true});action(s,s.body,'Retry',guard([nav(states['58-loading'].root)]));return}
 action(s,s.body,'Filters',guard([overlay(sh['History filters'].root)]),'Secondary');
 const summary=col(s.body,'Applied filters',s.c,2);for(const v of ['d60DateText','d60TypeText','d60OutcomeText']){const t=label(s,summary,defaults[v],{quiet:true});bind(t,'characters',v)}
 for(const[key,date,name,outcome,detail,record]of fixtures){const f=col(s.body,name+' authorised history',s.c,8,[0,0,16,0]);bind(f,'visible','d60'+key);txt(f,'Date and reference',date,s.c,s.large?18:14,s.large?28:20,'Regular',C.quiet);label(s,f,name,{bold:true});label(s,f,outcome);label(s,f,detail,{quiet:true});action(s,f,'View '+(key==='Kofi'?'collection':key==='Ama'?'return record':key==='Stores'?'earlier collection':'combined visit'),guard([nav(states['58-'+record].root)]),'Text');divider(f,s.c)}
 const no=col(s.body,'No matching results',s.c,12);bind(no,'visible','d60NoMatch');label(s,no,'No matching work',{bold:true});action(s,no,'Clear filters',guard([a('d60Date',0),a('d60Type',0),a('d60Outcome',0),a('d60DateText','All dates'),a('d60TypeText','All job types'),a('d60OutcomeText','All outcomes'),...calc,nav(main[58].root)]),'Secondary');
}
function record(s,type){const rec=fixtures.find(x=>x[5]===type);label(s,s.body,rec[2],{bold:true});label(s,s.body,rec[1],{quiet:true});label(s,s.body,'Spintex / Baatsona',{quiet:true});label(s,s.body,rec[3],{bold:true});
 const details=type==='record-collection'?['DMP-M02 · Medium','Waste emptied onsite · Bin taken for washing','Washing pending · Original return outstanding','DMP-M03 · Medium','Waste emptied onsite · Stays at premises','Pickup media unavailable']:type==='record-return'?['DMP-M01 · Medium','Identified · Physically returned','TMP-M01 · Medium','Identified · Retrieved','Included rubbish collected','Return task accepted']:type==='record-combined'?['DMP-M01 · Original returned','Collection · Partial','Uncollected service remains unresolved','EXC-012 · Customer access problem reported','Return and collection remain separate']:['Waste collection accepted','No washing purchased','Pickup media unavailable'];
 for(const t of details)label(s,s.body,t,{quiet:/pending|outstanding|unresolved|media/.test(t)});action(s,s.body,'Back to history',go(58),'Secondary');on(s.back,go(58));records[type]=s;
}
function vehicle(s,state){if(state==='no-vehicle'){label(s,s.body,'No vehicle assigned',{bold:true});action(s,s.body,'Help & support',guard([overlay(sh['Help & support'].root)]),'Secondary');return}
 label(s,s.body,'GA-2418-24',{bold:true});label(s,s.body,'Open-bed truck',{quiet:true});label(s,s.body,'Yaw Owusu · DRV-007',{quiet:true});
 if(state==='failure'){label(s,s.body,'Vehicle information could not load',{bold:true});action(s,s.body,'Retry',go(59));return}
 label(s,s.body,state==='unavailable'?'Unavailable · Office review required':state==='stale'?'Last updated 14 Feb · Refresh needed':'Assigned · Available',{quiet:true});
 if(state==='stale'){action(s,s.body,'Refresh',go(59),'Secondary');return}
 const f=col(s.body,'Fuel issued today',s.c,8,[20,20,20,20]);set(f,{fill:C.panel,stroke:C.line,strokeWeight:1,cornerRadius:20});
 label(s,f,'Fuel issued today',{bold:true,w:s.c-40});label(s,f,state==='fuel-not-issued'?'Not yet issued':'20 L',{bold:true,w:s.c-40});
 if(state!=='fuel-not-issued'){label(s,f,'15 Feb 2027 · 07:20',{quiet:true,w:s.c-40});label(s,f,'FUEL-0215-07 · Office record',{quiet:true,w:s.c-40});label(s,f,'Consumption not recorded',{quiet:true,w:s.c-40})}
 plain(s,'Previous fuel issue','12 Feb 2027 · 18 L · Office record');
 if(state==='reported'){label(s,s.body,'Vehicle problem reported',{bold:true});label(s,s.body,'VEH-EXC-007 · Office review pending',{quiet:true})}
 action(s,s.body,'Report vehicle problem',guard([a('d60ReportError',false),overlay(sh['Report vehicle problem'].root)]),'Secondary');
}
function account(s,state){label(s,s.body,'Yaw Owusu',{bold:true});label(s,s.body,'DRV-007',{quiet:true});
 if(['unavailable-access','revoked-access','account-error'].includes(state)){
 label(s,s.body,state==='revoked-access'?'Driver access revoked':state==='unavailable-access'?'Staff access unavailable':'Account could not load',{bold:true});
 if(state==='account-error')action(s,s.body,'Retry',go(60),'Secondary');
 action(s,s.body,'Help & support',[overlay(sh['Help & support'].root)],'Secondary');action(s,s.body,'Sign out',[overlay(sh['Sign out?'].root)],'Secondary');return}
 label(s,s.body,'Authorised staff',{quiet:true});let t=label(s,s.body,defaults.d60Email,{quiet:true});bind(t,'characters','d60Email');t=label(s,s.body,defaults.d60Phone,{quiet:true});bind(t,'characters','d60Phone');
 for(const[title,act]of [['Edit contact details',guard([e('d60EditEmail','d60Email'),e('d60EditPhone','d60Phone'),overlay(sh['Edit contact details'].root)])],['Work history',go(58)],['Assigned vehicle',go(59)],['Notification preferences',guard([overlay(sh['Notification preferences'].root)])],['Help & support',[overlay(sh['Help & support'].root)]],['Privacy & account information',[overlay(sh['Privacy & account information'].root)]]])plain(s,title,null,act);
 const sw=col(s.body,'Authorised Customer switch',s.c,0);bind(sw,'visible','d60Customer');plain(s,'Switch to Customer',null,guard([when('d60Customer',[overlay(sh['Switch to Customer?'].root)])]),sw);
 plain(s,'Sign out',null,[overlay(sh['Sign out?'].root)]);
 const bar=row(s.root,'Driver navigation',s.c,8,[8,8,8,8]);set(bar,{x:s.g,y:s.h-100,fill:C.panel,cornerRadius:20});const w=(s.c-32)/3;for(const [title,act]of [['Jobs',guard([nav(45975)])],['Sync',guard([nav(54561)])],['Account',go(60)]])action(s,bar,title,act,title==='Account'?'Primary':'Text',w);
}
for(const s of [...Object.values(main),...Object.values(states),...Object.values(layouts)]){
 if(s.back)on(s.back,go(60));
 if(s.num===58&&s.state.startsWith('record'))record(s,s.state);else if(s.num===58)history(s,s.state);else if(s.num===59)vehicle(s,s.state);else account(s,s.state);
}
// Filter controls cycle between concrete synthetic criteria; Apply recomputes each permitted row.
const filters=sh['History filters'];for(const[labelText,v,options]of [['Date','d60Date',['All dates','15 Feb 2027','12 Feb 2027']],['Job type','d60Type',['All job types','Collection','Original-bin return','Temporary retrieval','Combined service']],['Outcome','d60Outcome',['All outcomes','Completed','Partial','Unresolved']]]){
 label(filters,filters.body,labelText);const textVar=v+'Text';const changes=[e(v,'('+v+' + 1) % '+options.length)]; // expressions support no modulo; use a conditional cycle instead
 const cycle=[when(v+' >= '+(options.length-1),[a(v,0)],[e(v,v+' + 1')]),...options.map((t,i)=>when(v+' == '+i,[a(textVar,t)]))];
 nativeControl(filters,filters.body,options[0],textVar,cycle);
}
action(filters,filters.body,'Apply filters',guard([...calc,close(),nav(main[58].root)]));action(filters,filters.body,'Cancel',[close()],'Text');
const report=sh['Report vehicle problem'];label(report,report.body,'GA-2418-24 · DRV-007',{quiet:true});label(report,report.body,'Issue category');nativeControl(report,report.body,'Choose issue','d60Fault',[overlay(sh['Vehicle issue'].root)]);label(report,report.body,'Short description');nativeControl(report,report.body,'Describe the problem','d60Description',[a('d60Description','Front-left tyre loses pressure before departure.')]);const err=label(report,report.body,'Choose an issue and add a short description.');bind(err,'visible','d60ReportError');action(report,report.body,'Submit report',guard([when('d60Fault != "Choose issue" && d60Description != ""',[a('d60Report',true),close(),nav(states['59-reported'].root)],[a('d60ReportError',true)])]));action(report,report.body,'Cancel',[close()],'Text');
for(const t of ['Vehicle breakdown','Tyre problem','Mechanical fault','Vehicle unavailable','Other operational issue'])action(sh['Vehicle issue'],sh['Vehicle issue'].body,t,[a('d60Fault',t),close()],'Secondary');action(sh['Vehicle issue'],sh['Vehicle issue'].body,'Cancel',[close()],'Text');
const sign=sh['Sign out?'];label(sign,sign.body,'Recorded work stays saved.',{quiet:true});action(sign,sign.body,'Sign out',[a('m5Authorised',false),a('d60Access','signed-out'),close(),nav(456)]);action(sign,sign.body,'Cancel',[close()],'Text');
const contact=sh['Edit contact details'];label(contact,contact.body,'Email');nativeControl(contact,contact.body,defaults.d60Email,'d60EditEmail',[a('d60EditEmail','yaw.owusu+contact@example.test')]);label(contact,contact.body,'Phone');nativeControl(contact,contact.body,defaults.d60Phone,'d60EditPhone',[a('d60EditPhone','+233 20 000 0008')]);action(contact,contact.body,'Save contact details',guard([e('d60Email','d60EditEmail'),e('d60Phone','d60EditPhone'),a('d60ContactSaved',true),close(),nav(main[60].root)]));action(contact,contact.body,'Cancel',[close()],'Text');
const pref=sh['Notification preferences'];label(pref,pref.body,'Assigned-work updates');nativeControl(pref,pref.body,'Enabled','d60NotifyText',[e('d60Notify','!d60Notify'),when('d60Notify',[a('d60NotifyText','Enabled')],[a('d60NotifyText','Disabled')])]);label(pref,pref.body,'Device notification permission is managed in system settings.',{quiet:true});action(pref,pref.body,'Done',[close()]);
const help=sh['Help & support'];label(help,help.body,'Office support',{bold:true});label(help,help.body,'Report operational issues from the relevant job or vehicle.');label(help,help.body,'Contact details awaiting office configuration.',{quiet:true});action(help,help.body,'Done',[close()]);
const privacy=sh['Privacy & account information'];label(privacy,privacy.body,'Staff access is company-authorised.');label(privacy,privacy.body,'Contact office support for account access or deletion requests.');label(privacy,privacy.body,'Identity, retention and deactivation policy awaits approval.',{quiet:true});action(privacy,privacy.body,'Done',[close()]);
const sw=sh['Switch to Customer?'];label(sw,sw.body,'Open your authorised Customer workspace.');action(sw,sw.body,'Switch workspace',guard([when('d60Customer',[close(),nav(572)])]));action(sw,sw.body,'Cancel',[close()],'Text');
// Review-only fixture keys configure permission states; no product role chooser grants permissions.
on(main[60].root,[a('d60Customer',true),nav(states['60-dual-authorised'].root)],{type:'keyPress',key:'D'});
on(states['60-dual-authorised'].root,[a('d60Customer',true)],{type:'afterDelay',ms:16});
for(const [key,state]of [['U','unavailable-access'],['R','revoked-access'],['E','account-error']])on(main[60].root,[nav(states['60-'+state].root)],{type:'keyPress',key});
run('proto.flow.add',{start:ref(main[60].root),name:'58–60 · Account to history and vehicle'});
fs.writeFileSync(dir+'model-aliases.json',JSON.stringify({main,states,layouts,sh,board,V,defaults,calc},null,2));write('build');
