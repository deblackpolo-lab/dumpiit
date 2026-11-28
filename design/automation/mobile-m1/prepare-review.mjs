import {readFile,writeFile,mkdir} from 'node:fs/promises';
const base=new URL('./',import.meta.url);const request=JSON.parse(await readFile(new URL('screens-request.json',base),'utf8'));const result=JSON.parse(JSON.parse(await readFile(new URL('screens-results.json',base),'utf8'))[0].content[0].text);const aliases=JSON.parse(await readFile(new URL('screen-aliases.json',base),'utf8'));
const values={};request.arguments.commands.forEach((c,i)=>{if(c.as)values[c.as]=result[i].id;});
function actual(x){if(typeof x==='string'&&values[x]!==undefined)return values[x];if(Array.isArray(x))return x.map(actual);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,actual(v)]));return x;}
const data=actual(aliases);data.pages={main:values.mainPage,state:values.statePage,compact:values.compactPage};data.nameToId=Object.fromEntries(Object.entries(aliases.names).map(([name,a])=>[name,values[a]]));
await writeFile(new URL('screen-ids.json',base),JSON.stringify(data,null,2));
const root='C:/Users/Nana Kwadwo/Documents/DumpiiT';const output=`${root}/design/exports/mobile-M1-v0.2`;await mkdir(output,{recursive:true});for(const dir of ['states','compact','large-text','review-pass-1'])await mkdir(`${output}/${dir}`,{recursive:true});
const checks=[];
// Success symbols use dark geometry on green; copying the ordinary white icon
// would fail the non-text contrast role on the success fill.
const iconSvg=await readFile(new URL('../../assets/tabler-outline/check.svg',base),'utf8');const d=[...iconSvg.matchAll(/<path[^>]*d="([^"]+)"/g)].map(m=>m[1]).join(' ');
const fix=[];
for(const s of data.screens.filter(s=>s.number==='05')){
 const prefix=aliases.screens.find(a=>values[a.root]===s.root)?.root;
 const badgeAlias=aliases.names[prefix+'/Success check'];if(!badgeAlias)continue;
 const badgeId=values[badgeAlias];const old=values[aliases.names[badgeAlias+'/Check']];
 if(old)fix.push({command:'node.set',params:{ids:[old],props:{visible:false}}});
 fix.push({command:'node.create',params:{type:'vector',parent:badgeId,name:'Tabler check / dark success contrast',path:d,x:8,y:8,props:{fill:'none',stroke:'#070707',strokeWeight:2.5,strokeCap:'round',strokeJoin:'round'},select:false}});
}
checks.push({name:'batch',arguments:{document:2,label:'M1 success symbol contrast',commands:fix}});
checks.push({name:'save_file',arguments:{document:2,path:`${root}/design/DumpIt-mobile-M1-v0.2.figcraft`}});
const fields=['id','name','type','x','y','width','height','absoluteBounds','characters','visible','fontFamily','fontSize','fontStyle','lineHeight','fills','strokeWeight','interactions','pluginData'];
for(const [group,page]of Object.entries(data.pages)){
 checks.push({name:'run_command',arguments:{command:'page.select',params:{id:page}}});
 checks.push({name:'inspect_document',arguments:{depth:7,maxBytes:1800000,fields}});
 if(group==='main')checks.push({name:'screenshot',arguments:{maxSize:2000}});
 if(group==='compact')checks.push({name:'screenshot',arguments:{ids:data.compact.map(s=>s.root),maxSize:1900}});
 const list=group==='main'?data.mains:group==='state'?Object.values(data.variants):[...data.compact,...data.large];
 for(const s of list){const suffix=s.suffix?s.suffix.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-').replace(/-$/,''):'';const sub=group==='main'?'':s.group==='large'?'large-text/':group==='compact'?'compact/':'states/';const file=`${s.number}-${s.id.toLowerCase()}${suffix?'-'+suffix:''}.png`;s.exportPath=`${output}/${sub}${file}`;checks.push({name:'export',arguments:{ids:[s.root],scale:2,path:s.exportPath}});}
}
checks.push({name:'run_command',arguments:{command:'page.select',params:{id:data.pages.main}}});
checks.push({name:'save_file',arguments:{document:2}});
await writeFile(new URL('review-requests.json',base),JSON.stringify(checks,null,2));await writeFile(new URL('screen-ids.json',base),JSON.stringify(data,null,2));console.log(`Prepared ${checks.length} inspection/export requests; six primary frames and additional state/layout evidence.`);
