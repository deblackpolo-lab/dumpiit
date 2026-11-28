import fs from 'node:fs';
const dir='design/automation/mobile-m2-13-18-v02/',oldDir='design/automation/mobile-m2-13-18/';
const doc=JSON.parse(fs.readFileSync(dir+'native-before.json')),r=JSON.parse(fs.readFileSync(oldDir+'screen-ids.json'));
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-13-18-v0.2.figcraft';
const commands=[];const run=(command,params,as)=>commands.push({command,params,...as?{as}:{}}),set=(ids,props)=>run('node.set',{ids:Array.isArray(ids)?ids:[ids],props});
const descendants=id=>[doc.nodes[id],...(doc.nodes[id]?.children??[]).flatMap(descendants)];
const copy=text=>text.replaceAll('Draft subtotal','Subtotal').replaceAll('Box vehicle','Box truck').replaceAll('Pickup no longer fits. Choose compatible transport.',"Open-bed truck doesn't fit. Choose another.").replace(/\bPickup\b/g, 'Open-bed truck');
const roots=[...r.screens,...r.sheets,...r.overviews];const ownedIds=new Set(roots.flatMap(s=>descendants(s.root).map(n=>n.id)));
const hidden=[];
for(const id of ownedIds){const n=doc.nodes[id];if(n.type!=='text')continue;let text=copy(n.characters??'');
 if(n.name==='Ownership')text='Company-owned bins · collection only.';
 if(n.name==='Washing explanation'||text==='Selected bins are taken for washing.\nThe same original bins are returned.')text='Selected original bins are taken away, washed and returned.';
 if(n.name==='Small charge'&&n.characters==='GH₵ 12 / bin')text='Collection · GH₵12/bin';
 if(n.name==='Medium charge'&&n.characters==='GH₵ 20 / bin')text='Collection · GH₵20/bin';
 if(n.name==='Large charge'&&n.characters==='GH₵ 32 / bin')text='Collection · GH₵32/bin';
 if(text!==n.characters)set(id,{characters:text});
 if(['Return capacity','Selected appointment'].includes(n.name)){set(id,{visible:false});hidden.push(id);}
}
// The executable interactions are retained. Only approved display copy changes.
const original=JSON.parse(fs.readFileSync(oldDir+'flows-request.json')).arguments.commands;
const results=JSON.parse(JSON.parse(fs.readFileSync(oldDir+'flows-results.json'))[0].content[0].text);
const aliases=Object.fromEntries(original.flatMap((c,i)=>c.as?[[c.as,results[i]]]:[]));
function resolve(x){if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref){let value=aliases[x.$ref];if(x.field)for(const part of x.field.split('/'))value=value[part];else value=value.id;return value;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return typeof x==='string'?copy(x):x;}
let interactionCount=0;
for(const q of original.filter(q=>q.command==='proto.interaction.add')){const p=resolve(q.params);if(JSON.stringify(p).includes('$ref'))throw Error('Unresolved interaction reference');run('proto.interaction.set',{id:p.id,index:0,actions:p.actions,trigger:p.trigger});interactionCount++;}
for(const v of doc.variables.variables.filter(v=>v.collection===r.aliasToId.bk_collection)){const mode=Object.keys(v.values)[0],value=v.values[mode]?.value;if(typeof value==='string'&&copy(value)!==value)run('variable.set',{variable:v.id,value:copy(value)});}
// Chronology changes layout order only; date IDs/availability/actions remain intact.
for(const s of r.screens.filter(s=>s.number==='16'))run('node.reparent',{ids:[s.actions.date1,s.actions.dateUnavailable,s.actions.date3,s.actions.date2],parent:s.body,index:1});
const refineReq=JSON.parse(fs.readFileSync(oldDir+'refine-request.json')).arguments.commands;
const refineRes=JSON.parse(JSON.parse(fs.readFileSync(oldDir+'refine-results.json'))[0].content[0].text);
const overviewMap=Object.fromEntries(refineReq.flatMap((q,i)=>q.as?.startsWith('overview')&&!q.as.startsWith('overviewLabel')?[[q.as.slice(8),refineRes[i].map]]:[]));
const old16=r.state.main16;run('node.reparent',{ids:['date1','dateUnavailable','date3','date2'].map(k=>overviewMap['16'][old16.actions[k]]),parent:overviewMap['16'][old16.body],index:1});
function fixture(overrides={}){const f={...r.defaults,...overrides};f.BinCount=f.Small+f.Medium+f.Large;f.WashCount=f.WashS+f.WashM+f.WashL;f.TempCount=f.TempS+f.TempM+f.TempL;f.Collection=12*f.Small+20*f.Medium+32*f.Large+(f.Loose?10*f.Items:0)+(f.Loose&&f.LargestCm>120?20:0)+(f.Garden?10:0)+(f.Bulky?30:0);f.VehicleFee=f.Loose&&f.Vehicle===1?24:0;f.DateFee=f.Date===3?15:0;f.WashFee=4*f.WashS+7*f.WashM+10*f.WashL;f.TempFee=5*f.TempS+8*f.TempM+12*f.TempL;f.Total=f.Collection+f.VehicleFee+f.DateFee+f.WashFee+f.TempFee;f.PriceText='Subtotal · GH₵ '+f.Total;f.Feedback='';f.Context='Home · Spintex / Baatsona\nPay as you go';f.BinsText=[['Small','small'],['Medium','medium'],['Large','large']].filter(([k])=>f[k]).map(([k,t])=>f[k]+' '+t).join(', ')||'No bins';f.LooseText=f.Loose?'Loose load · '+f.Items+' items · '+f.LargestCm+' cm longest':'';f.OriginalsText=f.WashM?'Medium · DMP-M01':'';f.TempText=f.TempCount?'Temporary replacements · '+f.TempCount:'No temporary replacements';f.WashPriceText='Washing · GH₵ '+f.WashFee;f.TempPriceText='Temporary bins · GH₵ '+f.TempFee;f.DateText=f.Date===3?'Tue 24 Nov 2026 · custom':f.Date===1?'Fri 20 Nov 2026':f.Date===2?'Fri 27 Nov 2026':'Choose a collection date';f.ReturnText=f.Return===1?'Mon 30 Nov · 09:00–12:00':f.Return===2?'Wed 2 Dec · 13:00–16:00':'Choose a return appointment';f.Score=f.Small+2*f.Medium+3*f.Large+(f.Loose?f.Items:0)+(f.Loose&&f.LargestCm>120?4:0)+(f.Bulky?4:0);
 for(const [key,source]of [['Small','Small'],['Medium','Medium'],['Large','Large'],['Items','Items'],['WashS','WashS'],['WashM','WashM'],['WashL','WashL'],['TempS','TempS'],['TempM','TempM'],['TempL','TempL']])f[key+'T']=String(f[source]);
 for(const[k,v]of Object.entries({HasSmall:f.Small>0,HasMedium:f.Medium>0,HasLarge:f.Large>0,HasLoose:f.Loose,HasLoad:f.BinCount>0||f.Loose,HasWash:f.WashCount>0,HasWashSmall:f.WashS>0,HasWashMedium:f.WashM>0,HasWashLarge:f.WashL>0,HasTemp:f.TempCount>0,NoTemp:f.TempCount===0,NoWashing:f.WashCount===0,AllWashing:f.WashCount>0&&f.WashCount===f.BinCount,NeedsVehicle:f.Loose||f.Bulky,PickupCompatible:f.Score<=8,BoxCompatible:f.Score<=16,AnyVehicle:f.Score<=16,NoVehicle:f.Score>16,PickupSelected:f.Vehicle===0,BoxSelected:f.Vehicle===1,D1Selected:f.Date===1,D2Selected:f.Date===2,D3Selected:f.Date===3,D1Available:true,D2Available:true,D3Available:true,R1Selected:f.Return===1,R2Selected:f.Return===2,Return2Available:f.Date!==2,Return2Detail:f.Date===2?'Unavailable for this collection':'Available',PickupDetail:'Included transport',BoxDetail:'Upgrade · +GH₵ 24',D1Detail:'Regular collection',D2Detail:'Regular collection',D3Detail:'Custom date · +GH₵ 15',R1Detail:'09:00–12:00',R2Detail:f.Date===2?'Unavailable':'13:00–16:00',PickupOpacity:100,BoxOpacity:100,D1Opacity:100,D2Opacity:100,D3Opacity:100,R1Opacity:100,R2Opacity:f.Date===2?42:100}))f[k]=v;
 return f;
}
const base=fixture({Small:0,Medium:1,Large:0,Loose:false,Date:0,WashS:0,WashM:0,WashL:0,TempS:0,TempM:0,TempL:0,Return:0,Funding:0,Location:1,Vehicle:0});
const stages={13:base,14:base,15:fixture({...base,Medium:0,Loose:true,Items:6,LargestCm:60,NotesText:'6 moving boxes; longest side 60 cm'}),16:fixture({...base,Date:3}),17:fixture({...base,Date:3,WashM:1}),18:fixture({...base,Date:3,WashM:1,Return:1})};
const vars=Object.fromEntries(doc.variables.variables.filter(v=>v.name.startsWith('bk')).map(v=>[v.id,v.name.slice(2)]));
for(const s of r.overviews){const source=r.state['main'+s.number],map=overviewMap[s.number],f=stages[s.number];
 for(const n of descendants(source.root))for(const [field,varId]of Object.entries(n.bound??{})){const key=vars[varId];if(!key)continue;const value=f[key];if(value===undefined)throw Error('Missing fixture '+key);const id=map[n.id];if(!id)continue;
  if(field.startsWith('componentProperties/'))run('instance.setProperties',{ids:[id],properties:{[field.slice(20)]:String(value)}});
  else if(field==='characters')set(id,{characters:String(value)});else if(field==='visible')set(id,{visible:!!value});else if(field==='opacity')set(id,{opacity:Number(value)/100});
 }
 s.fixture=f;
}
set(8477,{characters:'No bins'});
// One coherent binned journey, with the vehicle example clearly separated outside phones.
for(const[number,x,y,label]of [['13',0,80,'B · 13 / BK-02 · Choose bins'],['14',454,80,'B · 14 / BK-03 · Waste contents'],['16',908,80,'B · 16 / BK-05 · Custom date selected'],['17',0,1080,'B · 17 / BK-06 · Wash selected'],['18',454,1080,'B · 18 / BK-08 · Same original return'],['15',908,1080,'Separate branch · 15 / BK-04 · Loose load']]){const s=r.overviews.find(s=>s.number===number);set(s.root,{x,y});set(s.label,{x,y:y-36,width:390,height:24,characters:label,fontSize:13,lineHeight:20});}
run('node.create',{type:'text',parent:r.overviewPage,name:'Coherent scenario heading',x:0,y:-30,width:1360,height:64,text:'B · One Medium bin → custom date → one wash → original return\nPaid choices below are simulated customer selections, never booking defaults.',props:{fontFamily:'Poppins',fontStyle:'Medium',fontSize:18,lineHeight:26,fill:'#F6F6F6'},select:false},'overviewHeading');
run('node.create',{type:'text',parent:r.overviewPage,name:'Separate vehicle branch explanation',x:908,y:984,width:390,height:60,text:'Separate loose-load branch\nOrdinary binned collection skips vehicle selection.',props:{fontFamily:'Poppins',fontSize:14,lineHeight:20,fill:'#B9B9B9'},select:false},'branchExplanation');
// Explicit conditional retrieval obligation, without another charge or paid booking.
for(const s of [...r.screens.filter(s=>s.number==='18'),...r.overviews.filter(s=>s.number==='18').map(s=>({...s,body:overviewMap['18'][r.state.main18.body],live:false,f:s.fixture}))]){const as='retrievalHint'+s.root;run('node.create',{type:'text',parent:s.body,index:3,name:'Temporary retrieval obligation',x:0,y:0,width:s.c??342,height:s.large?56:20,text:'Temporary bins are collected at return.',props:{fontFamily:'Poppins',fontSize:s.large?18:14,lineHeight:s.large?26:20,fill:'#B9B9B9',textAutoResize:'height',visible:!!s.f?.HasTemp},select:false},as);if(s.live)run('variable.bind',{ids:[{$ref:as}],field:'visible',variable:r.vars.HasTemp});}
run('page.select',{id:r.pages.main});
const req={name:'batch',arguments:{document:file,label:'Owner focused revision · coherent scenarios, essential copy and date order',commands}};
fs.writeFileSync(dir+'revise-request.json',JSON.stringify(req,null,2));fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(r,null,2));fs.writeFileSync(dir+'revision-plan.json',JSON.stringify({interactionCount,hidden,stages,overviewMap,sourceFile:file,preservedUnsavedSettings:true},null,2));
console.log(JSON.stringify({commands:commands.length,interactions:interactionCount,hiddenReturnRedundancies:hidden.length,stages:Object.fromEntries(Object.entries(stages).map(([k,f])=>[k,f.Total]))}));
