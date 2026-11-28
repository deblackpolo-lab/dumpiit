import fs from 'node:fs';import {Sim,d,walk} from './simulate.mjs';import {fixture} from '../admin-b01/fixtures.mjs';
const results=[],assert=(v,msg)=>{if(!v)throw Error(msg)};function check(name,fn){try{fn();results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:e.message});}}
check('New financial source is readonly and excludes unknown historical receipts',()=>{
 const s=new Sim(161,fixture(1,{adAuthorised:true,adFinanceAllowed:true})).tick(),before={assigned:s.get('adAssigned'),unassigned:s.get('adUnassignedLabel')};
 s.press('Payments received');const dialog=s.overlays.at(-1),text=walk(dialog).map(n=>n.characters||'').join('|');
 assert(text.includes('PAY-B01-03')&&text.includes('PAY-B01-04')&&text.includes('PAY-B01-06')&&text.includes('GH₵82.00')&&text.includes('EXP-B01-01')&&text.includes('GH₵12.00'),'Missing source or amount');
 assert(!text.includes('profit')&&!text.includes('PAY-M5-01'),'Unsupported profit or historical source');s.press('Close');assert(s.get('adAssigned')===before.assigned&&s.get('adUnassignedLabel')===before.unassigned,'Source dialog changed booking state');
});
check('Financial snapshot remains gated by its separate finance-read fixture',()=>{
 const s=new Sim(161,fixture(1,{adAuthorised:true,adFinanceAllowed:false})).tick();assert(!s.buttons().some(n=>n.name==='Payments received'||n.name==='Recorded expenses'),'Hidden finance panel exposes source controls');
});
check('New monthly route row numbers agree for Abena-only and both assignments',()=>{
 for(const [a,number]of[[false,'6'],[true,'7']]){const s=new Sim(169,fixture(5,{adAssigned:a,adOtherAssigned:true})).tick();assert(s.get('v02AbenaStop')===number,'Abena stop number disagrees');assert(s.get('adRouteLabel').startsWith(a?'7 stops':'6 stops')&&s.get('adRouteLabel').includes('3 recorded'),'Route totals changed outcome count');}
});
check('Refined assigned stop opens the accepted Adjoa booking without losing allocation',()=>{
 const s=new Sim(169,fixture(5,{adAssigned:true})).tick().press('Open assigned booking');assert(s.root===165&&s.get('adAssigned')&&s.get('adTab')===0,'Wrong record or lost assignment');
});
fs.writeFileSync('design/automation/admin-b01-v02/new-behaviour-checks.json',JSON.stringify({method:'Saved FigCraft action-graph simulation; not frontend/runtime tests',results},null,2));console.log(JSON.stringify({passed:results.filter(r=>r.pass).length,total:results.length,failures:results.filter(r=>!r.pass)}));
