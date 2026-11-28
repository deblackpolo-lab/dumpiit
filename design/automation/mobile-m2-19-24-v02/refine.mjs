import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24-v02/',prior='design/automation/mobile-m2-19-24/',r=JSON.parse(fs.readFileSync(prior+'screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-before.json'));
const commands=[],aliases={};let seq=0;
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),ref=x=>({$ref:x}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
const make=(type,parent,name,w,h,props={},text,index)=>{const as='v02_'+seq++;run('node.create',{type,parent,name,x:0,y:0,width:w,height:h,props,select:false,...text===undefined?{}:{text},...index===undefined?{}:{index}},as);aliases[as]=name;return ref(as);};
const group=(parent,name,w,gap=8,index)=>make('frame',parent,name,w,1,{fill:'none',layout:'vertical',sizingV:'hug',gap,paddingBottom:0,clip:false},undefined,index);
const move=(id,parent,index)=>run('node.reparent',{ids:[id],parent,...index===undefined?{}:{index}});
const text=(p,n,t,w,size=16,lh=24,weight='Regular',fill=r.C.Text)=>make('text',p,n,w,lh,{fontFamily:'Poppins',fontSize:size,lineHeight:lh,fontStyle:weight,fill,textAutoResize:'height'},t);
const bind=(id,field,key)=>run('variable.bind',{ids:[id],field,variable:r.vars[key]});
const hide=id=>{run('variable.bind',{ids:[id],field:'visible',variable:null});set(id,{visible:false});};
const show=(s,id,key,value)=>s.live?bind(id,'visible',key):set(id,{visible:!!value});
const clean=t=>typeof t!=='string'?t:t.replaceAll('Payment confirmed · simulated','Payment confirmed').replaceAll('Simulated payment needs review','Payment needs review').replaceAll('Payment/service review · simulated','Payment/service review').replaceAll('Simulated payment received. Booking not confirmed.','Payment received. Booking not confirmed.').replaceAll('Simulated return · no charge was made.','').replaceAll('Continue to the simulated Paystack checkout.','');
// Resolve the latest API action packets, preserving the existing guarded mock logic.
const packets=[JSON.parse(fs.readFileSync(prior+'api-flow-commands.json'))];
const returns={};
for(const stem of ['build','flows','render-prep','compose','refine','finish-fixes']){
 const p=prior+stem+'-request.json',out=prior+stem+'-results.json';if(!fs.existsSync(p)||!fs.existsSync(out))continue;
 const q=JSON.parse(fs.readFileSync(p)),z=JSON.parse(JSON.parse(fs.readFileSync(out))[0].content[0].text);const list=q.arguments?.commands??[];
 list.forEach((c,i)=>{if(c.as)returns[c.as]=z[i];});if(['render-prep','refine','finish-fixes'].includes(stem))packets.push(list);
}
function resolve(x){if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref){let v=returns[x.$ref];if(!v)throw new Error('Missing ref '+x.$ref);if(x.field)for(const k of x.field.split('/'))v=v[k];else v=v.id;return v;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return x;}
const programs=new Map();for(const packet of packets)for(const q of packet)if(['proto.interaction.add','proto.interaction.set'].includes(q.command)){const p=resolve(q.params);if(!p.id)continue;programs.set(p.id,{...(programs.get(p.id)??{}),...p,index:p.index??0});}
const additions={HasMedia:false,NoMedia:true,HasMediaError:false,ShowPaymentStatus:false,ShowPaymentDetail:false,NoTemporary:true};
for(const[k,value]of Object.entries(additions)){const as='v02Var'+k;run('variable.create',{collection:r.aliasToId.m3Collection,name:'m4'+k,type:'boolean',value,description:'Display-only derived state for the owner requested19–24 refinement.'},as);r.vars[k]=ref(as);r.prototypeDefaults[k]=value;}
const value=(k,v)=>({type:'setVariable',variable:r.vars[k],value:v}),expr=(k,e)=>({type:'setVariable',variable:r.vars[k],expression:e});
const derived=()=>[expr('HasMedia','m3Photo || m3Video'),expr('NoMedia','!m3Photo && !m3Video'),expr('HasMediaError',"m3MediaError != ''"),expr('ShowPaymentStatus','m3PayState != 0'),expr('ShowPaymentDetail','m3PayState != 0 && m3PayState != 3'),expr('NoTemporary','bkHasWash && !bkHasTemp')];
function patchActions(list){return list.map(a=>{const out=structuredClone(a);if(out.blocks)for(const b of out.blocks)b.actions=patchActions(b.actions);if(typeof out.value==='string')out.value=clean(out.value);if(typeof out.expression==='string')out.expression=clean(out.expression);return out;});}
for(const p of programs.values()){p.actions=patchActions(p.actions);if(p.id===r.main['22'].actions.next){const walk=list=>{for(const a of list){if(a.type==='setVariable'&&a.variable===r.vars.DetailFrom)a.value=1;if(a.blocks)for(const b of a.blocks)walk(b.actions);}};walk(p.actions);}
 // One section-level Change now edits bins, then waste contents, before returning to review.
 const binsNext=r.old.state.main13.actions.next;if(p.id===binsNext){const walk=list=>{for(const a of list){if(a.type==='navigate'&&a.dest===r.main['20'].root)a.dest=r.old.state.main14.root;if(a.blocks)for(const b of a.blocks)walk(b.actions);}};walk(p.actions);}
 p.actions.push(...derived());run('proto.interaction.set',p);
}
const newAction=(id,source)=>{const p=programs.get(source);if(!p)throw new Error('No source interaction '+source);run('proto.interaction.add',{id,trigger:p.trigger??{type:'onClick'},actions:p.actions,transition:p.transition??{type:'dissolve'},durationMs:120});};
const button=(s,parent,label,kind='Text',source)=>{const as='v02Button'+seq++;run('instance.create',{component:kind==='Primary'?(s.large?r.components.Primary:r.lib.buttons.Primary):kind==='Secondary'?(s.large?r.components.Secondary:r.lib.buttons.Secondary):r.lib.buttons.Text,parent,x:0,y:0},as);const id=ref(as);set(id,{name:label,width:s.c,height:s.large&&kind!=='Text'?64:kind==='Text'?48:56});run('instance.setProperties',{ids:[id],properties:{Label:label}});if(source)newAction(id,source);return id;};
const screens=[...r.screens];
for(const l of r.lowerStudies){const source=r.screens.find(s=>s.root===l.source);screens.push({...source,root:l.root,body:l.map[source.body],viewport:l.map[source.viewport],actions:Object.fromEntries(Object.entries(source.actions).map(([k,v])=>[k,l.map[v]])),live:false,isLower:true});}
for(const f of r.focused){const source=r.screens.find(s=>s.root===f.source),nodes=desc(f.root);screens.push({...source,root:f.root,body:nodes.find(n=>n.name==='Content').id,viewport:nodes.find(n=>n.name==='Scrollable content').id,actions:{},live:false,isFocused:true});}
const find=(s,name)=>desc(s.root).find(n=>n.name===name),child=(s,name)=>d.nodes[s.body].children.map(id=>d.nodes[id]).find(n=>n.name===name);
function heading(s,row){set(row.id,{height:48,clip:false});const nodes=row.children.map(id=>d.nodes[id]);for(const t of nodes){if(t.type==='instance'){set(t.id,{x:s.c-104,y:0,width:104,height:48});}else if(t.type==='text')set(t.id,{x:0,y:12,width:s.c-116});}}
for(const s of screens){
 set(s.body,{gap:24,paddingBottom:32,y:0});set(s.viewport,{y:s.large?164:152});
 if(s.number==='19'){
  set(s.viewport,{height:s.h-(s.large?164:152)-40});set(s.body,{gap:16});
  const row=make('frame',s.body,'Media add controls',s.c,s.large?80:56,{fill:'none'},undefined,0),buttons=[find(s,'Add photos'),find(s,'Add short video')];
  for(const [i,b] of buttons.entries()){move(b.id,row);set(b.id,{x:i*((s.c-12)/2+12),y:0,width:(s.c-12)/2,height:s.large?80:56});for(const t of desc(b.id).filter(n=>n.type==='text'))set(t.id,{width:(s.c-12)/2-24,fontSize:s.large?20:16,lineHeight:s.large?28:24,textAutoResize:'height'});}
  const empty=text(s.body,'Empty media state','No media selected',s.c,s.large?18:14,s.large?26:20,'Regular',r.C.Supporting);show(s,empty,'NoMedia',!s.f.Photo&&!s.f.Video);
  for(const [key,n]of [['Photo','Photo 01'],['Video','Video · 00:12']]){const card=find(s,n),nodes=desc(card.id),im=nodes.find(t=>t.fills?.some(f=>f.type==='image')),label=nodes.find(t=>t.name==='File label'),preview=nodes.find(t=>t.type==='instance'&&t.name==='Preview'),remove=nodes.find(t=>t.type==='instance'&&t.name==='Remove');set(card.id,{height:s.large?192:136});set(im.id,{x:12,y:12,width:96,height:96});set(label.id,{x:124,y:12,width:s.c-136});for(const [i,b]of[preview,remove].entries())set(b.id,{x:s.large?8+i*(s.c/2):116+i*(s.c-124)/2,y:s.large?128:64,width:s.large?(s.c-24)/2:(s.c-124)/2,height:s.large?56:48});}
  const next=find(s,'Continue'),skip=find(s,'Skip for now'),actions=group(s.body,'Selected media actions',s.c,8);move(next.id,actions);move(skip.id,actions);set(next.id,{x:0,y:0,width:s.c});set(skip.id,{x:0,y:0,width:s.c});show(s,actions,'HasMedia',s.f.Photo||s.f.Video);
  const emptySkip=button(s,s.body,'Skip for now','Primary',s.live?r.main['19'].actions.secondary:undefined);show(s,emptySkip,'NoMedia',!s.f.Photo&&!s.f.Video);
  const error=find(s,'Media feedback');show(s,error.id,'HasMediaError',!!s.f.MediaError);
  // Reorder content: choices, real attachments/progress, retention, then the relevant action.
  for(const id of [row,empty,find(s,'Photo 01').id,find(s,'Video · 00:12').id,find(s,'Upload progress').id,find(s,'Check uploads').id,error.id,find(s,'Retry upload').id,find(s,'Deletion rule').id,actions,emptySkip])move(id,s.body);
 }
 if(s.number==='20'){
  set(s.viewport,{height:s.h-178-(s.large?164:152)});
  for(const n of d.nodes[s.body].children.map(id=>d.nodes[id]).filter(n=>n.name==='Divider'||n.name==='Change waste contents'))hide(n.id);
  const location=group(s.body,'Pickup location group',s.c,4),collection=group(s.body,'Collection date and service group',s.c,4),load=group(s.body,'Bins and waste group',s.c,4),washing=group(s.body,'Washing and temporary group',s.c,4),prices=group(s.body,'Itemised charges group',s.c,8);
  for(const [g,names]of [[location,['Pickup location heading','Location']],[collection,['Collection heading','Collection date','Funding']],[load,['Bins and contents heading','Bins','Loose details','Waste','Vehicle summary']],[washing,['Bin washing heading','Washing','Temporary service']],[prices,['Price breakdown heading','Collection price','Vehicle upgrade price','Custom date price','Bin washing price','Temporary bin price']]])for(const name of names){const n=child(s,name);move(n.id,g);if(name.endsWith(' heading')&&name!=='Price breakdown heading')heading(s,n);}
  const noTemp=text(washing,'No temporary bin','No temporary bin',s.c,s.large?18:14,s.large?26:20,'Regular',r.C.Supporting);show(s,noTemp,'NoTemporary',s.f.HasWash&&!s.f.HasTemp);
  const returns=child(s,'Original return'),retNodes=desc(returns.id),retTitle=retNodes.find(n=>n.name==='Return heading'),retAction=retNodes.find(n=>n.name==='Change return appointment');set(returns.id,{gap:4,paddingBottom:0,clip:false});const rh=make('frame',returns.id,'Return appointment heading',s.c,48,{fill:'none'},undefined,0);move(retTitle.id,rh);set(retTitle.id,{x:0,y:12,width:s.c-116});move(retAction.id,rh);set(retAction.id,{x:s.c-104,y:0,width:104,height:48});run('instance.setProperties',{ids:[retAction.id],properties:{Label:'Change'}});
  for(const id of [child(s,'Review feedback').id,location,collection,load,washing,returns.id,prices])move(id,s.body);
 }
 if(s.number==='21'){
  set(s.viewport,{height:s.h-(s.large?164:152)-40});set(s.body,{gap:16});
  const state=find(s,'Payment state'),info=find(s,'Payment information'),simulation=find(s,'Simulation boundary');show(s,state.id,'ShowPaymentStatus',s.f.PayState!==0);show(s,info.id,'ShowPaymentDetail',s.f.PayState!==0&&s.f.PayState!==3);hide(simulation.id);if(!s.live)set(info.id,{characters:clean(info.characters)});
  const next=desc(s.root).find(n=>n.type==='instance'&&['Continue','Continue to Paystack','Continue to payment'].includes(n.name)&&n.parent===s.root)??d.nodes[s.actions.next],secondary=find(s,'Review booking');const actions=group(s.body,'Payment actions',s.c,8);move(next.id,actions);move(secondary.id,actions);set(next.id,{x:0,y:0,width:s.c});set(secondary.id,{x:0,y:0,width:s.c});
 }
 if(s.number==='22'){const payment=find(s,'Payment basis');if(payment&&!s.live)set(payment.id,{characters:clean(payment.characters)});}
 if(s.number==='23'){
  const upcoming=find(s,'Upcoming booking'),nodes=desc(upcoming.id),status=nodes.find(n=>n.name==='Status'),view=nodes.find(n=>n.type==='instance'&&n.name==='View booking');set(status.id,{characters:'Collection · Scheduled'});
  const wash=text(upcoming.id,'History washing status','Washing · Not started',s.c,s.large?18:14,s.large?26:20,'Regular',r.C.Supporting),returns=text(upcoming.id,'History return status','Original-bin return · Scheduled',s.c,s.large?18:14,s.large?26:20,'Regular',r.C.Supporting);show(s,wash,'ConfirmedHasWash',s.f.HasWash);show(s,returns,'ConfirmedHasWash',s.f.HasWash);move(view.id,upcoming.id);const div=nodes.find(n=>n.name==='Row divider');move(div.id,upcoming.id);
  if(s.group==='overview'){set(upcoming.id,{visible:true});for(const name of ['Completed booking','Cancelled booking','Pending payment','Empty bookings']){const n=find(s,name);if(n)set(n.id,{visible:false});}}
 }
 if(s.number==='24'){
  set(s.viewport,{height:s.h-(s.large?164:152)-40});
  const meta=group(s.body,'Booking identity and pickup',s.c,4),collection=group(s.body,'Collection service group',s.c,8),payment=group(s.body,'Payment group',s.c,8),access=group(s.body,'Access and pickup media',s.c,8);
  for(const name of ['Booking reference','Booking state','Location'])move(child(s,name).id,meta);
  const ch=child(s,'Collection heading'),progress=child(s,'Collection progress');set(ch.id,{height:28});const cht=desc(ch.id).find(n=>n.name==='Section');set(cht.id,{width:s.c*0.44});move(progress.id,ch.id);set(progress.id,{x:s.c*0.46,y:0,width:s.c*0.54,textAlign:'right'});
  for(const name of ['Collection heading','Collection date','Bins','Waste','Loose load','Transport'])move(child(s,name).id,collection);
  const wash=child(s,'Washing and return stages'),wn=desc(wash.id);set(wash.id,{name:'Bin washing group',gap:4,paddingBottom:0,clip:false});set(wn.find(n=>n.name==='Washing heading').id,{characters:'Bin washing'});set(wn.find(n=>n.name==='Originals').id,{fontSize:s.large?18:14,lineHeight:s.large?26:20,fill:r.C.Supporting});
  const returns=group(s.body,'Bin return group',s.c,8);show(s,returns,'ShowDetailWash',s.f.ShowDetailWash);for(const name of ['Return heading','Return progress'])move(wn.find(n=>n.name===name).id,returns);set(wn.find(n=>n.name==='Return heading').id,{characters:'Bin return'});
  for(const name of ['Payment heading','Payment status','Total price','Receipt and payment details'])move(child(s,name).id,payment);
  const map=child(s,'Map/access');set(map.id,{characters:'Landmark: community pharmacy\nAccess: leave gate unlocked'});move(map.id,access);move(child(s,'Pickup media').id,access);
  const issue=desc(s.root).find(n=>n.type==='instance'&&n.name==='Report an issue');hide(issue.id);const newIssue=button(s,s.body,'Report an issue','Text',s.live?r.main['24'].actions.next:undefined);s.issue=newIssue;if(s.live)r.main['24'].actions.next=newIssue;
  for(const name of ['Pickup location heading','Bins and waste heading'])hide(child(s,name).id);for(const n of d.nodes[s.body].children.map(id=>d.nodes[id]).filter(n=>n.name==='Divider'))hide(n.id);
  for(const id of [meta,collection,wash.id,returns,child(s,'Temporary-bin stage').id,payment,access,newIssue])move(id,s.body);
  if(s.group==='overview'){set(progress.id,{characters:'Scheduled'});set(wn.find(n=>n.name==='Washing progress').id,{characters:'Not started'});set(child(s,'Pickup media').id,{characters:'Pickup photos/videos available until collection completes'});}
  for(const t of desc(s.root).filter(n=>n.type==='text'&&typeof n.characters==='string'&&n.characters!==clean(n.characters)))if(!s.live)set(t.id,{characters:clean(t.characters)});
 }
 // External review disclosure; normal customer copy contains no simulation/debug sentences.
 if(!s.isLower&&!s.isFocused&&['21','22','23','24'].includes(s.number)){
  const root=d.nodes[s.root],x=root.transform[4],y=root.transform[5];set(s.label,{x,y:y-66});const note=text(s.page,'Prototype review annotation',s.number==='23'?'Confirmed scenario · DEMO-0042. Empty account is a separate variant.':s.number==='24'&&s.group==='overview'?'Just-confirmed scenario. Later service outcomes are separate variants.':'Prototype · synthetic payment data; no charge or provider connection.',s.w,12,16,'Regular',r.C.Supporting);set(note,{x,y:y-40});
 }
}
// Populate the direct history review fixture; scenario A–E still reset state before playback.
const initial={...r.prototypeDefaults,HasConfirmedBooking:true,HistoryUpcoming:true,HistoryCompleted:false,HistoryCancelled:false,HistoryPending:false,HistoryEmpty:false,HistoryExamples:false,HistoryDateLocation:'Tue 24 Nov 2026 · custom\nHome · Baatsona',HistoryService:'1 medium · General waste',DetailPaid:'Payment confirmed',PaymentBody:'',PaymentTitle:'',HasMedia:false,NoMedia:true,HasMediaError:false,ShowPaymentStatus:false,ShowPaymentDetail:false,NoTemporary:true};
for(const[k,v]of Object.entries(initial)){const id=r.vars[k]??r.old.vars[k];if(id&&['string','number','boolean'].includes(typeof v))run('variable.set',{variable:id,value:typeof v==='string'?clean(v):v});}
r.prototypeDefaults=initial;r.refinementAliases=aliases;r.issueAliases=Object.fromEntries(screens.filter(s=>s.issue).map(s=>[s.root,s.issue]));
// All derivatives are regenerated after layout measurement, avoiding stale lower-scroll crops.
fs.writeFileSync(dir+'screen-ids-pending.json',JSON.stringify(r,null,2));
fs.writeFileSync(dir+'refine-request.json',JSON.stringify({name:'batch',arguments:{document:15,label:'Owner refinement · shared spacing, compact media, grouped review/details and connected booking',commands}},null,2));
console.log({commands:commands.length,screens:screens.length,programs:programs.size});
