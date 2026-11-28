import fs from 'node:fs';import{cs,run,set,frame,txt,page,C,ref}from './common.mjs';import{Sim,d,vars,walk}from './simulate.mjs';
const dir='design/automation/mobile-m5-46-51-v02/',m=JSON.parse(fs.readFileSync(dir+'model-resolved.json')),r=JSON.parse(fs.readFileSync(dir+'registry.json')),t=JSON.parse(fs.readFileSync('design/automation/mobile-m5-46-51/tail-resolved.json')),pr=JSON.parse(fs.readFileSync('design/automation/mobile-m5-46-51/refine-resolved.json'));
const baseline=Object.fromEntries(vars.map(v=>[v.id,Object.values(v.values)[0].value]));
const sim=new Sim(m.main[46].root).tick(),base=sim.v,scenario=key=>key==='50-scanning'?new Sim(m.main[46].root).tick().v:key==='50-manual-confirmed'?new Sim(m.states[key].root,{m5ScanMethod:'Manual',m5ScannedId:'DMP-M02'}).tick().v:new Sim(t.idx.root).press(key).v;
const trim=v=>Object.fromEntries(vars.filter(x=>x.name.startsWith('m5')).map(x=>[x.id,v[x.id]]));
const plans=[],add=(key,id,values=base,scale=2)=>plans.push({key,id,values:trim(values),scale,path:'C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M5-46-51-v0.2/'+key+'.png'});
for(const[n,s]of Object.entries(m.main))add(n+'-primary',s.root);
for(const[k,s]of Object.entries(m.states))add('state/'+k,s.root,scenario(k));
for(const[k,s]of Object.entries(m.sizes))add('layout/'+k,s.root);
for(const[k,s]of Object.entries(m.sh))add('sheets/'+k.replaceAll(' ','-'),s.root);
add('sheets/Assigned-work-filter',m.filter.root);add('sheets/Location-access',pr.location.root);add('sheets/Contact-office',pr.office.root);
const pg=page('M5 v0.2 · Numbered overview and focused exports','z5exportPage'),boards={},full={};let seq=0;
function copy(id,parent,x,y,values,name){const alias='z5exportCopy'+seq++;run('edit.duplicate',{ids:[id],dx:0,dy:0,map:true},alias);const map=n=>({$ref:alias,field:'map/'+n});run('node.reparent',{ids:[map(id)],parent:ref(parent)});run('node.set',{ids:[map(id)],props:{x,y,name,pluginData:{'dumpit.primary':'false','dumpit.review':'Frozen editable export evidence; use original screens for live playback'}}});
 for(const n of walk(id)){if(n.interactions?.length)run('proto.interaction.clear',{ids:[map(n.id)]});for(const[field,v]of Object.entries(n.bound||{})){run('variable.bind',{ids:[map(n.id)],field,variable:null});if(field==='characters')run('node.set',{ids:[map(n.id)],props:{characters:String(values[v])}});else if(field==='visible')run('node.set',{ids:[map(n.id)],props:{visible:!!values[v]}});}}
 return{root:map(id),mapped:map};
}
for(const [bi,[kind,size]]of [['main','normal'],['compact-enlarged','compact-large'],['enlarged','large'],['android','android']].entries()){
 const android=size==='android',compact=size==='compact-large',w=android?1450:1370,h=compact?1530:android?2060:1910;const board=frame(pg,'M5 · 46–51 · '+kind+' overview',w,h,{fill:'#303030'},bi%2*1550,Math.floor(bi/2)*2200);boards[kind]=board;
 for(const [i,n]of [46,47,48,49,50,51].entries()){const src=size==='normal'?m.main[n]:m.sizes[n+'-'+size],x=32+i%3*(android?478:454),y=64+Math.floor(i/3)*(compact?740:android?1000:936);txt(board,'Screen number and purpose',n+' / '+({46:'DR-01 · Today',47:'DR-02 · Assigned jobs',48:'DR-03 · Assigned route',49:'DR-04 · Job details',50:'DR-06 · Identify bin',51:'DR-08 · Collection checklist'}[n]),src.w,16,24,'SemiBold',C.text,x,y-36);copy(src.root,board,x,y,base,n+' · '+src.label);}
 add(kind==='main'?'M5-46-51-six-screen-overview':'focused/M5-'+kind+'-overview',ref(board),base,1);
}
for(const[i,[key,s,values]]of [['49-job-details-full',m.main[49],base],['51-all-recorded-full',m.main[51],scenario('51-all-recorded')],['51-partial-full',m.main[51],scenario('51-partial')],['47-compact-list-full',m.sizes['47-compact'],base],['51-checklist-both-bins-full',m.main[51],base]].entries()){
 const f=copy(s.root,pg,3250+i*460,0,values,key),bodyHeight=d.nodes[s.body].height+24,newH=d.nodes[s.view].transform[5]+bodyHeight+128;
 run('node.set',{ids:[f.root],props:{height:newH}});run('node.set',{ids:[f.mapped(s.view)],props:{height:bodyHeight}});if(s.footer)run('node.set',{ids:[f.mapped(s.footer)],props:{y:newH-112}});else{const tabs=walk(s.root).find(x=>x.name==='Driver navigation');if(tabs)run('node.set',{ids:[f.mapped(tabs.id)],props:{y:newH-116}});}const gesture=walk(s.root).find(x=>x.name==='Gesture reserve');if(gesture)run('node.set',{ids:[f.mapped(gesture.id)],props:{y:newH-14}});
 full[key]=f.root;add('focused/'+key,f.root,values,1);
}
const aliases=new Set(cs.filter(x=>x.as).map(x=>x.as)),rename=x=>{if(typeof x==='string'&&aliases.has(x))return'z5v02exports'+x.slice(2);if(Array.isArray(x))return x.map(rename);if(!x||typeof x!=='object')return x;return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,rename(v)]));};
fs.writeFileSync(dir+'export-boards.json',JSON.stringify(rename(cs)));fs.writeFileSync(dir+'export-plan-aliases.json',JSON.stringify(rename({plans,boards,full,baseline}),null,2));console.log(JSON.stringify({commands:cs.length,plans:plans.length,boards:Object.keys(boards)}));
