import fs from 'node:fs';
const base='design/automation/mobile-m2-19-24-v03/';
const r=JSON.parse(fs.readFileSync(base+'screen-ids.json'));
const d=JSON.parse(fs.readFileSync(base+'native-before.json'));
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.3.figcraft';
const commands=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}});
const set=(id,props)=>run('node.set',{ids:[id],props});
const reparent=(id,parent,index)=>run('node.reparent',{ids:[id],parent,...index===undefined?{}:{index}});
const ref=as=>({$ref:as});
const desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
const text=(as,parent,name,value,width,size,line,style='Regular',fill=r.C.Text,index)=>{
 run('node.create',{type:'text',parent,name,text:value,width,height:line,...index===undefined?{}:{index},props:{fontFamily:'Poppins',fontStyle:style,fontSize:size,lineHeight:line,fill,textAutoResize:'height',sizingH:'fixed',sizingV:'hug'},select:false},as);return ref(as);
};
const all=new Map(r.screens.map(s=>[s.root,{...s}]));
for(const s of r.lowerStudies){const src=r.screens.find(q=>q.root===s.source);all.set(s.root,{...src,...s,number:src.number,body:s.map[src.body],viewport:s.map[src.viewport],live:false});}
for(const s of r.focused){const nodes=desc(s.root),src=r.screens.find(q=>q.root===s.source);if(src)all.set(s.root,{...src,...s,number:src.number,body:nodes.find(n=>n.name==='Content')?.id,viewport:nodes.find(n=>n.name==='Scrollable content')?.id,live:false});}
for(const s of r.fullReviews){const src=r.screens.find(q=>q.root===s.source);all.set(s.root,{...src,...s,body:s.map[src.body],viewport:s.map[src.viewport],number:'20',live:false,full:true});}
for(const s of r.fullDetails){const src=r.screens.find(q=>q.number==='24'&&q.variant===s.variant),nodes=desc(s.root);all.set(s.root,{...src,...s,number:'24',body:nodes.find(n=>n.name==='Content').id,viewport:nodes.find(n=>n.name==='Scrollable content').id,live:false,full:true});}
r.v03={priceTotals:[],paymentFooters:[],bookingEntries:[],receiptActions:[],targets:[...all.values()].map(s=>({root:s.root,number:s.number,body:s.body,viewport:s.viewport,large:s.large,compact:s.compact,full:!!s.full,group:s.group,variant:s.variant}))};

// Review: retain the complete accepted configuration and all inherited prices.
for(const s of all.values())if(s.number==='20'){
 const nodes=desc(s.root),group=nodes.find(n=>n.name==='Itemised charges group'),summary=nodes.find(n=>n.name==='Amount due summary'),amount=nodes.find(n=>n.name==='Amount due');
 if(!group)throw Error('Missing price group '+s.root);
 const as='v03Total'+s.root,w=d.nodes[s.body].width,large=!!s.large;
 run('node.create',{type:'frame',parent:group.id,name:'Price total divider',width:w,height:1,props:{fill:r.C.Divider,sizingH:'fill',sizingV:'fixed'},select:false},as+'Divider');
 run('node.create',{type:'frame',parent:group.id,name:'Total payable row',width:w,height:large?36:32,props:{layout:'horizontal',gap:8,crossAlign:'center',sizingH:'fill',sizingV:'fixed'},select:false},as);
 text(as+'Label',ref(as),'Total payable label','Total payable',w-116,large?20:16,large?30:24,'SemiBold');
 const due=text(as+'Amount',ref(as),'Total payable',amount.characters,108,large?22:20,large?32:28,'SemiBold');set(due,{textAlign:'right'});
 if(s.live)run('variable.bind',{ids:[due],field:'characters',variable:r.vars.DueText});
 set(summary.children[0],{characters:'Total payable'});
 r.v03.priceTotals.push({root:s.root,row:ref(as),amount:due});
}

