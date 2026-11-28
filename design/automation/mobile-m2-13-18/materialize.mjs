import fs from 'node:fs';const dir='design/automation/mobile-m2-13-18/';
const req=JSON.parse(fs.readFileSync(dir+'build-request.json')),out=JSON.parse(JSON.parse(fs.readFileSync(dir+'build-results.json'))[0].content[0].text),source=JSON.parse(fs.readFileSync(dir+'aliases.json'));
const map={};req.arguments.commands.forEach((c,i)=>{if(c.as)map[c.as]=out[i].id;});
function resolve(v){if(typeof v==='string'&&Object.hasOwn(map,v))return map[v];if(Array.isArray(v))return v.map(resolve);if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,resolve(x)]));return v;}
const d=resolve(source);d.aliasToId=map;d.nodes=[];for(const c of req.arguments.commands.filter(c=>c.command==='node.create'))d.nodes.push({...resolve(c.params),id:map[c.as],parent:typeof c.params.parent==='object'?map[c.params.parent.$ref]:c.params.parent});
fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(d,null,2));console.log(JSON.stringify({screens:d.screens.length,sheets:d.sheets.length,pages:d.pages,mains:d.screens.filter(s=>s.group==='main').map(s=>[s.number,s.root])}));
