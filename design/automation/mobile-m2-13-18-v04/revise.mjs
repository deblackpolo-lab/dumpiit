import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v04/',r=JSON.parse(fs.readFileSync('design/automation/mobile-m2-13-18-v03/screen-ids.json')),d=JSON.parse(fs.readFileSync(dir+'native-before.json'));
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.4.figcraft',commands=[],metrics=[],presets=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),ref=as=>({$ref:as});
const desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
const loc=f=>f.Location===2?'Shop · Spintex / Baatsona\nMensah Stores':'Home · Spintex / Baatsona';
for(const [key,name,value] of [['LocationContext','bkLocationContext',loc(r.defaults)],['CompactContentHeight','bkCompactContentHeight',305],['EnlargedContentHeight','bkEnlargedContentHeight',474]]){const as='display_'+key;run('variable.create',{collection:r.aliasToId.bk_collection,name,type:typeof value==='string'?'string':'number',value,description:'Display only: retained location or size-specific scroll viewport. Funding, numeric pricing and eligibility unchanged.'},as);r.vars[key]=ref(as);r.defaults[key]=value;}
r.defaults.ContentHeight=482;
const scenes=[...r.screens,...r.overviews.map(s=>({...s,group:'overview',f:s.fixture})),{root:r.normalLower13.root,number:'13',group:'normalLower',f:r.overviews.find(s=>s.number==='13').fixture,lowerStudy:true}];
const compact13=r.screens.find(s=>s.number==='13'&&s.group==='compact'&&!s.lowerStudy),large13=r.screens.find(s=>s.number==='13'&&s.group==='large'&&!s.lowerStudy);
r.quantityPlaybackStudies=[compact13.root,large13.root];
for(const s of scenes){
 const root=d.nodes[s.root],children=root.children.map(id=>d.nodes[id]),context=children.find(n=>n.name==='Location and service'),viewport=children.find(n=>n.name==='Scrollable content'),body=d.nodes[viewport.children[0]],hasFeedback=!!s.f.Feedback;
 const large=!!s.large,h=root.height,y=large?192:184,height=h-(hasFeedback?(large?260:228):178)-y;
 Object.assign(s.f,{LocationContext:loc(s.f),ContentHeight:hasFeedback?432:482,CompactContentHeight:hasFeedback?255:305,EnlargedContentHeight:hasFeedback?392:474});
 set(context.id,{name:'Selected pickup location'});
 if(s.live)run('variable.bind',{ids:[context.id],field:'characters',variable:r.vars.LocationContext});else set(context.id,{characters:s.f.LocationContext});
 set(viewport.id,{y,overflow:'vertical',clip:true,...s.live?{}:{height}});
 let bodyHeight=body.height;
 if(s.number==='13'){set(body.id,{paddingBottom:24,clip:false});bodyHeight+=24;}
 if(s.lowerStudy)set(body.id,{y:-Math.max(0,bodyHeight-height)});else set(body.id,{y:0});
 metrics.push({root:s.root,number:s.number,group:s.group,viewport:viewport.id,body:body.id,viewportY:y,viewportHeight:s.live?482:height,bodyHeight,bottomPadding:s.number==='13'?24:body.layout?.padding?.[2]??0,footerY:h-164,viewportToFooterGap:hasFeedback?null:14,lower:!!s.lowerStudy});
 if(s.number==='17'){
  const binCount=s.f.Small+s.f.Medium+s.f.Large,washCount=s.f.WashS+s.f.WashM+s.f.WashL;
  s.f.NoWashing=washCount===0;s.f.AllWashing=binCount>0&&s.f.WashS===s.f.Small&&s.f.WashM===s.f.Medium&&s.f.WashL===s.f.Large;
  const none=desc(s.root).find(n=>n.name==='No washing'&&n.type==='instance'),all=desc(s.root).find(n=>n.name==='All eligible bins'&&n.type==='instance'),neutral=desc(s.root).find(n=>n.name==='No washing when paid washing selected');
  if(!s.live){
   const style=(n,selected)=>{set(n.id,{fill:selected?'#F6F6F6':'#191919',stroke:selected?'none':'#6F6F6F'});for(const child of n.children??[])if(d.nodes[child]?.type==='text')set(child,{fill:selected?'#070707':'#F6F6F6'});};
   style(none,s.f.NoWashing);style(all,s.f.AllWashing);set(none.id,{visible:neutral?s.f.NoWashing:true});if(neutral)set(neutral.id,{visible:!s.f.NoWashing});
  }
  presets.push({root:s.root,none:none.id,all:all.id,eligible:binCount,selected:washCount,noWashing:s.f.NoWashing,allWashing:s.f.AllWashing,live:!!s.live});
 }
 if(s.number==='15')for(const row of desc(s.root).filter(n=>n.type==='frame'&&n.children?.some(id=>{const q=d.nodes[id];return q.type==='instance'&&[r.colourComponents.pickup,r.colourComponents.van].includes(q.component);}))) {
  set(row.id,{height:large?176:144});
  for(const n of row.children.map(id=>d.nodes[id])){
   if(n.type==='instance'&&[r.colourComponents.pickup,r.colourComponents.van].includes(n.component))set(n.id,{x:12,y:large?38:22,width:128,height:128*110/140});
   else if(n.name.endsWith(' label'))set(n.id,{x:148,y:large?20:24,width:row.width-200,textAutoResize:'height'});
   else if(n.name.endsWith(' detail'))set(n.id,{x:148,y:large?88:60,width:row.width-164,textAutoResize:'height'});
   else if(n.name.endsWith(' indicator'))set(n.id,{x:row.width-40,y:24});else if(n.name.endsWith(' selected'))set(n.id,{x:row.width-34,y:30});
  }
 }
}
// Existing funding/context state remains intact. The new header uses location only.
const source=JSON.parse(fs.readFileSync('design/automation/mobile-m2-13-18-v03/refine-request.json')).arguments.commands;
function resolve(x){if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref)return r.layoutAliases[x.$ref];return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return x;}
const locationAction=()=>({type:'conditional',blocks:[{expression:'bkLocation == 2',actions:[{type:'setVariable',variable:r.vars.LocationContext,value:'Shop · Spintex / Baatsona\nMensah Stores'}]},{actions:[{type:'setVariable',variable:r.vars.LocationContext,value:'Home · Spintex / Baatsona'}]}]});
const smallViewport=(variable,yes,no)=>({type:'conditional',blocks:[{expression:"bkFeedback == ''",actions:[{type:'setVariable',variable,value:yes}]},{actions:[{type:'setVariable',variable,value:no}]}]});
function append(list){return list.flatMap(action=>{const a=structuredClone(action);if(a.blocks)for(const block of a.blocks)block.actions=append(block.actions);if(a.type==='setVariable'&&a.variable===r.vars.ContentHeight){a.value=a.value===458?482:a.value===408?432:a.value;}if(a.type==='setVariable'&&a.variable===r.vars.Context)return[a,locationAction()];if(a.type==='setVariable'&&a.variable===r.vars.Feedback)return[a,smallViewport(r.vars.CompactContentHeight,305,255),smallViewport(r.vars.EnlargedContentHeight,474,392)];return[a];});}
const actionMap=new Map();
for(const cmd of source.filter(c=>c.command==='proto.interaction.set')){const p=resolve(cmd.params);p.actions=append(p.actions);actionMap.set(p.id,p);run('proto.interaction.set',p);}
// The selected All preset is a shared Primary instance using the existing bool and action.
const live17=r.screens.find(s=>s.number==='17'&&s.live),all=d.nodes[live17.actions.all];
run('instance.create',{component:394,parent:all.parent,x:all.transform[4],y:0},'allSelected');set(ref('allSelected'),{name:'All bins · selected',width:all.width,height:48});run('instance.setProperties',{ids:[ref('allSelected')],properties:{Label:'All bins'}});run('variable.bind',{ids:[ref('allSelected')],field:'visible',variable:r.vars.AllWashing});run('proto.interaction.add',{id:ref('allSelected'),trigger:{type:'onClick'},actions:actionMap.get(all.id).actions,transition:{type:'dissolve'},durationMs:120});
r.selectedAllPreset=ref('allSelected');
// Reuse two existing size studies for actual quantity/scroll playback, not extra main screens.
for(const s of [compact13,large13]){
 s.quantityPlayback=true;
 const nodes=desc(s.root),context=nodes.find(n=>n.name==='Location and service'),bar=r.summaryBars.find(m=>m.root===s.root);
 run('variable.bind',{ids:[context.id],field:'characters',variable:r.vars.LocationContext});run('variable.bind',{ids:[s.viewport],field:'height',variable:s.large?r.vars.EnlargedContentHeight:r.vars.CompactContentHeight});
 run('variable.bind',{ids:[bar.amount],field:'characters',variable:r.vars.SummaryAmount});run('variable.bind',{ids:[bar.label],field:'characters',variable:r.vars.SummaryLabel});run('variable.bind',{ids:[bar.bar],field:'visible',variable:r.vars.HasLoad});
 const feedback=nodes.find(n=>n.name==='Selection feedback');run('variable.bind',{ids:[feedback.id],field:'characters',variable:r.vars.Feedback});
 for(const key of ['Small','Medium','Large']){
  const row=nodes.find(n=>n.type==='frame'&&n.name===key+' collection'),step=row.children.map(id=>d.nodes[id]).find(n=>n.type==='instance'&&[4868,7784].includes(n.component));
  run('variable.bind',{ids:[step.id],field:'componentProperties/Count',variable:r.vars[key+'T']});
  for(const op of ['Minus','Plus']){const source=r.state.main13.actions[key+op],target=s.actions[key+op];run('proto.interaction.add',{id:target,trigger:{type:'onClick'},actions:actionMap.get(source).actions,transition:{type:'dissolve'},durationMs:120});}
 }
}
for(const [key,value]of Object.entries(r.defaults))if(['ContentHeight','LocationContext','CompactContentHeight','EnlargedContentHeight'].includes(key))run('variable.set',{variable:r.vars[key],value});
fs.writeFileSync(dir+'screen-ids-pending.json',JSON.stringify(r,null,2));fs.writeFileSync(dir+'layout-metrics.json',JSON.stringify({metrics,presets,quantityPlaybackStudies:r.quantityPlaybackStudies,mechanicalScope:'Native FigCraft source geometry and bindings. Web/CSS detector not applicable; no app-runtime claims.'},null,2));
fs.writeFileSync(dir+'revise-request.json',JSON.stringify({name:'batch',arguments:{document:file,label:'Owner final layout refinement · scroll insets, all-bin state, quiet context and vehicle balance',commands}},null,2));
console.log({commands:commands.length,scenes:scenes.length,presets:presets.length});
