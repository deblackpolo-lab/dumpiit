import fs from 'node:fs';import vm from 'node:vm';
const d='design/automation/admin-b09/';for(const n of ['build-job.json','aliases.json','derivation-stats.json'])fs.copyFileSync(d+n,d+'updated-'+n);
let source=fs.readFileSync(d+'build.mjs','utf8');const calls=fs.readFileSync(d+'refine.mjs','utf8').split('\n').filter(x=>x.startsWith('r('));for(const line of calls.reverse())vm.runInNewContext(line,{r:(a,b)=>{if(!source.includes(b))throw Error('Missing reverse '+b.slice(0,60));source=source.replace(b,a);}});
fs.writeFileSync(d+'original-build.mjs',source);console.log('Recovered original authored alias order without replaying any native edits.');
