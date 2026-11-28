import fs from 'node:fs';
const dir='design/automation/mobile-m2-07-12/';
const req=JSON.parse(fs.readFileSync(dir+'build-request.json')).arguments.commands;
const results=JSON.parse(JSON.parse(fs.readFileSync(dir+'build-results.json'))[0].content[0].text);
const ids={};req.forEach((c,i)=>{if(c.as)ids[c.as]=results[i].id});
function actual(x){if(typeof x==='string'&&ids[x]!==undefined)return ids[x];if(Array.isArray(x))return x.map(actual);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,actual(v)]));return x}
const data=actual(JSON.parse(fs.readFileSync(dir+'aliases.json')));data.pages=Object.fromEntries(['componentsPage','mainPage','statesPage','sheetsPage','studiesPage'].map(k=>[k,ids[k]]));data.aliasToId=ids;fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(data,null,2));
console.log(JSON.stringify({pages:data.pages,vars:data.vars,main:data.screens.filter(s=>s.group==='main').map(s=>({number:s.number,id:s.id,root:s.root}))}));
