import fs from 'node:fs';
const p='design/automation/mobile-m5-46-51-v02/',map=JSON.parse(fs.readFileSync(p+'export-resolved.json'));
const go=x=>{if(typeof x==='string'&&map[x])return map[x].id??map[x].ids?.[0];if(Array.isArray(x))return x.map(go);if(!x||typeof x!=='object')return x;if(x.$ref){let v=map[x.$ref];if(!v)throw Error(x.$ref);if(x.field)for(const s of x.field.split('/'))v=v[s];return v.id??v;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,go(v)]));};
const a=go(JSON.parse(fs.readFileSync(p+'export-plan-aliases.json')));fs.writeFileSync(p+'export-plan.json',JSON.stringify(a));console.log(JSON.stringify({count:a.plans.length,boards:a.boards,full:a.full}));
