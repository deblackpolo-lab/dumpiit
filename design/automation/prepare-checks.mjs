import {readFile,writeFile} from 'node:fs/promises';
const aliases=JSON.parse(await readFile(new URL('./design-aliases.json',import.meta.url),'utf8'));
const build=JSON.parse(await readFile(new URL('./build-requests.json',import.meta.url),'utf8'));
const result=JSON.parse(await readFile(new URL('./build-results.json',import.meta.url),'utf8'));
const steps=JSON.parse(result[0].content.find(x=>x.type==='text').text);
const values={};build.arguments.commands.forEach((c,i)=>{if(c.as)values[c.as]=steps[i].id;});
const ids=Object.fromEntries(Object.entries(aliases).map(([name,key])=>[name,values[key]]));
await writeFile(new URL('./design-ids.json',import.meta.url),JSON.stringify(ids,null,2));
const root='C:/Users/Nana Kwadwo/Documents/DumpiiT';
const checks=[{name:'inspect_document',arguments:{depth:6,maxBytes:500000,fields:['id','name','type','x','y','width','height','absoluteBounds','characters','fontSize','fontFamily','fontStyle','fills','interactions','styles']}}];
for(const [name,file] of [
 ['CU-01 · Customer home','customer-home'],['DR-04 · Assigned collection task','driver-task'],['AW-03 · Bookings and internal assignment','admin-bookings'],['BK-01 · Start pickup — representative destination','customer-booking-entry'],['AW-04 · Assign booking dialog','admin-assignment'],['Foundations · Review tokens and reusable controls','foundations']
]) checks.push({name:'export',arguments:{ids:[ids[name]],format:'png',scale:2,path:`${root}/design/exports/${file}.png`}});
checks.push({name:'export',arguments:{ids:[ids['Customer/Next collection/Illustration']],format:'svg',path:`${root}/design/assets/collection-worker.svg`}});
// The worker frame's name is based on the customer root, not the card.
checks[checks.length-1].arguments.ids=[ids['CU-01 · Customer home/Illustration']];
checks.push({name:'screenshot',arguments:{ids:[ids['CU-01 · Customer home'],ids['DR-04 · Assigned collection task'],ids['AW-03 · Bookings and internal assignment']],maxSize:1800}});
await writeFile(new URL('./check-requests.json',import.meta.url),JSON.stringify(checks,null,2));
console.log(JSON.stringify({frames:Object.entries(ids).filter(([n])=>n.includes(' · ')),nodeCount:Object.keys(ids).length}));
