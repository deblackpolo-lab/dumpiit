import fs from 'node:fs';import{d,dir,doc,C,cs,run,set,frame,txt,page,write,walk,byName}from './common.mjs';import{Sim}from './simulate.mjs';import{fixture}from '../mobile-m3-31-36/model.mjs';
const r=JSON.parse(fs.readFileSync(dir+'resolved-screens.json')),pk=JSON.parse(fs.readFileSync(dir+'picker-aliases.json')),pr=JSON.parse(fs.readFileSync(dir+'picker-resolved-all.json'));const rid=x=>pr[x]?.id??x;
const baseline=Object.fromEntries(Object.values(d.variables.variables).map(v=>[v.id,Object.values(v.values)[0].value]));fs.writeFileSync(dir+'baseline-defaults.json',JSON.stringify(baseline));
const configs={plan:{PlanState:2,BinMode:1,BinStage:3},washing:{PlanState:2,BinStage:0},return:{PlanState:2,BinStage:1},temporary:{PlanState:2,BinStage:2},noUpcomingReturn:{PlanState:6,BinStage:1,NoFutureBooking:true},none:{PlanState:6,BinMode:4},payment:{PlanState:2,RenewState:5,BinMode:1,BinStage:3}};
const states={};for(const[k,o]of Object.entries(configs)){const s=new Sim(r.home[k+'-normal'].root);for(const[n,v]of Object.entries(fixture(o)))if(byName['m7'+n])s.set('m7'+n,v);if(k==='noUpcomingReturn')s.set('m7NoFutureBooking',true);s.set('auditFreshAccount',false).set('m9Business',false).set('m2Location',1).set('m3HasConfirmedBooking',false).tick();states[k]=s.v}
const plans=[];const add=(key,id,values=baseline,scale=2)=>plans.push({key,id,values,scale,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/customer-acceptance-v0.2/'+key+'.png'});
for(const[k,s]of Object.entries(r.home))add('Home-06-'+k,s.root,states[s.kind]);
add('Home-06-newly-registered',572);add('Home-06-upcoming-paygo',12587);
const newly=new Sim(r.home['plan-normal'].root);for(const[n,v]of Object.entries(fixture({PlanState:0,BinMode:4})))if(byName['m7'+n])newly.set('m7'+n,v);newly.tick();add('Home-06-plan-newly-active',r.home['plan-normal'].root,newly.v);
for(const[k,s]of Object.entries(r.entry))add('Entry-'+k,s.root);
for(const[n,id]of [['02',1236],['04',1289],['05',1331]])add('Entry-'+n+'-compact-normal',id);
const r11=JSON.parse(fs.readFileSync('design/automation/mobile-m4-43-45/screen-ids.json'));
for(const s of r11.screens.filter(s=>s.number===44||Number(s.number)===44))if(['main','compact','large','full'].includes(s.group))add('Delete-44-'+s.group+(s.variant?'-'+s.variant.replace(/[^a-zA-Z0-9]+/g,'-'):''),s.root);
for(const[label,o]of Object.entries(pk.tests)){const s=new Sim(rid(pk.review.root)).click(rid(pk.launch[label])).click(30159);add('Picker-'+label.replace(/[^a-zA-Z0-9]+/g,'-'),33786,s.v)}
// Frozen editable review boards use the exact same components and synthetic values as individual exports.
const pg=page('Customer acceptance · Remediation review boards','r12boards'),boards={};let serial=0;
function freezeCopy(id,parent,x,y,values,name){const alias='r12freeze'+serial++;run('edit.duplicate',{ids:[id],dx:0,dy:0,map:true},alias);const mapped=n=>({$ref:alias,field:'map/'+n});run('node.reparent',{ids:[mapped(id)],parent:{$ref:parent}});run('node.set',{ids:[mapped(id)],props:{x,y,name,pluginData:{'dumpit.primary':'false','dumpit.review':'Frozen export evidence; live original remains editable and linked'}}});
 for(const n of walk(id)){
  if(n.interactions?.length)run('proto.interaction.clear',{ids:[mapped(n.id)]});
  for(const[field,v]of Object.entries(n.bound||{})){run('variable.bind',{ids:[mapped(n.id)],field,variable:null});const value=values[v];if(field==='characters')run('node.set',{ids:[mapped(n.id)],props:{text:String(value)}});else if(field==='visible')run('node.set',{ids:[mapped(n.id)],props:{visible:!!value}});else if(field.startsWith('componentProperties/'))run('instance.setProperties',{ids:[mapped(n.id)],properties:{[field.split('/')[1]]:value}});}
 }
 return mapped(id);
}
const homeBoard=frame(pg,'06 / CU-01 · Required Home states overview',1370,2800,{fill:'#303030'},0,0);boards.home=homeBoard;
const items=[['New account',572,baseline],['Upcoming pay as you go',12587,baseline],...Object.entries(configs).map(([k])=>[k,r.home[k+'-normal'].root,states[k]])];
items.forEach(([name,id,v],i)=>{const x=32+i%3*454,y=72+Math.floor(i/3)*900;txt(homeBoard,'State label',name,390,16,24,'SemiBold',C.text,x,y-36);freezeCopy(id,homeBoard,x,y,v,name)});
const entryBoard=frame(pg,'Enlarged 02 / 04 / 05 overview',1370,930,{fill:'#303030'},1500,0);boards.entry=entryBoard;for(const[i,k]of ['02-large','04-empty-large','05-large'].entries()){txt(entryBoard,'Study label',k,390,16,24,'SemiBold',C.text,32+i*454,28);freezeCopy(r.entry[k].root,entryBoard,32+i*454,64,baseline,k)}
const pickerBoard=frame(pg,'Record eligibility overview',1370,1470,{fill:'#303030'},1500,1100);boards.picker=pickerBoard;
for(const[i,name]of ['Owned bins','Fresh account · empty','Stale Home bin in Shop','Owned payment','Load failure','Unavailable record'].entries()){const plan=plans.find(p=>p.key==='Picker-'+name.replace(/[^a-zA-Z0-9]+/g,'-'));const x=32+i%3*454,y=64+Math.floor(i/3)*720;txt(pickerBoard,'Scenario',name,390,16,24,'SemiBold',C.text,x,y-36);freezeCopy(33786,pickerBoard,x,y,plan.values,name)}
fs.writeFileSync(dir+'export-plan.json',JSON.stringify({plans,boards,baseline},null,2));write('export-boards');
