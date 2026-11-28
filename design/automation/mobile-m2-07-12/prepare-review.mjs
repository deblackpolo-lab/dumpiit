import fs from 'node:fs';import path from 'node:path';
const dir='design/automation/mobile-m2-07-12/',d=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),C=d.m1.library.palette;
const snap=JSON.parse(JSON.parse(fs.readFileSync(dir+'inspect-authoring-results.json'))[0].content[0].text),nodes=new Map();function walk(n){nodes.set(n.id,n);for(const c of n.children??[])walk(c)}snap.pages.forEach(walk);
function desc(n){return [n,...(n.children??[]).flatMap(desc)]}
const cmds=[],set=(id,props)=>cmds.push({command:'node.set',params:{ids:[id],props}});
let count=0;const rr=id=>typeof id==='number'?id:{$ref:id};
function mk(type,name,p,x,y,w,h,props={},text){const a='large_'+count++;cmds.push({command:'node.create',as:a,params:{type,name,parent:rr(p),x,y,width:w,height:h,props,select:false,...(text===undefined?{}:{text})}});return a}
function tx(p,name,value,x,y,w,size,lh,color=C.Text,weight='Regular'){return mk('text',name,p,x,y,w,lh,{fill:color,fontFamily:'Poppins',fontStyle:weight,fontSize:size,lineHeight:lh,textAutoResize:'height',constraints:{horizontal:'scale',vertical:'top'}},value)}
function prop(c,name,layer,value){cmds.push({command:'component.addProperty',params:{id:rr(c),name,type:'text',layer:rr(layer),default:value}})}
const bigField=mk('component','M2/Field/Large focused',d.pages.componentsPage,0,380,342,100,{fill:'none'}),fl=tx(bigField,'Label','Email address',0,0,342,20,28,C.Text,'Medium'),fi=mk('frame','Input',bigField,0,36,342,64,{fill:C.Surface,cornerRadius:14,stroke:C.Text,strokeWeight:2,constraints:{horizontal:'scale',vertical:'top'}}),fv=tx(fi,'Value','ama@example.com',16,18,310,20,28);prop(bigField,'Label',fl,'Email address');prop(bigField,'Value',fv,'ama@example.com');
const bigButtons={};for(const [i,kind] of ['Primary','Secondary','Text'].entries()){const h=kind==='Text'?48:64,c=mk('component','M2/Button/Large '+kind,d.pages.componentsPage,430,380+i*100,342,h,{fill:kind==='Primary'?C.Text:kind==='Text'?'none':C.Surface,cornerRadius:16,...(kind==='Secondary'?{stroke:C.ControlOutline,strokeWeight:1}:{})});const label=tx(c,'Label','Continue',0,kind==='Text'?11:18,342,kind==='Text'?18:20,kind==='Text'?26:28,kind==='Primary'?C.Canvas:C.Text,'SemiBold');set(rr(label),{textAlign:'center'});prop(c,'Label',label,'Continue');bigButtons[kind]=c;}
const bigSegment=mk('component','M2/Segment/Large business',d.pages.componentsPage,850,380,342,48,{fill:C.Surface,stroke:C.ControlOutline,strokeWeight:1,cornerRadius:14});mk('rectangle','Selected',bigSegment,171,0,171,48,{fill:C.Text,cornerRadius:14});const st1=tx(bigSegment,'First','Household',0,11,171,18,26,C.Text,'SemiBold'),st2=tx(bigSegment,'Second','Business',171,11,171,18,26,C.Canvas,'SemiBold');set(rr(st1),{textAlign:'center'});set(rr(st2),{textAlign:'center'});prop(bigSegment,'First',st1,'Household');prop(bigSegment,'Second',st2,'Business');
const bigLocation=mk('component','M2/Location/Large selected',d.pages.componentsPage,850,480,342,132,{fill:C.Surface,stroke:C.Text,strokeWeight:1,cornerRadius:16});mk('ellipse','Radio',bigLocation,16,20,24,24,{fill:'none',stroke:C.Text,strokeWeight:2});mk('ellipse','Selected',bigLocation,23,27,10,10,{fill:C.Text});const lc=[tx(bigLocation,'Title','Home',56,16,216,22,30,C.Text,'SemiBold'),tx(bigLocation,'Address','22 Baatsona Road',56,52,216,18,26,C.Supporting),tx(bigLocation,'Context','Personal',56,84,216,18,26,C.Supporting)];['Title','Address','Context'].forEach((n,i)=>prop(bigLocation,n,lc[i],['Home','22 Baatsona Road','Personal'][i]));
const swaps=new Set();function swap(n,c,properties){cmds.push({command:'instance.swap',params:{ids:[n.id],component:rr(c)}});cmds.push({command:'instance.setProperties',params:{ids:[n.id],properties}});desc(n).forEach(q=>swaps.add(q.id));}
for(const s of d.screens.filter(s=>s.group==='large')){
 const root=nodes.get(s.root);for(const n of desc(root)){
  if(swaps.has(n.id))continue;
  if(n.type==='INSTANCE'&&[411,415,419].includes(n.mainComponent)){
   const label=n.children.find(c=>c.type==='TEXT').characters,value=n.children.find(c=>c.type==='FRAME').children.find(c=>c.type==='TEXT').characters;swap(n,bigField,{Label:label,Value:value});set(n.id,{height:100});continue;
  }
  if(n.type==='INSTANCE'&&Object.values(d.m1.library.buttons).includes(n.mainComponent)){
   const kind=n.mainComponent===d.m1.library.buttons.Primary?'Primary':n.mainComponent===d.m1.library.buttons.Secondary?'Secondary':n.mainComponent===d.m1.library.buttons.Text?'Text':null;if(kind){swap(n,bigButtons[kind],{Label:n.children.find(c=>c.type==='TEXT').characters});continue;}
  }
  if(n.type==='INSTANCE'&&[d.newComponents.segFirst,d.newComponents.segSecond].includes(n.mainComponent)){swap(n,bigSegment,{First:'Household',Second:'Business'});continue;}
  if(n.type==='INSTANCE'&&[d.newComponents.locSelected,d.newComponents.locDefault].includes(n.mainComponent)){
   const tt=n.children.filter(c=>c.type==='TEXT');swap(n,bigLocation,{Title:tt[0].characters,Address:tt[1].characters,Context:tt[2].characters});set(n.id,{height:132});continue;
  }
  if(n.type==='TEXT'&&!/System time/.test(n.name)&&n.fontSize===14)set(n.id,{fontSize:18,lineHeight:26,height:26});
 }
 if(s.number==='09'){
  set(s.actions.name,{y:184});set(s.actions.phone,{y:308});set(s.actions.businessName,{y:540});set(s.actions.save,{y:672});
  for(const c of root.children??[]){if(c.name.endsWith('/Account type'))set(c.id,{y:c.type==='TEXT'?432:468});if(c.name==='Account type first target'||c.name==='Account type second target')set(c.id,{y:468});}
 }
 if(s.number==='12')set(s.actions.next,{y:672});
}
// A neutral saving view avoids displaying a different account type while a business profile is submitted.
const saving=nodes.get(d.state.profile_saving.root);for(const c of saving.children??[])if(c.y>=176&&c.id!==d.state.profile_saving.actions.save)set(c.id,{visible:false});set(d.state.profile_saving.actions.save,{y:280});
// Give the unavailable-coverage state an explicit retry without making Save eligible.
const unavailable=d.state.location_unavailable;set(unavailable.actions.save,{visible:false});cmds.push({command:'instance.create',params:{component:d.m1.library.buttons.Primary,parent:unavailable.root,x:24,y:736},as:'coverageRetry'});cmds.push({command:'instance.setProperties',params:{ids:[{$ref:'coverageRetry'}],properties:{Label:'Try again'}}});cmds.push({command:'proto.interaction.add',params:{id:{$ref:'coverageRetry'},dest:d.state.location_checking.root}});
// Selected white checkboxes use a dark check, matching the approved success symbol contrast.
for(const q of [d.sheets.contactFilled,d.sheets.contactLower])for(const n of desc(nodes.get(q.access)))if(n.type==='VECTOR')set(n.id,{stroke:C.Canvas});
// Complete the system-bar schematic on the custom added studies and staff progress states.
for(const s of d.screens.filter(s=>s.group==='keyboard'||s.variant==='enlarged recovery'||s.variant==='enlarged manual address'||s.variant==='staff sending'||s.variant==='staff required')){
 for(const [i,h] of [5,8,11].entries())cmds.push({command:'node.create',params:{type:'rectangle',name:'System signal',parent:s.root,x:299+i*5,y:28-h,width:3,height:h,props:{fill:C.Text,cornerRadius:1},select:false}});
 for(const [n,x,y,w,h,props] of [['Battery',328,17,24,11,{fill:'none',stroke:C.Text,strokeWeight:1.2,cornerRadius:3}],['Battery fill',331,20,17,5,{fill:C.Text,cornerRadius:1}],['Battery terminal',353,20,2,5,{fill:C.Text,cornerRadius:1}]])cmds.push({command:'node.create',params:{type:'rectangle',name:n,parent:s.root,x,y,width:w,height:h,props,select:false}});
}
fs.writeFileSync(dir+'pre-review-finish-request.json',JSON.stringify({name:'batch',arguments:{document:4,label:'M2 large-text reflow, retry and static system-bar completion',commands:cmds}},null,2));
const out='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-07-12-v0.1/';const requests=[];
for(const s of d.screens){const sub=s.group==='main'?'':s.group==='state'?'states/':s.group==='large'?'large-text/':s.group+'/';const suffix=s.group==='main'?'':'-'+s.variant.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-').replace(/-$/,'');s.exportPath=out+sub+s.number+'-'+s.id.toLowerCase()+suffix+'.png';fs.mkdirSync(path.dirname(s.exportPath),{recursive:true});requests.push({name:'export',arguments:{document:4,ids:[s.root],scale:2,path:s.exportPath}});}
for(const [key,q] of Object.entries(d.sheets)){q.exportPath=out+'sheets/'+key+'.png';fs.mkdirSync(path.dirname(q.exportPath),{recursive:true});requests.push({name:'export',arguments:{document:4,ids:[q.root],scale:2,path:q.exportPath}});}
const mainPage=snap.pages.find(p=>p.id===d.pages.mainPage);const mainLabels=mainPage.children.filter(n=>n.type==='TEXT'&&n.name.endsWith('/Canvas label')).map(n=>n.id);
requests.push({name:'export',arguments:{document:4,ids:[...d.screens.filter(s=>s.group==='main').map(s=>s.root),...mainLabels],scale:1,path:out+'M2-07-12-six-screen-overview.png'}});
for(const group of ['compact','large','keyboard'])requests.push({name:'export',arguments:{document:4,ids:d.screens.filter(s=>s.group===group).map(s=>s.root),scale:1,path:out+'M2-'+group+'-overview.png'}});
const states=d.screens.filter(s=>s.group==='state');for(let i=0;i<states.length;i+=4)requests.push({name:'export',arguments:{document:4,ids:states.slice(i,i+4).map(s=>s.root),scale:1,path:out+'states/M2-state-row-'+(i/4+1)+'.png'}});
requests.push({name:'save_file',arguments:{document:4,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-07-12-v0.1.figcraft'}});
fs.writeFileSync(dir+'review-request.json',JSON.stringify(requests,null,2));fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(d,null,2));console.log(JSON.stringify({preReviewEdits:cmds.length,exports:requests.length-1,screens:d.screens.length}));
