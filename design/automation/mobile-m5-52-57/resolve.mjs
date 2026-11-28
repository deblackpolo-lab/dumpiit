import fs from 'node:fs';
const p='design/automation/mobile-m5-52-57/',map=JSON.parse(fs.readFileSync(p+'resolved.json'));
export function resolve(x){if(typeof x==='string'&&map[x])return map[x].id??map[x].ids?.[0]??map[x];if(!x||typeof x!=='object')return x;if(Array.isArray(x))return x.map(resolve);if(x.$ref&&map[x.$ref]){let v=map[x.$ref];if(x.field)for(const k of x.field.split('/'))v=v[k];else v=v.id??v.ids?.[0]??v;return v}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]))}
for(const [src,dst]of [['model.json','model-resolved.json'],['registry-aliases.json','registry.json']])fs.writeFileSync(p+dst,JSON.stringify(resolve(JSON.parse(fs.readFileSync(p+src))),null,2));
let sim=fs.readFileSync('design/automation/mobile-m5-46-51-v02/simulate.mjs','utf8').replaceAll('design/automation/mobile-m5-46-51-v02/','design/automation/mobile-m5-52-57/');fs.writeFileSync(p+'simulate.mjs',sim);
