import fs from 'node:fs';import path from 'node:path';const dir='design/automation/mobile-m2-13-18/';
const d=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),req=JSON.parse(fs.readFileSync(dir+'flows-request.json')),out=JSON.parse(JSON.parse(fs.readFileSync(dir+'flows-results.json'))[0].content[0].text);const extra={};req.arguments.commands.forEach((q,i)=>{if(q.as)extra[q.as]=out[i]?.id;});
const plan=JSON.parse(fs.readFileSync(dir+'flow-plan.json'));for(const[k,v]of Object.entries(plan.vars))d.vars[k]=typeof v==='object'?extra[v.$ref]:v;d.extraIds=extra;
const base='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M2-13-18-v0.1/',native='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.1.figcraft';const calls=[];
function values(f){const commands=[];for(const[k,v]of Object.entries(f))if(d.vars[k]&&['string','number','boolean'].includes(typeof v))commands.push({command:'variable.set',params:{variable:d.vars[k],value:v}});for(const[k,ok]of [['Pickup',f.PickupCompatible],['Box',f.BoxCompatible]]){if(ok!==undefined){commands.push({command:'variable.set',params:{variable:d.vars[k+'Opacity'],value:ok?100:42}},{command:'variable.set',params:{variable:d.vars[k+'Detail'],value:ok?(k==='Pickup'?'Included transport':'Upgrade · +GH₵ 24'):'Unavailable for this load'}});}}return {name:'batch',arguments:{document:6,label:'Review fixture display values',commands}};}
function exp(q,folder,scale=2){q.exportPath=base+folder+q.number.toLowerCase()+'-'+q.id.toLowerCase()+(q.group==='main'?'':'-'+q.variant.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-').replace(/-$/,''))+'.png';fs.mkdirSync(path.dirname(q.exportPath),{recursive:true});calls.push({name:'export',arguments:{document:6,ids:[q.root],scale,path:q.exportPath}});}
calls.push(values({...d.defaults,NoTemp:true}));
for(const s of d.screens.filter(s=>!(s.live&&(s.number==='18'||s===d.state.loose)))){exp(s,s.group==='main'?'':s.group==='state'?'states/':s.group==='large'?'large-text/':'compact/');}
const ret=d.state['18_selected-return'].f;calls.push(values(ret));exp(d.state.main18,'');for(const q of d.sheets)exp(q,'sheets/');
calls.push(values(d.state['13_loose-only'].f));exp(d.state.loose,'states/');
calls.push(values({...d.defaults,NoTemp:true}));
const allMain=d.screens.filter(s=>s.group==='main').map(s=>s.root);const labels=d.nodes.filter(q=>q.parent===d.pages.main&&q.name==='Canvas label').map(q=>q.id);
// Overview deliberately depicts the locally useful return stage, without preselecting washing in 17.
calls.push(values(ret));calls.push({name:'export',arguments:{document:6,ids:[...allMain,...labels],scale:1,path:base+'M2-13-18-six-screen-overview.png'}});
for(const group of ['compact','large'])calls.push({name:'export',arguments:{document:6,ids:d.screens.filter(s=>s.group===group).map(s=>s.root),scale:1,path:base+'M2-'+group+'-overview.png'}});
calls.push({name:'export',arguments:{document:6,ids:[d.boundary],scale:1,path:base+'19-review-boundary.png'}});
calls.push(values({...d.defaults,NoTemp:true}));calls.push({name:'save_file',arguments:{document:6,path:native}},{name:'inspect_document',arguments:{document:6,depth:9,allPages:true,fields:['id','name','type','x','y','width','height','characters','visible','interactions'],maxBytes:11000000}});
fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(d,null,2));fs.writeFileSync(dir+'export-request.json',JSON.stringify(calls,null,2));console.log(JSON.stringify({exports:calls.filter(q=>q.name==='export').length,calls:calls.length,mains:allMain}));
