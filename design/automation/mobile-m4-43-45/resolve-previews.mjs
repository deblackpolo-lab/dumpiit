import fs from 'node:fs';
const p='design/automation/mobile-m4-43-45/',a=JSON.parse(fs.readFileSync(p+'preview-aliases.json'));
function w(x){if(x?.$ref)return x.field?x.field.split('/').reduce((v,k)=>v[k],a[x.$ref]):a[x.$ref].id;if(Array.isArray(x))return x.map(w);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,w(v)]));return x}
const r=w(JSON.parse(fs.readFileSync(p+'preview-registry.json'))),ex=w(JSON.parse(fs.readFileSync(p+'export-request.json')));
fs.writeFileSync(p+'screen-ids.json',JSON.stringify(r,null,2));fs.writeFileSync(p+'export-manifest.json',JSON.stringify(ex,null,2));
for(const e of ex)fs.mkdirSync(e.path.slice(0,e.path.lastIndexOf('/')),{recursive:true});
console.log({overview:r.overviewRoot,exports:ex.length});
