import fs from 'node:fs';
const dir='design/automation/mobile-m2-07-12/',d=JSON.parse(fs.readFileSync(dir+'screen-ids.json'));
const req=JSON.parse(fs.readFileSync(dir+'flows-sheets-request.json')).arguments.commands;
const res=JSON.parse(JSON.parse(fs.readFileSync(dir+'flows-sheets-results.json'))[0].content[0].text),ids={};req.forEach((c,i)=>{if(c.as)ids[c.as]=res[i].id});
function actual(x){if(typeof x==='string'&&ids[x]!==undefined)return ids[x];if(Array.isArray(x))return x.map(actual);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,actual(v)]));return x}
const e=actual(JSON.parse(fs.readFileSync(dir+'extension-aliases.json')));d.screens.push(...e.extras);d.state=e.state;d.sheets=e.sheets;d.bounds=e.bounds;d.gallery=e.gallery;d.keyboard=e.keys;d.notes=e.notes;d.extensionAliasToId=ids;fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(d,null,2));console.log(JSON.stringify({screens:d.screens.length,sheets:Object.keys(d.sheets).length,boundaries:Object.keys(d.bounds).length}));