// Payment: compact amount/provider/feedback stack immediately above fixed actions.
// Bottom alignment changes with visible states; it does not add empty filler layers.
for(const s of all.values())if(s.number==='21'){
 const nodes=desc(s.root),actions=nodes.find(n=>n.name==='Payment actions'),primary=nodes.find(n=>n.type==='instance'&&n.parent===actions?.id&&n.name!=='Review booking'),secondary=nodes.find(n=>n.name==='Review booking'&&n.type==='instance'),root=d.nodes[s.root],w=d.nodes[s.body].width,g=s.g??(s.compact?20:24),large=!!s.large;
 const primaryH=large?64:56,secondaryH=large?56:48,footerH=primaryH+16+secondaryH,footerY=root.height-36-footerH,top=large?164:152;
 reparent(actions.id,s.root);set(actions.id,{x:g,y:footerY,width:w,height:footerH,layout:'vertical',gap:16,padding:0,sizingH:'fixed',sizingV:'fixed',clip:false});
 set(primary.id,{width:w,height:primaryH,sizingH:'fill',sizingV:'fixed'});set(secondary.id,{width:w,height:secondaryH,sizingH:'fill',sizingV:'fixed'});
 set(s.viewport,{x:g,y:top,width:w,height:footerY-16-top,layout:'vertical',gap:0,padding:0,mainAlign:'max',crossAlign:'min',overflow:'vertical',clip:true});
 set(s.body,{y:0,width:w,sizingH:'fill',sizingV:'hug',padding:0,gap:16});
 r.v03.paymentFooters.push({root:s.root,viewport:s.viewport,body:s.body,actions:actions.id,primary:primary.id,secondary:secondary.id,footerY,footerH});
}

// History: date, secondary location, findable reference, then distinct service stages.
for(const s of all.values())if(s.number==='23'){
 const nodes=desc(s.root),w=d.nodes[s.body].width,large=!!s.large;
 for(const kind of ['Upcoming','Completed','Cancelled','Pending']){
  const row=nodes.find(n=>n.name===kind+' booking');if(!row)continue;
  const rn=desc(row.id),date=rn.find(n=>n.name==='Date / location'),reference=rn.find(n=>n.name==='Reference'),service=rn.find(n=>n.name==='Service'),status=rn.find(n=>n.name==='Status'),view=rn.find(n=>n.name==='View booking'),divider=rn.find(n=>n.name==='Row divider');
  const as='v03History'+row.id;
  set(row.id,{gap:8,padding:[0,0,16,0],clip:false,interactions:view.interactions??[]});
  set(view.id,{visible:false});
  const dateValue=(date.characters??'').split('\n')[0].replace(/ · (Home|Shop)(?:.*)?$/,'');
  set(date.id,{name:'Collection date',width:w-32,characters:dateValue,fontSize:large?20:16,lineHeight:large?28:24,fontStyle:'SemiBold',fill:r.C.Text,textAutoResize:'height'});
  if(s.live&&(kind==='Upcoming'||kind==='Pending'))run('variable.bind',{ids:[date.id],field:'characters',variable:kind==='Upcoming'?r.vars.ConfirmedDate:r.old.vars.DateText});
  const locValue=kind==='Upcoming'||kind==='Pending'?(s.f?.DetailLocationText??'Home · Spintex / Baatsona\n22 Baatsona Road'):'Home · Spintex / Baatsona';
  const location=text(as+'Location',row.id,'Booking location',locValue,w,large?18:14,large?26:20,'Regular',r.C.Supporting,1);
  if(s.live&&(kind==='Upcoming'||kind==='Pending'))run('variable.bind',{ids:[location],field:'characters',variable:kind==='Upcoming'?r.vars.ConfirmedLocation:r.vars.LocationText});
  set(reference.id,{fontSize:large?18:14,lineHeight:large?26:20,fontStyle:'Medium',fill:r.C.Text});
  set(service.id,{fontSize:large?18:14,lineHeight:large?26:20,fill:r.C.Supporting});
  set(status.id,{fontSize:large?20:16,lineHeight:large?28:24,fontStyle:'SemiBold',fill:r.C.Text});
  reparent(date.id,row.id,0);reparent(location,row.id,1);reparent(reference.id,row.id,2);reparent(service.id,row.id,3);
  run('node.create',{type:'frame',parent:row.id,name:'Service status separator',index:4,width:w,height:1,props:{fill:r.C.Divider,sizingH:'fill',sizingV:'fixed'},select:false},as+'Separator');
  reparent(status.id,row.id,5);
  if(kind==='Completed'){
   set(service.id,{visible:false});set(status.id,{characters:'Collection · Completed'});
   text(as+'Washing',row.id,'History washing status','Washing · In progress',w,large?18:14,large?26:20,'Regular',r.C.Supporting,6);
   text(as+'Return',row.id,'History return status','Original-bin return · Pending',w,large?18:14,large?26:20,'Regular',r.C.Supporting,7);
  }else if(kind==='Cancelled')set(status.id,{characters:'Collection · Cancelled'});
  for(const n of rn.filter(n=>n.name==='History washing status'||n.name==='History return status'))set(n.id,{fontSize:large?18:14,lineHeight:large?26:20,fill:r.C.Supporting});
  run('node.create',{type:'vector',parent:row.id,name:'Open booking chevron',x:w-24,y:large?4:0,width:24,height:24,path:'M 9 5 L 16 12 L 9 19',props:{fill:null,stroke:r.C.Supporting,strokeWeight:1.5,strokeCap:'round',strokeJoin:'round',absolute:true},select:false},as+'Chevron');
  set(divider.id,{visible:true});
  r.v03.bookingEntries.push({screen:s.root,kind,row:row.id,date:date.id,location,reference:reference.id,status:status.id,live:s.live});
  if(s.live){s.actions['open'+kind]=row.id;r.main['23'].actions['open'+kind]=row.id;}
 }
}

