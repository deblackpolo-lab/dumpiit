import fs from 'node:fs';
const b='design/automation/mobile-m3-25-30-v02/',r=JSON.parse(fs.readFileSync(b+'screen-ids.json')),d=JSON.parse(fs.readFileSync(b+'native-before.json')),commands=[];
r.documentPath='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M3-25-30-v0.2.figcraft';
const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(id,props)=>run('node.set',{ids:[id],props}),desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean),ref=as=>({$ref:as});
const schedules=[['Fri 5 Feb 2027','Fri 12 Feb 2027','Fri 19 Feb 2027','Fri 26 Feb 2027'],['Fri 1 Oct 2027','Fri 8 Oct 2027','Fri 15 Oct 2027','Fri 22 Oct 2027'],['Fri 19 Feb 2027','Fri 26 Feb 2027','Fri 5 Mar 2027','Fri 12 Mar 2027']];
const oldSchedules=[['Fri 4 Dec 2026','Fri 11 Dec 2026','Fri 18 Dec 2026','Fri 25 Dec 2026'],['Fri 1 Jan 2027','Fri 8 Jan 2027','Fri 15 Jan 2027','Fri 22 Jan 2027'],['Fri 15 Jan 2027','Fri 22 Jan 2027','Fri 29 Jan 2027','Fri 5 Feb 2027']];
const returns=[['Mon 8 Feb · 09:00–12:00','Mon 15 Feb · 09:00–12:00','Mon 22 Feb · 09:00–12:00','Mon 1 Mar · 09:00–12:00'],['Mon 4 Oct · 09:00–12:00','Mon 11 Oct · 09:00–12:00','Mon 18 Oct · 09:00–12:00','Mon 25 Oct · 09:00–12:00'],['Mon 22 Feb · 09:00–12:00','Mon 1 Mar · 09:00–12:00','Mon 8 Mar · 09:00–12:00','Mon 15 Mar · 09:00–12:00']];
const oldReturns=[['Mon 7 Dec · 09:00–12:00','Mon 14 Dec · 09:00–12:00','Mon 21 Dec · 09:00–12:00','Mon 28 Dec · 09:00–12:00'],['Mon 4 Jan · 09:00–12:00','Mon 11 Jan · 09:00–12:00','Mon 18 Jan · 09:00–12:00','Mon 25 Jan · 09:00–12:00'],['Mon 18 Jan · 09:00–12:00','Mon 25 Jan · 09:00–12:00','Mon 1 Feb · 09:00–12:00','Mon 8 Feb · 09:00–12:00']];
const shift=(s,mode=0)=>{if(typeof s!=='string')return s;const replacements=[...oldSchedules[mode].map((v,i)=>[v,schedules[mode][i]]),...oldReturns[mode].map((v,i)=>[v,returns[mode][i]])];let out=s;replacements.forEach(([a],i)=>out=out.replaceAll(a,'__M3_DATE_'+i+'__'));replacements.forEach(([,v],i)=>out=out.replaceAll('__M3_DATE_'+i+'__',v));if(mode===0){for(let i=0;i<4;i++)out=out.replaceAll(oldSchedules[0][i].replace(' 2026',''),schedules[0][i].replace(' 2027',''));}return out.replaceAll('Completed · Tue 24 Nov 2026','Waste collected · Tue 24 Nov 2026').replaceAll('4/11/18/25Dec2026','5/12/19/26Feb2027').replaceAll('January first-four','October first-four').replaceAll('January/mid-period','October/mid-February').replaceAll('fifth29','fifth29Oct').replaceAll('15/22/29Jan+5Feb','19/26Feb+5/12Mar');};
const variables=Object.fromEntries(d.variables.variables.map(v=>[v.id,v.name]));
const operators={add:'+',multiply:'*',subtract:'-',equals:'==',notEqual:'!=',greater:'>',less:'<',greaterOrEqual:'>=',and:'&&',or:'||'};
function expression(e){if(e.value){if(e.value.type==='alias')return variables[e.value.value];return JSON.stringify(e.value.value);}if(e.op){const op=e.op.op,args=e.op.args.map(expression);if(op==='not')return '(!'+args[0]+')';if(!operators[op])throw Error('Unsupported expression '+op);return '('+args.join(' '+operators[op]+' ')+')';}throw Error('Unknown expr');}
function modeOf(condition){const op=condition?.op;if(op?.op!=='equals')return null;const a=op.args?.find(x=>x.value?.type==='alias'),n=op.args?.find(x=>x.value?.type==='number');return a?.value.value===r.vars.PlanSchedule?n.value.value:null;}
function fixAction(action,mode=0){
 if(action.type==='setVariable'&&action.variable===r.vars.AmendAction&&action.value==='Confirm change')return{type:'conditional',blocks:[{expression:'m6AmendDifference > 0',actions:[{type:'setVariable',variable:r.vars.AmendAction,value:'Continue to payment'}]},{actions:[{type:'setVariable',variable:r.vars.AmendAction,value:'Confirm change'}]}]};
 const a={...action};if(a.type==='setVariable'){if(a.expr){a.expression=expression(a.expr);delete a.expr;delete a.value;}else a.value=shift(a.value,mode);}
 if(a.type==='conditional')a.blocks=a.blocks.map(block=>{const m=modeOf(block.condition)??mode,b={...block};if(b.condition){b.expression=expression(b.condition);delete b.condition;}b.actions=b.actions.map(x=>fixAction(x,m));return b;});return a;
}
const all=new Map(r.screens.map(s=>[s.root,s]));for(const s of [...r.lowerStudies,...r.focused]){const src=r.screens.find(q=>q.root===s.source);all.set(s.root,{...src,...s,body:s.map[src.body],viewport:s.map[src.viewport],large:src.large});}
const scoped=new Set();for(const s of all.values())for(const n of desc(s.root)){scoped.add(n.id);if(n.type==='text'){const text=shift(n.characters,s.f?.PlanSchedule??0);if(text!==n.characters)set(n.id,{characters:text});}}
for(const n of desc(r.wash.root)){scoped.add(n.id);if(n.type==='text'&&shift(n.characters)!==n.characters)set(n.id,{characters:shift(n.characters)});if(n.type==='instance'&&n.props?.Label&&shift(n.props.Label)!==n.props.Label)run('instance.setProperties',{ids:[n.id],properties:{Label:shift(n.props.Label)}});}
// Reviewer boundary copy must track the same fixture; it remains outside customer UI.
for(const root of [r.gallery.root,r.galleryPlans.root])for(const n of desc(root)){scoped.add(n.id);if(n.type==='text'&&shift(n.characters)!==n.characters)set(n.id,{characters:shift(n.characters)});}
let interactionCount=0;
for(const n of Object.values(d.nodes).filter(n=>n.interactions?.length&&(n.id>=14919||[8987,9035,9052].includes(n.id))))for(const [index,i]of n.interactions.entries()){
 const after=i.actions.map(a=>fixAction(a));
 // Converting expression AST is lossless; update just interactions whose literals/actions change.
 const beforeText=JSON.stringify(i.actions),needs=beforeText.includes('Confirm change')||/Dec 2026|Dec ·|Jan 2027|Jan ·|Completed · Tue 24 Nov/.test(beforeText);
 if(needs){run('proto.interaction.set',{id:n.id,index,actions:after});interactionCount++;}
}
for(const v of d.variables.variables.filter(v=>Object.values(r.vars).includes(v.id))){const old=Object.values(v.values)[0].value;let value=shift(old);if(v.id===r.vars.AmendAction)value='Continue to payment';if(value!==old){run('variable.set',{variable:v.id,value});const key=Object.entries(r.vars).find(([,id])=>id===v.id)?.[0];if(key)r.defaults[key]=value;}}
// Improve payment hierarchy with two related groups, using the same existing text layers.
for(const s of all.values()){
 const nodes=desc(s.root);
 if(s.number==='25'){
  const identity=nodes.find(n=>n.name==='Record identity'),booking=nodes.find(n=>n.name==='Booking reference'),status=nodes.find(n=>n.name==='Payment status'),provider=nodes.find(n=>n.name==='Provider'),date=nodes.find(n=>n.name==='Payment date');
  const existing=d.nodes[identity?.id]?.children??[];
  const actualBooking=booking??d.nodes[existing[0]],actualStatus=status??d.nodes[existing[1]],actualProvider=provider??d.nodes[existing[3]],actualDate=date??d.nodes[existing[4]];
  if(!identity||![actualBooking,actualStatus,actualProvider,actualDate].every(Boolean))throw Error('Missing receipt group '+s.root);
  const alias='m6v02PaymentMeta'+s.root;
  run('node.create',{type:'frame',name:'Payment information',parent:identity.id,index:0,width:d.nodes[identity.id].width,height:1,props:{fill:'none',layout:'vertical',gap:4,sizingH:'fixed',sizingV:'hug'},select:false},alias);
  for(const n of [actualBooking,actualStatus,actualProvider,actualDate])run('node.reparent',{ids:[n.id],parent:ref(alias)});
  set(identity.id,{gap:16});
 }
 if(s.number==='27'){
  const label=s.f.AmendAccepted?'View updated booking':s.f.AmendValid?(s.f.AmendDifference>0?'Continue to payment':'Confirm change'):'Request review';
  const next=s.map?.[r.screens.find(x=>x.root===s.source)?.actions.next]??s.actions.next;run('instance.setProperties',{ids:[next],properties:{Label:label}});
 }
 if(s.number==='29'){
  const bins=nodes.find(n=>n.name==='Plan bin configuration');run('node.reparent',{ids:[bins.id],parent:s.body,index:1});
  set(s.body,{paddingBottom:s.large?80:64,sizingV:'hug'});set(s.viewport,{clip:true,overflow:'vertical'});
 }
}
// Additional focused native scroll studies: all three normal cards, and complete Large on smaller/reflowed phones.
r.binStudies=[];for(const group of ['overview','compact','large']){const s=r.screens.find(s=>s.number==='29'&&s.group===group),as='m6v02Bins'+group;run('edit.duplicate',{ids:[s.root],dx:0,dy:0,map:true},as);const root={$ref:as,field:'ids/0'};run('node.reparent',{ids:[root],parent:r.pages.studies});set(root,{name:'29 / PL-02 · '+group+' complete bin-control viewport',x:(group==='overview'?0:group==='compact'?1:2)*454,y:14200,pluginData:{'dumpit.primary':'false','dumpit.variant':'Static bin-control scroll study'}});r.binStudies.push({as,root,source:s.root,group,number:'29'});}
for(const s of r.screens){if(s.f){for(const k of Object.keys(s.f))s.f[k]=shift(s.f[k],s.f.PlanSchedule??0);if(s.number==='27')s.f.AmendAction=s.f.AmendAccepted?'View updated booking':s.f.AmendValid?(s.f.AmendDifference>0?'Continue to payment':'Confirm change'):'Request review';}}
for(const [i,k]of ['Fri 4 Dec','Fri 11 Dec','Fri 18 Dec','Fri 25 Dec'].entries()){r.wash.actions[schedules[0][i].replace(' 2027','')]=r.wash.actions[k];delete r.wash.actions[k];}
r.fixture={schedules,returns,monthlyPolicy:'Four illustrative configured Fridays; no holiday/availability/billing guarantee',weekly:'Unpublished prototype configuration only; weekly subscriptions remain launch scope; terms unresolved'};
fs.writeFileSync(b+'pending-registry.json',JSON.stringify(r,null,2));fs.writeFileSync(b+'refine-request.json',JSON.stringify({document:r.documentPath,label:'Owner final refinement:25–30 only',commands}));
let chunks=[],chunk=[],size=0;for(const c of commands){const bytes=JSON.stringify(c).length;if(chunk.length&&size+bytes>38000){chunks.push(chunk);chunk=[];size=0;}chunk.push(c);size+=bytes;}if(chunk.length)chunks.push(chunk);
for(let i=0;i<chunks.length;i++)fs.writeFileSync(b+'refine-chunk-'+i+'.json',JSON.stringify({document:r.documentPath,label:'25–30 targeted owner refinement '+(i+1),commands:chunks[i]}));fs.writeFileSync(b+'refine-chunks.json',JSON.stringify(chunks.map((c,i)=>({index:i,commands:c.length,bytes:Buffer.byteLength(JSON.stringify(c))}))));
console.log(JSON.stringify({commands:commands.length,chunks:chunks.length,interactions:interactionCount,newGroups:all.size,fixture:r.fixture}));
