import fs from 'node:fs';
const p='design/automation/mobile-m5-46-51-v02/',map=JSON.parse(fs.readFileSync(p+'resolved.json'));
const go=x=>{if(typeof x==='string'&&map[x])return map[x].id??map[x].ids?.[0]??map[x];if(Array.isArray(x))return x.map(go);if(!x||typeof x!=='object')return x;if(x.$ref){let v=map[x.$ref];if(!v)throw Error(x.$ref);if(x.field)for(const y of x.field.split('/'))v=v[y];return v.id??v;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,go(v)]));};
const r=go(JSON.parse(fs.readFileSync(p+'revision-model.json')));fs.writeFileSync(p+'revision-resolved.json',JSON.stringify(r));
console.log(JSON.stringify({scanning:r.scanning.root,manual:r.manual.root,reasons:r.reasons.root,confirm:r.confirm.root,updated:r.updated.length}));