// Details: existing 24-point section token makes the ordinary receipt fit entirely;
// long/compact/enlarged states keep scroll access and a generous final inset.
for(const s of all.values())if(s.number==='24'){
 const nodes=desc(s.root),receipt=nodes.find(n=>n.name==='Receipt and payment details'),w=d.nodes[s.body].width;
 set(s.body,{gap:24,padding:[0,0,48,0]});
 if(s.large){set(receipt.id,{height:80,sizingV:'fixed',padding:[12,20,12,20]});for(const t of desc(receipt.id).filter(n=>n.type==='text'))set(t.id,{width:w-40,fontSize:20,lineHeight:28,textAlign:'center',textAutoResize:'height',sizingH:'fill',sizingV:'hug'});}
 r.v03.receiptActions.push({root:s.root,receipt:receipt.id,body:s.body,viewport:s.viewport,large:s.large,compact:s.compact});
}

// Keep six-screen labels and scenario notes in two aligned, non-overlapping rows.
set(r.overviewHeading,{x:0,y:-180,width:1298,height:36,characters:'19–24 · Booking review and service progress'});
set(r.overviewNote,{x:0,y:-132,width:1298,height:48,characters:'Illustrative B: GH₵20 + 15 + 7 = 42. Simulated payment; no real charge.\n22–24 retain DEMO-0042. Later service outcomes are separate variants.'});
for(const s of r.overview){
 const n=d.nodes[s.root],x=n.transform?.[4]??0,y=Number(s.number)<22?0:980;
 set(s.root,{y});
 const label=d.nodes[s.label]??Object.values(d.nodes).find(q=>q.parent===r.pages.overview&&q.name==='Review label'&&(q.transform?.[4]??0)===x&&(q.characters??'').startsWith(s.number+' /'));
 if(label)set(label.id,{x,y:y-64,width:390,height:20});
 const annotation=Object.values(d.nodes).find(q=>q.parent===r.pages.overview&&q.name==='Prototype review annotation'&&(q.transform?.[4]??0)===x&&(q.transform?.[5]??0)>=(n.transform?.[5]??0)-45&&(q.transform?.[5]??0)<(n.transform?.[5]??0));
 if(annotation)set(annotation.id,{x,y:y-40,width:390,height:32});
}
fs.writeFileSync(base+'screen-ids-pending.json',JSON.stringify(r,null,2));
fs.writeFileSync(base+'refine-request.json',JSON.stringify({document:file,label:'Owner final targeted layout refinement · 19–24 v0.3',commands}));
console.log(JSON.stringify({commands:commands.length,priceTotals:r.v03.priceTotals.length,paymentFooters:r.v03.paymentFooters.length,bookingEntries:r.v03.bookingEntries.length,receiptActions:r.v03.receiptActions.length}));
