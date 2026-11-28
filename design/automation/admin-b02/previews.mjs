import fs from 'node:fs';
const dir='design/automation/admin-b02/';
const simSource=fs.readFileSync('design/automation/admin-b01-v02/simulate.mjs','utf8').replaceAll('design/automation/admin-b01-v02/',dir).replace('export class Sim{',"const parents=Object.fromEntries(Object.values(d.nodes).flatMap(n=>(n.children||[]).map(id=>[id,n.id])));\nexport class Sim{").replace('n=d.nodes[n.parent]','n=d.nodes[parents[n.id]]');fs.writeFileSync(dir+'simulate.mjs',simSource);
const {Sim,d}=await import('./simulate.mjs');const m=JSON.parse(fs.readFileSync(dir+'model.json','utf8'));
const vars=Object.values(d.variables.variables);export const byName=Object.fromEntries(vars.map(v=>[v.name,v.id]));
export function fixture(screen,over={}){const s=new Sim(screen.root,{...m.defaults,...over,adAuthorised:true,adStaffAllowed:true,adFinanceAllowed:over.adFinanceAllowed??true}).tick();return Object.fromEntries(Object.entries(s.v).map(([id,value])=>[id,value]));}
export const commands=values=>Object.entries(values).map(([variable,value])=>({command:'variable.set',params:{variable,value}}));
const names={7:'A07-attention-exceptions',8:'A08-daily-handover',9:'A09-communities-subareas',10:'A10-area-coverage',11:'A11-service-calendar'};
const plans=[...Object.values(m.main),...Object.values(m.layouts)].map(s=>({name:names[s.num]+(s.state==='main'?'':'-'+s.w),num:s.num,id:s.root,w:s.w,commands:commands(fixture(s)),values:fixture(s)}));
fs.writeFileSync(dir+'preview-plan.json',JSON.stringify(plans));console.log(JSON.stringify(plans.map(({name,id})=>({name,id}))));
