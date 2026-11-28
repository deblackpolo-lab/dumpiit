import fs from 'node:fs';
import{C,cs,links,V,components,run,set,frame,col,row,txt,copy,inst,btn,panel,line,on,bind,variable,a,when,nav,overlay,close,ref}from'../admin-b01/core.mjs';
const dir='design/automation/admin-b01-v02/',doc='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-Admin-B01-A01-06-v0.2.figcraft';
const d=JSON.parse(fs.readFileSync(dir+'saved.json','utf8')),m=JSON.parse(fs.readFileSync('design/automation/admin-b01/model.json','utf8')),n=d.nodes;
const byName=Object.fromEntries(d.variables.variables.map(v=>[v.name,v.id]));Object.assign(V,byName);Object.assign(components,m.components);
function walk(id){return[n[id],...(n[id].children||[]).flatMap(walk)]}const setText=(id,characters)=>set(id,{characters});const prop=(id,properties)=>run('instance.setProperties',{ids:[ref(id)],properties});
const guard=actions=>[when('adAuthorised',actions,[nav(171)])];
// Reuse the existing component masters. This changes their local B01 dimensions, not the global design system.
set(145,{height:128,padding:16,gap:8,stroke:'#414141'});set(n[145].children[0],{sizingH:'fill',sizingV:'fixed',height:40,textAutoResize:'none',textAlignVertical:'middle',fontSize:14,lineHeight:20,fontStyle:'Semibold'});set(n[145].children[1],{sizingH:'fill',fontSize:40,lineHeight:48,fontStyle:'Bold',height:48});
set(150,{height:72,padding:12,gap:4});
// Tighter purpose-heading and section rhythm; larger values do the hierarchy work.
for(const z of Object.values(n)){
 if(z.name==='Page content')set(z.id,{gap:20});
 if(z.name==='Page heading and date')set(z.id,{height:72});
 if(z.name==='Page heading'){set(z.id,{fontSize:32,lineHeight:40,fontStyle:'Bold',height:40});if(z.characters==='Routes and collection monitoring')setText(z.id,'Routes & monitoring')}
 if(z.name==='Date and area')set(z.id,{y:48});
 if(z.name==='Global search'){set(z.id,{width:z.width>440?560:440,padding:[8,16,8,16]});for(const c of z.children||[])set(c,{fontSize:16,lineHeight:24})}
 if(z.name==='Account controls'&&n[z.parent]?.width<=952)set(z.id,{width:236});
 if(z.name==='Navigation group')set(z.id,{fontSize:13,lineHeight:18,fontStyle:'Semibold',fill:C.quiet});
 if(z.type==='instance'&&n[z.parent]?.name==='Navigation groups'&&!['Dashboard','Bookings','Dispatch','Routes & monitoring'].includes(z.name))set(z.id,{mainAlign:'min',padding:[10,16,10,44]});
 if(z.type==='frame'&&z.corners?.radii?.[0]===12&&z.strokes?.length&&z.name!=='B01 · Numbered six-screen overview')set(z.id,{stroke:'#414141'});
 if(z.name==='Private access form')set(z.id,{y:200});
 if(z.name==='Field label')set(z.id,{fontSize:14,lineHeight:20});
 if(z.name==='Record tab content')set(z.id,{gap:0});
 // All existing structured table rows, including sorted and recovery copies, preserve their IDs and actions.
 if(z.name?.startsWith('Row ')&&z.type==='frame'&&z.height===88)set(z.id,{height:72});
 if(z.type==='instance'&&(z.component===150||z.source===150)){
  set(z.id,{height:72,padding:12});const secondary=n[z.children?.[1]];
  if(secondary){const bv=z.bound?.['componentProperties/Secondary'];if(bv===byName.adPlate)bind(secondary.id,'visible','adAssigned');else if(bv===byName.adOtherPlate)bind(secondary.id,'visible','adOtherAssigned');else if(!z.props?.Secondary)set(secondary.id,{visible:false});}
  if(z.name==='Cell Payment'&&/^Paid GH₵/.test(z.props?.Primary||''))prop(z.id,{Primary:'Paid',Secondary:z.props.Primary.replace('Paid ','')});
  if(z.name==='Cell Service'&&z.props?.Primary==='Collection + wash')prop(z.id,{Primary:'Collection',Secondary:z.props.Secondary+' · wash'});
  if(['Cell Booking','Cell Payment','Cell Collection','Cell Outcome'].includes(z.name)&&z.children?.[0])set(z.children[0],{fontStyle:'Semibold'});
 }
}
// Group navigation consistently instead of centering each unrelated label.
const navGroups=n[335].children.map(i=>n[i]).find(z=>z.name==='Navigation groups');const op=txt(navGroups.id,'Navigation group','Operations',208,13,18,'Semibold',C.quiet);run('node.reparent',{ids:[ref(op)],parent:navGroups.id,index:1});
// Existing service-column controls retain washing, but the concise two-line cell fits a72px row.
for(const index of[0,2]){run('variable.set',{variable:byName['adCellP'+index],value:'Collection'});run('variable.set',{variable:byName['adCellS'+index],value:(index===0?'2':'1')+' medium · wash'});}
for(const z of Object.values(n)){for(let ix=0;ix<(z.interactions||[]).length;ix++){let changed=false;const actions=structuredClone(z.interactions[ix].actions);function rewrite(as){for(const q of as||[]){if(q.type==='setVariable'&&[byName.adCellP0,byName.adCellP2].includes(q.variable)&&q.value==='Collection + wash'){q.value='Collection';changed=true}if(q.type==='setVariable'&&[byName.adCellS0,byName.adCellS2].includes(q.variable)&&['2 medium','1 medium'].includes(q.value)){q.value+=' · wash';changed=true}for(const b of q.blocks||[])rewrite(b.actions)}}rewrite(actions);if(changed)run('proto.interaction.set',{id:z.id,index:ix,actions})}}
// Column priorities stay readable at1024 through horizontal table scrolling.
for(const s of m.screens.filter(s=>s.num===2))for(const t of walk(s.root).filter(z=>z.name==='Structured table')){set(t.id,{width:1136});const widths=[176,160,144,116,116,112,104,144,64];for(const r of t.children){set(r,{width:1136});n[r].children.forEach((id,i)=>{set(id,{width:widths[i]});if(n[id].name==='Column ')prop(id,{Label:'Action'})})}}
for(const root of[7931,8417])for(const t of walk(root).filter(z=>z.name==='Structured table')){const widths=[176,160,144,116,116,112,104,144,64];for(const r of t.children)n[r].children.forEach((id,i)=>set(id,{width:widths[i]}))}
// Dashboard financial source context: three known receipt fixtures; the historical Kofi source is not silently totalled.
const fin=col(5,'Financial snapshot source',580,16,24);set(fin,{x:2400,y:7600,fill:C.side,stroke:'#414141',strokeWeight:1,cornerRadius:12});txt(fin,'Heading','Financial snapshot',532,20,28,'Semibold');copy(fin,'15 Feb2027 · Selected sample records',532,14,true);
for(const[label,amount]of[['PAY-B01-03 ·Adjoa Asare','GH₵42.00'],['PAY-B01-04 ·Kwesi Appiah','GH₵20.00'],['PAY-B01-06 ·Kojo Addy','GH₵20.00']]){const r=row(fin,label,532,16);copy(r,label,340,14);const v=txt(r,'Receipt amount',amount,176,16,24,'Semibold');set(v,{textAlign:'right'})}line(fin,532);copy(fin,'Payments received ·GH₵82.00',532,18);copy(fin,'EXP-B01-01 ·Office cleaning supplies ·GH₵12.00',532,14);copy(fin,'Recorded sample expense; separate from customer receipts.',532,12,true);copy(fin,'The paid service awaiting resolution is not earned revenue. Accounting basis remains unconfigured.',532,14,true);const done=btn(fin,'Close',532);on(done,[close()]);
const dashboardNotes=[];
for(const s of m.screens.filter(s=>s.num===1&&['main','layout-study'].includes(s.state))){const ns=walk(s.root);const strip=ns.find(z=>z.name==='Operational counts'),width=(s.c-80)/6;set(strip.id,{gap:16});for(const id of strip.children)set(id,{width,height:128});const labels=['Scheduled collections','Completed','Unassigned','In progress','Original returns'];strip.children.forEach((id,i)=>prop(id,{Label:labels[i]}));const ex=inst(strip.id,'Operational exceptions',145,width,128,{Label:'Exceptions',Value:'1'});const source=ns.find(z=>z.name==='Payment exception');if(source?.interactions?.[0])on(ex,source.interactions[0].actions);
 const activity=ns.find(z=>z.name==='Collection progress'),bins=ns.find(z=>z.name==='Bin obligations'),ready=ns.find(z=>z.name==='Ready to assign'),resources=ns.find(z=>z.name==='Resources & exceptions');
 for(const q of[activity,bins]){set(q.id,{padding:20,gap:8});for(const id of q.children){const child=n[id];if(child.type==='text'||child.type==='frame')set(id,{width:q.width-40})}}
 for(const r of activity.children.map(id=>n[id]).filter(z=>['Completed','In progress','Not started'].includes(z.name))){const label=n[r.children[0]],track=n[r.children[1]],value=n[r.children[2]],tw=activity.width-40-152;set(r.id,{height:24});set(track.id,{width:tw,height:16});set(track.children[0],{width:tw*(r.name==='In progress'?1:2)/5,height:16});set(value.id,{fontSize:18,lineHeight:24,fontStyle:'Semibold',textAlign:'right'});set(label.id,{width:104})}
 for(const r of bins.children.map(id=>n[id]).filter(z=>z.type==='frame'&&z.layout?.mode==='horizontal'&&z.children?.length===2)){set(r.id,{width:bins.width-40});set(r.children[0],{width:bins.width-40-40});set(r.children[1],{fontSize:18,lineHeight:24,textAlign:'right'})}
 for(const q of[ready,resources]){set(q.id,{padding:20,gap:q===resources?8:12});for(const id of q.children)if(n[id].type==='text'||n[id].type==='frame')set(id,{width:q.width-40})}
 const available=resources.children.map(id=>n[id]).find(z=>z.characters==='1 company driver available'),driver=resources.children.map(id=>n[id]).find(z=>z.characters==='Yaw Owusu · DRV-007');run('node.reparent',{ids:[available.id],parent:ready.id,index:3});setText(available.id,'1 company driver available · Yaw Owusu');set(available.id,{width:ready.width-40,fontSize:14,lineHeight:20,fill:C.quiet});set(driver.id,{visible:false});
 const rh=resources.children.map(id=>n[id]).find(z=>z.name==='Section heading');setText(rh.id,'Financial snapshot');bind(resources.id,'visible','adFinanceAllowed');
 const iw=resources.width-40;for(const[l,v,note,at]of[['Payments received','GH₵82.00','3 matched sample receipts',1],['Recorded expenses','GH₵12.00','1 sample office expense',3]]){const rr=row(resources.id,l,iw,12);const lab=txt(rr,'Financial label',l,Math.round(iw*.52),14,20,'Regular',C.quiet),val=txt(rr,'Financial amount',v,iw-Math.round(iw*.52)-12,24,28,'Bold');set(val,{textAlign:'right'});run('node.reparent',{ids:[ref(rr)],parent:resources.id,index:at});const sub=copy(resources.id,note,iw,12,true);run('node.reparent',{ids:[ref(sub)],parent:resources.id,index:at+1});on(rr,guard([overlay(fin)]))}
 const issue=resources.children.map(id=>n[id]).find(z=>z.name==='Payment exception');set(issue.id,{width:iw});const issueText=n[issue.children[1]];set(issueText.id,{width:iw-32});for(const id of issueText.children||[])set(id,{width:iw-32});const basis=resources.children.map(id=>n[id]).find(z=>z.characters==='Earned-revenue basis not configured');setText(basis.id,'Accounting basis not configured');
 dashboardNotes.push({root:s.root,kpiWidth:width,kpiHeight:128});
}
// A03 retains its two-column organisation, with tighter groups and a clearer accepted total.
for(const s of m.screens.filter(s=>s.num===3)){const ns=walk(s.root);for(const p of ns.filter(z=>z.type==='frame'&&z.layout?.mode==='vertical'&&z.strokes?.length&&z.corners?.radii?.[0]===12)){set(p.id,{padding:20,gap:12});for(const id of p.children){const q=n[id];if(q.type==='text'||q.layout?.mode==='horizontal')set(id,{width:p.width-40});if(q.layout?.mode==='horizontal'&&q.children?.length===2&&n[q.children[0]].name==='Label'){const w=p.width-40,l=Math.round(w*.42);set(q.children[0],{width:l});set(q.children[1],{width:w-l-16});if(/^GH₵/.test(n[q.children[1]].characters||'')){set(q.children[1],{fontSize:q.name==='Total paid'?22:16,lineHeight:q.name==='Total paid'?28:24,fontStyle:q.name==='Total paid'?'Bold':'Semibold',textAlign:'right'})}}}}
 const identity=ns.find(z=>z.name==='Booking reference');if(identity)set(identity.id,{fontStyle:'Bold'});
}
// A04 reuses the same job cards and selection actions; the checked background now reads at a glance.
for(const s of m.screens.filter(s=>s.num===4)){const ns=walk(s.root);for(const name of['Adjoa Asare','Abena Addo']){const card=ns.find(z=>z.name===name&&z.layout?.mode==='vertical'&&z.strokes?.length);if(!card)continue;set(card.id,{gap:8,stroke:'#414141'});const selected=frame(card.id,'Selected eligible job',card.width,140,{absolute:true,fill:'#1D1D1D',stroke:'#B8B8B8',strokeWeight:1,cornerRadius:8},0,0);run('node.reparent',{ids:[ref(selected)],parent:card.id,index:0});bind(selected,'visible',name==='Adjoa Asare'?'adRowChecked1':'adRowChecked2')}
 const queue=ns.find(z=>z.name==='Eligible work');set(queue.id,{gap:12});
}
// A05 keeps the route and manual order. Existing added-stop controls become an ordinary table row.
variable('v02AbenaStop','7');
for(const s of m.screens.filter(s=>s.num===5)){const ns=walk(s.root),stops=ns.find(z=>z.name==='Ordered stops'),added=ns.find(z=>z.name==='Added collection'),oldAbena=ns.find(z=>z.name==='Abena Addo ·COL-B01-05 ·Additional assigned stop');set(stops.id,{gap:0});set(oldAbena.id,{visible:false});run('variable.bind',{ids:[oldAbena.id],field:'visible',variable:null});
 const tw=Math.max(1064,s.c),widths=[48,224,240,tw-680,168];for(const table of ns.filter(z=>z.name==='Structured table')){set(table.id,{width:tw});for(const id of table.children){set(id,{width:tw});n[id].children.forEach((id,i)=>{set(id,{width:widths[i]});if(n[id].name==='Column ')prop(id,{Label:'Actions'})})}}
 for(const r of ns.filter(z=>z.name==='Row RET-M5-05'&&n[z.parent]?.name==='Ordered stops')){set(r.id,{width:tw});r.children.forEach((id,i)=>set(id,{width:widths[i]}))}
 set(added.id,{layout:null,height:72,width:tw,sizingV:'fixed',fill:C.surface,stroke:'#303030',cornerRadius:0});for(const id of added.children)set(id,{visible:false});const up=ns.find(z=>z.name==='Move up'),down=ns.find(z=>z.name==='Move down');run('node.reparent',{ids:[up.id,down.id],parent:added.id});let x=0;for(const[i,p]of[['6','', 'adMapAdjoa'],['Adjoa Asare','COL-B01-03'],['16 Community Road','Spintex / Baatsona'],['Not started','Washing booked']].entries()){const c=inst(added.id,'Assigned stop / '+i,150,widths[i],72,{Primary:p[0],Secondary:p[1]},x,0);if(p[2])bind(c,'componentProperties/Primary',p[2]);x+=widths[i]}
 set(up.id,{x:x+56,y:16,width:44,height:40,visible:true});set(down.id,{x:x+104,y:16,width:56,height:40,visible:true});prop(up.id,{Label:'Up'});prop(down.id,{Label:'Down'});const open=btn(added.id,'Open assigned booking',48,'quiet',x+4,16);prop(open,{Label:'Open'});on(open,guard([a('adTab',0),nav(165)]));
 const extra=row(stops.id,'Assigned monthly collection',tw,0);set(extra,{height:72,sizingV:'fixed',fill:C.surface});bind(extra,'visible','adOtherAssigned');run('node.reparent',{ids:[ref(extra)],parent:stops.id,index:4});for(const[i,p]of[['7','', 'v02AbenaStop'],['Abena Addo','COL-B01-05'],['10 Baatsona Road','Spintex / Baatsona'],['Not started','Monthly collection covered'],['Open','']].entries()){const c=inst(extra,'Monthly stop / '+i,150,widths[i],72,{Primary:p[0],Secondary:p[1]});if(p[2])bind(c,'componentProperties/Primary',p[2])}on(extra,guard([a('adTab',0),nav(m.states['3-abena'].root)]));on(s.root,[when('adAssigned',[a('v02AbenaStop','7')],[a('v02AbenaStop','6')])],{type:'afterDelay',ms:2});
 const foot=col(stops.id,'Route follow-up controls',s.c,0,[16,0,16,0]),review=ns.find(z=>z.name==='Review unfinished assignment');run('node.reparent',{ids:[review.id],parent:ref(foot)});
}
cs.push(...links);
fs.writeFileSync(dir+'refine-commands.json',JSON.stringify(cs));fs.writeFileSync(dir+'refine-job.json',JSON.stringify({name:'batch',arguments:{document:doc,label:'B01 v0.2 focused visual refinement',onError:'abort',commands:cs},quiet:true,out:dir+'refine-result.json'}));
fs.writeFileSync(dir+'local-layout-decisions.json',JSON.stringify({kpi:dashboardNotes,header:72,pageTitle:'32/40 Bold',tableRows:72,tableHeader:44,sectionGap:20,financial:{receipts:[42,20,20],received:82,expense:{reference:'EXP-B01-01',amount:12,purpose:'Office cleaning supplies'},basis:'Selected synthetic records; no profit or earned-revenue total'},originalFrames:m.main},null,2));console.log(JSON.stringify({commands:cs.length,links:links.length}));


