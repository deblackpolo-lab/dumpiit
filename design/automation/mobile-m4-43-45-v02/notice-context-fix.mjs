import fs from 'node:fs';import {d,walk,names,byName} from './simulate.mjs';
const dir='design/automation/mobile-m4-43-45-v02/',doc='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M4-43-45-v0.2.figcraft',cs=[];
const run=(command,params)=>cs.push({command,params});
function expr(x){if(x.value)return x.value.type==='alias'?names[x.value.value]:JSON.stringify(x.value.value);const{op,args}=x.op,p=args.map(expr),ops={equals:'==',notEqual:'!=',and:'&&',or:'||',greater:'>',less:'<',greaterOrEqual:'>=',lessOrEqual:'<=',add:'+',subtract:'-',multiply:'*'};return op==='not'?'!('+p[0]+')':'('+p.join(' '+ops[op]+' ')+')';}
function cv(a){let z={...a};if(z.expr){delete z.expr;delete z.value;z.expression=expr(a.expr);}if(z.type==='conditional')z.blocks=z.blocks.map(b=>{let q={...b,actions:b.actions.map(cv)};delete q.condition;if(b.condition)q.expression=expr(b.condition);return q;});if(typeof z.value==='string')z.value=z.value.replace('SUP-DEMO-01 · New reply','ISS-021 · Update available');if(z.variable===byName.m7NoticeTime&&z.value==='14 Feb · 14:00')z.value='15 Feb · 12:20';return z;}
for(const n of Object.values(d.nodes)){
 if(n.name==='Support issue updated')for(const c of walk(n.id))if(c.type==='text'&&['SUP-DEMO-01 · New reply','14 Feb · 14:00'].includes(c.characters))run('node.set',{ids:[c.id],props:{characters:c.characters==='14 Feb · 14:00'?'15 Feb · 12:20':'ISS-021 · Update available'}});
 if(n.interactions?.some(i=>JSON.stringify(i.actions).includes('SUP-DEMO-01 · New reply'))){for(const[i,interaction]of n.interactions.entries())run('proto.interaction.set',{id:n.id,index:i,actions:interaction.actions.map(cv)});}
}
fs.writeFileSync(dir+'notice-context-fix.json',JSON.stringify([{name:'batch',arguments:{document:doc,label:'Match support notification to its owned issue reference and chronology',commands:cs}},{name:'save_file',arguments:{document:doc}}]));console.log({commands:cs.length});
