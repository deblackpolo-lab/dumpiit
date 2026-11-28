import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v03/',r=JSON.parse(fs.readFileSync('design/automation/mobile-m2-13-18-v02/screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-before.json'));
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.3.figcraft',commands=[],bars=[],cardMetrics=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),ref=as=>({$ref:as}),set=(id,props)=>run('node.set',{ids:[id],props});
const descend=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(descend)];
const colourKeys={small:'small',medium:'medium',large:'large',pickup:'open-bed-truck',van:'box-truck'},colours={};
for(const[i,key]of Object.keys(colourKeys).entries()){
 const as='colour_'+key;run('node.create',{type:'component',parent:r.pages.components,name:'Booking/Artwork/Colour/'+colourKeys[key],x:220+i*160,y:340,width:140,height:110,props:{fill:'none'},select:false},as);
 run('image.place',{path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/assets/booking-catalogue-color-v1/'+colourKeys[key]+'.png',parent:ref(as),x:0,y:0,width:140,height:110,mode:'fit'},as+'_image');set(ref(as+'_image'),{constraints:{horizontal:'scale',vertical:'scale'}});colours[key]=ref(as);
}
run('variable.create',{collection:r.aliasToId.bk_collection,name:'bkSummaryLabel',type:'string',value:'Subtotal',description:'Display only. No pricing or business rule.'},'summaryLabelVar');
run('variable.create',{collection:r.aliasToId.bk_collection,name:'bkSummaryAmount',type:'string',value:'GH₵20',description:'Display of existing calculated total; no pricing changes.'},'summaryAmountVar');
r.vars.SummaryLabel=ref('summaryLabelVar');r.vars.SummaryAmount=ref('summaryAmountVar');
function summary(f){return{SummaryLabel:f.Funding===1?(f.Total===0?'Collection':'Extras'):'Subtotal',SummaryAmount:f.Funding===1&&f.Total===0?'Covered':'GH₵'+f.Total};}
for(const f of [r.defaults,...r.screens.map(s=>s.f),...r.sheets.map(s=>s.f),...r.overviews.map(s=>s.fixture)])Object.assign(f,summary(f));
const screens=[...r.screens,...r.overviews.map(s=>({...s,number:String(s.number),group:'overview',large:false,compact:false,live:false,f:s.fixture}))];
const owned=new Set([...screens,...r.sheets].flatMap(s=>descend(s.root).map(n=>n.id)));
for(const n of Object.values(d.nodes).filter(n=>owned.has(n.id)&&n.type==='instance')){const key=Object.keys(colourKeys).find(k=>r.components[k]===n.component);if(key)run('instance.swap',{ids:[n.id],component:colours[key]});}
for(const s of screens){
 const root=d.nodes[s.root],children=root.children.map(id=>d.nodes[id]),c=root.width-2*(s.compact?20:24),g=s.compact?20:24,h=root.height;
 const heading=children.find(n=>n.name==='Heading'),context=children.find(n=>n.name==='Location and service'),viewport=children.find(n=>n.name==='Scrollable content'),body=d.nodes[viewport.children[0]],feedback=children.find(n=>n.name==='Selection feedback'),amount=children.find(n=>n.name==='Draft amount');
 s.viewport=viewport.id;s.body=body.id;
 set(heading.id,{y:104,fontSize:s.large?32:28,lineHeight:s.large?44:36});
 set(context.id,{y:s.large?156:148,fontSize:s.large?14:12,lineHeight:s.large?20:16,fill:'#A3A3A3',textAutoResize:'height'});
 const viewY=s.large?216:208,viewEnd=h-(s.large?260:228);set(viewport.id,{y:viewY,height:viewEnd-viewY});set(body.id,{y:0,gap:s.number==='17'?8:12});
 set(feedback.id,{y:h-(s.large?244:212),height:s.large?68:36,fontSize:s.large?16:14,lineHeight:s.large?22:18,textAutoResize:'height'});
 for(const next of children.filter(n=>n.name==='Continue'&&n.type==='instance'))set(next.id,{y:h-92,height:56});
 const as='summaryBar'+s.root;run('node.create',{type:'frame',parent:s.root,name:'Booking / Subtotal summary',x:g,y:h-164,width:c,height:60,props:{fill:'#191919',stroke:'#424242',strokeWeight:1,cornerRadius:16,visible:s.live?true:!!s.f.HasLoad},select:false},as);
 if(s.live)run('variable.bind',{ids:[ref(as)],field:'visible',variable:r.vars.HasLoad});
 const labelAs=as+'_label';run('node.create',{type:'text',parent:ref(as),name:'Summary label',x:16,y:20,width:108,height:20,text:s.f.SummaryLabel,props:{fontFamily:'Poppins',fontStyle:'Medium',fontSize:14,lineHeight:20,fill:'#B9B9B9'},select:false},labelAs);
 if(s.live)run('variable.bind',{ids:[ref(labelAs)],field:'characters',variable:r.vars.SummaryLabel});
 run('node.reparent',{ids:[amount.id],parent:ref(as)});set(amount.id,{x:132,y:14,width:c-148,height:32,fontSize:s.large?24:22,lineHeight:32,textAlign:'right',name:'Summary amount'});
 if(s.live)run('variable.bind',{ids:[amount.id],field:'characters',variable:r.vars.SummaryAmount});else set(amount.id,{characters:s.f.SummaryAmount});
 bars.push({root:s.root,number:s.number,group:s.group,large:s.large,bar:as,label:labelAs,amount:amount.id,viewport:viewport.id,body:body.id,c,h});
 for(const n of descend(s.root).filter(n=>n.name==='Ownership'))set(n.id,{characters:'',visible:false});
 if(s.number==='14')for(const row of body.children.map(id=>d.nodes[id]).filter(n=>n.type==='frame'&&n.children?.some(id=>/ indicator$/.test(d.nodes[id].name)))){
  const kids=row.children.map(id=>d.nodes[id]),hasDetail=kids.some(n=>n.name.endsWith(' detail'));
  set(row.id,{height:s.large?(hasDetail?100:88):(hasDetail?80:64),stroke:'#424242'});
  for(const n of kids){if(n.name.endsWith(' label'))set(n.id,{y:hasDetail?16:20});if(n.name.endsWith(' detail'))set(n.id,{y:s.large?56:44});}
 }
}
// Product row geometry is shared across bin collection, washing and replacement scenes.
for(const s of [...screens,...r.sheets]){
 const c=d.nodes[s.root].width-2*(s.compact?20:24),large=!!s.large;
 for(const row of descend(s.root).filter(n=>n.type==='frame'&&n.children?.some(id=>{const q=d.nodes[id];return q.type==='instance'&&['small','medium','large'].some(k=>r.components[k]===q.component);}))) {
  const kids=row.children.map(id=>d.nodes[id]),yStepper=large?104:88,stepH=large?52:44;
  set(row.id,{height:large?172:148,stroke:'#424242',cornerRadius:16});
  for(const n of kids){
   if(n.type==='instance'&&['small','medium','large'].some(k=>r.components[k]===n.component))set(n.id,{x:16,y:large?34:22,width:88,height:104});
   else if(n.name.endsWith(' label'))set(n.id,{x:120,y:large?20:16,width:c-136,fontSize:large?20:16,lineHeight:large?28:24});
   else if(n.name.endsWith(' charge')){const price=n.characters.match(/GH₵\s*(\d+)\s*\/\s*bin/);set(n.id,{x:120,y:large?56:46,width:c-136,fontSize:large?18:16,lineHeight:large?26:24,...price?{characters:'GH₵'+price[1]+' / bin'}:{}});}
   else if(n.type==='instance'&&[r.components.stepper,r.components.largeStepper].includes(n.component))set(n.id,{x:120,y:yStepper,width:148,height:stepH});
   else if(n.name.startsWith('Decrease '))set(n.id,{x:120,y:yStepper,width:44,height:stepH});
   else if(n.name.startsWith('Increase '))set(n.id,{x:224,y:yStepper,width:44,height:stepH});
  }
  cardMetrics.push({root:s.root,row:row.id,height:large?172:148,priceY:large?56:46,priceLine:large?26:24,stepperY:yStepper,stepperHeight:stepH,verticalPriceGap:yStepper-(large?56+26:46+24)});
 }
 if(s.number==='15')for(const row of descend(s.root).filter(n=>n.type==='frame'&&n.children?.some(id=>{const q=d.nodes[id];return q.type==='instance'&&[r.components.pickup,r.components.van].includes(q.component);}))) {
  set(row.id,{height:large?184:160,stroke:'#424242',cornerRadius:16});
  for(const n of row.children.map(id=>d.nodes[id])){
   if(n.type==='instance'&&[r.components.pickup,r.components.van].includes(n.component))set(n.id,{x:16,y:large?40:28,width:104,height:104});
   else if(n.name.endsWith(' label'))set(n.id,{x:136,y:large?20:24,width:c-196,fontSize:large?20:16,lineHeight:large?28:24,textAutoResize:'height'});
   else if(n.name.endsWith(' detail'))set(n.id,{x:136,y:large?88:60,width:c-196,height:large?52:40,fontSize:large?18:14,lineHeight:large?26:20,textAutoResize:'height'});
   else if(n.name.endsWith(' indicator'))set(n.id,{x:c-40,y:24});else if(n.name.endsWith(' selected'))set(n.id,{x:c-34,y:30});
  }
 }
}
// Add display-only label/value updates after the existing calculated PriceText assignment.
const q=JSON.parse(fs.readFileSync('design/automation/mobile-m2-13-18-v02/revise-request.json')).arguments.commands;
const value=(variable,value)=>({type:'setVariable',variable,value}),money={type:'setVariable',variable:r.vars.SummaryAmount,expression:"'GH₵' + bkTotal"};
const display=()=>({type:'conditional',blocks:[{expression:'bkFunding == 1 && bkTotal == 0',actions:[value(r.vars.SummaryLabel,'Collection'),value(r.vars.SummaryAmount,'Covered')]},{expression:'bkFunding == 1',actions:[value(r.vars.SummaryLabel,'Extras'),money]},{actions:[value(r.vars.SummaryLabel,'Subtotal'),money]}]});
function append(actions){return actions.flatMap(action=>{const a=structuredClone(action);if(a.blocks)for(const b of a.blocks)b.actions=append(b.actions);return a.type==='setVariable'&&a.variable===r.vars.PriceText?[a,display()]:[a];});}
for(const cmd of q.filter(c=>c.command==='proto.interaction.set'))run('proto.interaction.set',{...cmd.params,actions:append(cmd.params.actions)});
r.colourComponents=colours;r.summaryBars=bars;
fs.writeFileSync(dir+'screen-ids-pending.json',JSON.stringify(r,null,2));fs.writeFileSync(dir+'layout-plan.json',JSON.stringify({bars,cardMetrics,metrics:{normalCard:148,enlargedCard:172,priceToStepperNormal:18,priceToStepperLarge:22,cardTextX:120,cardPadding:16,summaryHeight:60,summaryToContinueGap:12},scope:'13–18 + BK07; no later screens; no pricing or eligibility changes'},null,2));
fs.writeFileSync(dir+'layout-request.json',JSON.stringify({name:'batch',arguments:{document:file,label:'Owner layout refinement · product hierarchy, quiet context and subtotal bars',commands}},null,2));console.log(JSON.stringify({commands:commands.length,summaryBars:bars.length,productCards:cardMetrics.length}));
