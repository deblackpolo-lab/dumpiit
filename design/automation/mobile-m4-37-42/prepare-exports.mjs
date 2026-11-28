import fs from 'node:fs';
const dir='design/automation/mobile-m4-37-42/',a=JSON.parse(fs.readFileSync(dir+'refine-aliases.json'));
function res(x){if(typeof x==='string'&&a[x]?.id!==undefined)return a[x].id;if(Array.isArray(x))return x.map(res);if(x&&typeof x==='object'){if(x.$ref){let z=a[x.$ref];for(const k of(x.field??'id').split('/'))z=z[k];return z;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,res(v)]));}return x;}
const r=res(JSON.parse(fs.readFileSync(dir+'refine-registry-alias.json')));fs.writeFileSync(dir+'screen-ids.json',JSON.stringify(r));
const prefix='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/exports/mobile-M4-37-42-v0.1/',request=[];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function exp(ids,path,scale=2){fs.mkdirSync(path.includes('/')?prefix+path.slice(0,path.lastIndexOf('/')):prefix,{recursive:true});request.push({ids:Array.isArray(ids)?ids:[ids],path:prefix+path,scale});}
for(const s of r.screens){if(s.group==='main')exp(s.root,s.number+'-primary.png');else if(s.group!=='overview')exp(s.root,s.group+'/'+s.number+'-'+slug(s.variant)+'.png');}
for(const s of r.full)exp(s.root,'focused/'+s.number+'-'+s.group+'-full.png',1);
exp(r.screens.filter(s=>s.group==='overview').map(s=>s.root),'M4-37-42-six-screen-overview.png',1);
for(const s of r.sheets)exp(s.root,(s.family?'sheets/':'boundaries/')+slug(s.name)+'.png',1);
exp(r.keyboard.root,'compact/40-ime-avoidance-study.png',2);
fs.writeFileSync(dir+'export-request.json',JSON.stringify(request));console.log(JSON.stringify({exports:request.length,mains:r.main,full:r.full.slice(0,3)}));

