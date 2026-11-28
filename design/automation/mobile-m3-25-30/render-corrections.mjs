import fs from 'node:fs';
import {fixture} from './model.mjs';
const b='design/automation/mobile-m3-25-30/',r=JSON.parse(fs.readFileSync(b+'screen-ids.json')),d=JSON.parse(fs.readFileSync(b+'native-first-render.json')),commands=[],aliases=[];
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean),ref=as=>({$ref:as});
const all=new Map(r.screens.map(s=>[s.root,s]));for(const s of [...r.lowerStudies,...r.focused]){const src=r.screens.find(q=>q.root===s.source);all.set(s.root,{...src,...s,body:s.map[src.body],viewport:s.map[src.viewport],large:src.large});}
for(const s of all.values()){
 const nodes=desc(s.root),w=d.nodes[s.body].width;
 if(s.number==='28'){
  const weekly=nodes.find(n=>n.name==='Weekly comparison');if(weekly){for(const n of desc(weekly.id)){if(n.name==='Service price')set(n.id,{characters:'Unavailable',fontSize:s.large?18:14,lineHeight:s.large?26:20});if(n.name==='Package summary')set(n.id,{characters:'Package not published'});}}
  for(const n of nodes.filter(n=>n.type==='text'&&/^(Home|Bookings|Plans|Account) label$/.test(n.name)))set(n.id,{textAlign:'center'});
 }
 if(s.number==='26'){
  for(const n of nodes.filter(n=>n.name==='Stage label')){if(n.characters==='Waste collection completed')set(n.id,{characters:'Waste collection'});if(n.characters==='Washing pending')set(n.id,{characters:'Queued for washing'});}
  const second=nodes.find(n=>n.name==='Second original bin');if(second)run('node.reparent',{ids:[second.id],parent:s.body,index:2});
  if([6,7].includes(s.f.WashMode)){
   const f=fixture(s.input);for(const [name,key]of [['Current washing state','WashHeadline'],['Original custody','WashCustody']])set(nodes.find(n=>n.name===name).id,{characters:f[key]});
   const steps=nodes.find(n=>n.name==='Recorded service stages');for(const [i,id]of d.nodes[steps.id].children.entries()){const row=desc(id),state=row.find(n=>n.name==='Stage state'),marker=row.find(n=>n.name==='Current stage marker');if(state)set(state.id,{characters:f['WashStep'+i]});if(marker)set(marker.id,{visible:f['WashCurrent'+i]});}s.f={...s.f,...f};
  }
 }
 if(s.number==='27'){
  const proposed=nodes.find(n=>n.name==='Proposed booking'),title=nodes.find(n=>n.name==='Change state'),bins=nodes.find(n=>n.name==='Proposed bins'),dateAction=nodes.find(n=>n.type==='instance'&&n.name==='Change collection date'),retained=nodes.find(n=>n.name==='Retained washing and return'),as='m6ProposedHeading'+s.root;
  const originalHeading=nodes.find(n=>n.name==='Current booking'&&n.type==='text');if(originalHeading)set(originalHeading.id,{characters:'Original booking'});
  run('node.create',{type:'frame',parent:proposed.id,index:0,name:'Proposed change heading',width:w,height:s.large?56:48,props:{fill:'none',sizingH:'fill',sizingV:'fixed'},select:false},as);
  run('node.reparent',{ids:[title.id],parent:ref(as)});set(title.id,{x:0,y:s.large?14:12,width:w-(s.large?136:112)});
  run('node.reparent',{ids:[dateAction.id],parent:ref(as)});set(dateAction.id,{x:w-(s.large?128:104),y:0,width:s.large?128:104,height:s.large?56:48,sizingH:'fixed',sizingV:'fixed'});run('instance.setProperties',{ids:[dateAction.id],properties:{Label:'Change date'}});
  set(bins.id,{visible:false});if(!s.large)set(retained.id,{characters:'Washing: 1 medium · no replacement\nReturn: Mon 30 Nov · 09:00–12:00'});
  const prices=nodes.find(n=>n.name==='Amendment price comparison');for(const n of desc(prices.id).filter(n=>n.type==='frame'&&n.name.endsWith(' row')))set(n.id,{height:s.large?40:32});
 }
}
// Explicit default selection, quoted temporary fee, and non-redundant payment status.
const collection=d.variables.variables.find(v=>v.id===r.vars.PlanTemporary).collection;
for(const [key,value]of [['NoPlanTemporary',true],['TemporaryOptionLabel','Temporary replacements'],['ShowPayStatus',false]]){const as='m6CorrectionVar'+key;run('variable.create',{collection,name:'m6'+key,type:typeof value==='boolean'?'boolean':'string',value,description:'Derived prototype display state only; no commercial/provider effect.'},as);r.vars[key]=ref(as);r.defaults[key]=value;aliases.push(as);}
const noTemp=r.wash.actions['No temporary replacement'];run('edit.duplicate',{ids:[noTemp],dx:0,dy:0,map:true},'m6NoTemporarySelected');const noTempSelected={$ref:'m6NoTemporarySelected',field:'ids/0'};set(noTempSelected,{fill:r.C.Text,stroke:null});for(const t of desc(noTemp).filter(n=>n.type==='text'))set({$ref:'m6NoTemporarySelected',field:'map/'+t.id},{fill:r.C.Canvas});run('variable.bind',{ids:[noTempSelected],field:'visible',variable:r.vars.NoPlanTemporary});r.wash.actions.selectedNoTemporary=noTempSelected;
for(const id of [r.wash.actions['Temporary replacements'],r.wash.actions.selectedTemporary])run('variable.bind',{ids:[id],field:'componentProperties/Label',variable:r.vars.TemporaryOptionLabel});
run('variable.bind',{ids:[r.wash.actions['Temporary replacements']],field:'visible',variable:r.vars.HasPlanWashing});
const payStatus=desc(r.paySheet.root).find(n=>n.name==='Payment state');run('variable.bind',{ids:[payStatus.id],field:'visible',variable:r.vars.ShowPayStatus});
const primaryIds=[r.paySheet.actions['Continue with Paystack'],r.wash.actions['Apply choices'],r.planResult.actions['View payment record'],r.amendResult.actions['View updated booking']];
for(const id of primaryIds){set(id,{fill:r.C.Text,stroke:null});for(const t of desc(id).filter(n=>n.type==='text'))set(t.id,{fill:r.C.Canvas,fontStyle:'SemiBold'});}
const secondary=r.paySheet.actions['Review selections'];set(secondary,{fill:null,stroke:null});
set(r.weekly.actions['Package not published'],{visible:false});run('node.create',{type:'text',parent:r.weekly.root,name:'Weekly publication status',x:24,y:100,width:342,height:24,text:'Package not published',props:{fontFamily:'Poppins',fontSize:16,lineHeight:24,fill:r.C.Text,textAutoResize:'height'},select:false});
for(const s of r.screens.filter(s=>s.number==='28'&&s.f.CatalogueUnavailable)){const monthly=desc(s.root).find(n=>n.name==='Monthly comparison');for(const n of desc(monthly.id)){if(n.name==='Service price')set(n.id,{characters:'Unavailable',fontSize:s.large?18:14});if(n.name==='Package summary')set(n.id,{characters:'4 collections · package not published'});}}
// Correct the first original's own history in multi-bin outcomes; the second stays separate.
const byVariable=Object.fromEntries(Object.entries(r.vars).map(([key,id])=>[id,key]));
function modeFromCondition(condition){const op=condition?.op;if(op?.op!=='equals')return null;const a=op.args??[];const alias=a.find(x=>x.value?.type==='alias'),number=a.find(x=>x.value?.type==='number');return alias?.value?.value===r.vars.WashMode&&[6,7].includes(number?.value?.value)?number.value.value:null;}
for(const n of Object.values(d.nodes).filter(n=>n.interactions?.length))for(let index=0;index<n.interactions.length;index++){
 function walk(actions,prefix=[],mode=null){actions.forEach((action,i)=>{const path=[...prefix,i];if(action.type==='setVariable'&&mode!==null&&byVariable[action.variable]){const key=byVariable[action.variable],value=fixture({WashMode:mode})[key];if(value!==undefined&&action.value!==value&&!action.expr)run('proto.action.set',{id:n.id,index,path,action:{type:'setVariable',variable:action.variable,value}});}if(action.type==='conditional')action.blocks.forEach((block,j)=>walk(block.actions,[...path,j],modeFromCondition(block.condition)??mode));});}
 walk(n.interactions[index].actions??[]);
}
for(const n of Object.values(d.nodes).filter(n=>n.id>=14919&&n.interactions?.length))for(let index=0;index<n.interactions.length;index++){
 if(n.interactions[index].trigger?.type!=='onClick')continue;
 for(const [key,expression]of [['NoPlanTemporary','!m6PlanTemporary'],['TemporaryOptionLabel',"'Temporary replacements · +GH₵' + (m6PlanWashCount * (5 * m6PlanSmall + 8 * m6PlanMedium + 12 * m6PlanLarge))"],['ShowPayStatus','m6PayState > 0']])run('proto.action.add',{id:n.id,index,action:{type:'setVariable',variable:r.vars[key],expression}});
}
// A tall configuration review makes every reused bin card inspectable in one artifact.
const source=r.screens.find(s=>s.number==='29'&&s.group==='overview');run('edit.duplicate',{ids:[source.root],dx:0,dy:0,map:true},'m6ConfigureFull');const newRoot={$ref:'m6ConfigureFull',field:'ids/0'};run('node.reparent',{ids:[newRoot],parent:r.pages.studies});set(newRoot,{x:908,y:10700,name:'29 / PL-02 · complete configuration audit',pluginData:{'dumpit.primary':'false','dumpit.variant':'Full-scroll configuration review'}});r.focused.push({as:'m6ConfigureFull',root:newRoot,source:source.root,name:'29-plan-configuration-full',number:'29',id:'PL-02'});
fs.writeFileSync(b+'correction-ids-pending.json',JSON.stringify(r,null,2));fs.writeFileSync(b+'render-corrections-request.json',JSON.stringify({document:r.documentPath,label:'Resolve actual render hierarchy, selection and alignment issues',commands}));console.log({commands:commands.length,newVariables:aliases.length});
