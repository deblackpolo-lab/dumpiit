import fs from 'node:fs';const p='design/automation/admin-b09/build.mjs';let s=fs.readFileSync(p,'utf8');
s=s.replace("function refreshed(acts,allow=true)","function refreshed(acts,part,allow=true)").replace("b.actions=refreshed(b.actions,allow&&!later)","b.actions=refreshed(b.actions,part,allow&&!later)").replace("allow&&!later?[...structuredClone(calc),z]","allow&&!later?[...structuredClone(part),z]");
const old="for(const h of handlers){const base=refreshed(h.actions),actions=allTerminal(h.actions)?base:[...base,...structuredClone(calc)];";
if(!s.includes(old))throw Error('Missing final derivation boundary');
const replacement=`const variableNames=Object.fromEntries(Object.entries(V).map(([name,id])=>[id,name]));
function effects(value){const reads=new Set(),writes=new Set();function visit(x){if(!x||typeof x!=='object')return;if(x.type==='setVariable')writes.add(x.variable?.$ref??x.variable);if(typeof x.expression==='string')for(const n of x.expression.match(/\\bb9\\w+\\b/g)||[])if(V[n])reads.add(V[n]);if(Array.isArray(x))x.forEach(visit);else Object.values(x).filter(v=>v&&typeof v==='object').forEach(visit);}visit(value);return {reads,writes};}
const calcEffects=calc.map(effects);function derive(acts){const dirty=effects(acts).writes,picked=new Set();let changed=true;while(changed){changed=false;calcEffects.forEach((e,i)=>{if(!picked.has(i)&&[...e.reads,...e.writes].some(v=>dirty.has(v))){picked.add(i);e.writes.forEach(v=>dirty.add(v));changed=true;}});}return calc.filter((_,i)=>picked.has(i));}
const derivationStats=[];
for(const h of handlers){const part=h.trigger.type==='afterDelay'?calc:derive(h.actions);derivationStats.push({id:h.id,trigger:h.trigger.type,derived:part.length});const base=refreshed(h.actions,part),actions=allTerminal(h.actions)?base:[...base,...structuredClone(part)];`;
s=s.replace(old,replacement).replace("fs.writeFileSync(d+'build-job.json'","fs.writeFileSync(d+'derivation-stats.json',JSON.stringify(derivationStats));\nfs.writeFileSync(d+'build-job.json'");
fs.writeFileSync(p,s);console.log('Dependency-complete changed-state derivations inserted before final route/close; full initial derivation retained.');
