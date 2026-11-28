import fs from 'node:fs';import crypto from 'node:crypto';
const d='design/automation/admin-b09/',hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
fs.mkdirSync(d,{recursive:true});fs.mkdirSync(d+'b08-evidence',{recursive:true});
const files=[];function walk(p){for(const n of fs.readdirSync(p,{withFileTypes:true})){const q=p+'/'+n.name;n.isDirectory()?walk(q):files.push(q);}}
for(const p of ['design/assets','design/references','design/exports'])walk(p);
for(const n of fs.readdirSync('design'))if(n.endsWith('.figcraft'))files.push('design/'+n);
files.push('DESIGN.md','.impeccable/design.json');
fs.writeFileSync(d+'preservation-before.json',JSON.stringify(files.map(path=>({path,sha256:hash(path)})),null,2));
const source='design/DumpIt-Admin-B08-A40-45-v0.2.figcraft',target='design/DumpIt-Admin-B09-A46-49-v0.1.figcraft';
fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
fs.writeFileSync(d+'model.json',JSON.stringify({source,sourceSHA256:hash(source),outputPath:target},null,2));
fs.mkdirSync('design/exports/admin-B09-v0.1',{recursive:true});fs.mkdirSync('.impeccable/review/admin-b09',{recursive:true});
console.log(JSON.stringify({preserved:files.length,source,target}));
