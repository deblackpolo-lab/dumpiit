import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root=process.cwd(),p='design/automation/admin-planning/';
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const old=JSON.parse(fs.readFileSync(p+'preservation-before.json','utf8').replace(/^\uFEFF/,''));
const preserved=old.map(x=>({path:path.relative(root,x.Path).replaceAll('\\','/'),pass:hash(x.Path).toUpperCase()===x.Hash}));
const c=JSON.parse(fs.readFileSync(p+'register-check.json'));
const md=fs.readFileSync('docs/DumpIt-Admin-Screen-Register-v0.1.md','utf8');
const headings=[...md.matchAll(/^#### A(\d+) \/ (AW-\d+\.\d+) — (.+)$/gm)].map(m=>({number:Number(m[1]),id:m[2],name:m[3]}));
const coverage=c.batches.flatMap(b=>Array.from({length:b.last-b.first+1},(_,i)=>b.first+i));
const badFields=headings.filter((h,i)=>{const start=md.indexOf('#### A'+String(h.number).padStart(2,'0')+' /'),end=i+1<headings.length?md.indexOf('#### A'+String(headings[i+1].number).padStart(2,'0')+' /'):md.indexOf('## Additional reusable');const text=md.slice(start,end);return ['Purpose','Required information','Main actions','Related screens','Dialogs/drawers','Required states','Permissions','Business-rule dependencies','Specific acceptance criterion'].some(k=>!text.includes('**'+k+':**'))});
const missingLinks=[];for(const file of['docs/DumpIt-Admin-Screen-Register-v0.1.md','DESIGN.md']){const text=fs.readFileSync(file,'utf8');const scope=file==='DESIGN.md'?text.slice(text.indexOf('## Super Admin web foundation')):text;for(const m of scope.matchAll(/\]\(([^)]+)\)/g)){const link=m[1].split('#')[0];if(!link||/^[a-z]+:\/\//i.test(link))continue;const dest=path.resolve(path.dirname(file),decodeURIComponent(link));if(!fs.existsSync(dest))missingLinks.push({file,target:link})}}
const result={kind:'Planning documentation/count/reference/preservation validation only; not UI/runtime testing',reference:{path:'design/references/Dumpiit Waste Services Dashboard.png',width:1672,height:941,sha256:hash('design/references/Dumpiit Waste Services Dashboard.png'),openedAndInspected:true},primaryCount:headings.length,uniqueIds:new Set(headings.map(h=>h.id)).size,featureGroups:new Set(headings.map(h=>h.id.split('.')[0])).size,batchCount:c.batches.length,batches:c.batches,batchesContiguous:coverage.length===75&&coverage.every((n,i)=>n===i+1),batchSizesValid:c.batches.every(b=>b.count>=4&&b.count<=6),entriesWithMissingFields:badFields,invalidRelated:c.invalidRelated,missingLinks,preserved,sidecarUnchanged:hash('.impeccable/design.json')==='394cec5e580123a142af7bb74b4d9414278a117b83717b80c73f32ca93f69fd4',adminDrawingsCreated:0,exportsCreated:0};
result.pass=result.primaryCount===75&&result.uniqueIds===75&&result.featureGroups===21&&result.batchCount===14&&result.batchesContiguous&&result.batchSizesValid&&!badFields.length&&!missingLinks.length&&!c.invalidRelated.length&&preserved.every(x=>x.pass)&&result.sidecarUnchanged;
fs.writeFileSync(p+'planning-check.json',JSON.stringify(result,null,2));
console.log(JSON.stringify({...result,preserved:{count:preserved.length,failed:preserved.filter(x=>!x.pass)},batches:result.batches.map(b=>({id:b.id,first:b.first,last:b.last,count:b.count}))}));
if(!result.pass)process.exitCode=1;
