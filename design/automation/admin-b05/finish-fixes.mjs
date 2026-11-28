import fs from'node:fs';import{cs,V,run,set,bind,a,when}from'../admin-b01/core.mjs';
const d='design/automation/admin-b05/',m=JSON.parse(fs.readFileSync(d+'model.json')),trees=JSON.parse(fs.readFileSync(d+'native-trees.json')),ids=JSON.parse(fs.readFileSync(d+'id-map.json')),source=JSON.parse(fs.readFileSync(d+'build-job.json')).arguments.commands;
Object.assign(V,m.V);const extra={},teams=['Operations','Washing','Operations','Dispatch','Office','Other staff','Operations'];
for(let i=0;i<7;i++){const n='b5DirectoryTeamPay'+i,value=teams[i]+' · '+(i===0||i===6?'Pay on file':'Pay not loaded');extra[n]=value;V[n]='bqv'+n;run('variable.create',{collection:'B05 synthetic employees and fleet',name:n,type:'string',value,description:'Directory availability only; scope changes to Pay restricted without HR/PAYROLL read. No monetary detail or obligation.'},V[n]);}
const derive=teams.map((team,i)=>when('b5PayRead',[a('b5DirectoryTeamPay'+i,team+' · '+(i===0||i===6?'Pay on file':'Pay not loaded'))],[a('b5DirectoryTeamPay'+i,team+' · Pay restricted')]));
const resolve=x=>{if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref){if(!(x.$ref in ids))throw Error('Unresolved old reference '+x.$ref);return ids[x.$ref];}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return x;};
for(const s of m.screens.filter(s=>s.num===24)){const t=trees['24-'+s.w],flat=n=>[n,...(n.children||[]).flatMap(flat)];
const header=flat(t).find(n=>n.name==='Column Role / team');run('instance.setProperties',{ids:[header.id],properties:{Label:'Role / team / pay records'}});
for(let i=0;i<s.table.rows.length;i++){const r=flat(t).find(n=>n.id===s.table.rows[i]),identity=r.children[0].children.find(n=>n.name==='Primary');set(identity.id,{textDecoration:'underline'});bind(r.children[1].id,'componentProperties/Secondary','b5DirectoryTeamPay'+i);}
const entry=source.find(c=>c.command==='proto.interaction.add'&&c.params.trigger?.type==='afterDelay'&&resolve(c.params.id)===s.root);if(!entry)throw Error('Missing original entry '+s.root);
run('proto.interaction.set',{id:s.root,index:0,actions:[...derive,...resolve(entry.params.actions)]});}
fs.writeFileSync(d+'finish-fixes-aliases.json',JSON.stringify({V,defaults:extra},null,2));
fs.writeFileSync(d+'finish-fixes-job.json',JSON.stringify({name:'batch',arguments:{document:m.document,label:'B05 · Pay availability and visible employee links',onError:'abort',commands:cs},out:d+'finish-fixes-result.json'}));
console.log(JSON.stringify({commands:cs.length,materialFixes:2}));
