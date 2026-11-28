import fs from 'node:fs';
const dir='design/automation/mobile-m5-46-51/',map=JSON.parse(fs.readFileSync(dir+'resolved.json'));
const resolve=x=>{if(Array.isArray(x))return x.map(resolve);if(typeof x==='string'&&map[x]?.id)return map[x].id;if(!x||typeof x!=='object')return x;if(x.$ref&&map[x.$ref]){let r=map[x.$ref];for(const f of (x.field||'id').split('/'))r=r[f];return r;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));};
for(const [src,dest]of [['model.json','model-resolved.json'],['registry-aliases.json','registry.json']])fs.writeFileSync(dir+dest,JSON.stringify(resolve(JSON.parse(fs.readFileSync(dir+src))),null,2));
const model=JSON.parse(fs.readFileSync(dir+'model-resolved.json'));console.log(JSON.stringify({main:Object.fromEntries(Object.entries(model.main).map(([k,s])=>[k,s.root])),review:model.review.root}));
