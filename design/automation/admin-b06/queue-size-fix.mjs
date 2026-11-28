import fs from 'node:fs';
const d='design/automation/admin-b06/',m=JSON.parse(fs.readFileSync(d+'model.json')),t=JSON.parse(fs.readFileSync(d+'native-trees.json')),walk=n=>[n,...(n.children||[]).flatMap(walk)],commands=[];
for(const s of m.screens.filter(s=>s.num===30))for(const n of walk(t['30-'+s.w]).filter(n=>n.name==='Linked record identity'))commands.push({command:'node.set',params:{ids:[n.id],props:{characters:n.characters+' · Medium'}}});
const captures=JSON.parse(fs.readFileSync(d+'capture-jobs.json')),base=JSON.parse(fs.readFileSync(d+'finish-capture-job.json'))[0],jobs=[{name:'batch',arguments:{document:m.document,label:'B06 coverage correction · explicit queue bin sizes',onError:'abort',commands},out:d+'queue-size-fix-result.json'}];
for(let i=0;i<captures.length;i++)if(captures[i].name==='export'&&/\/A30(?:-1366|-1024)?\.png$/.test(captures[i].arguments.path))jobs.push(captures[i-1],captures[i]);
jobs.push(base);
fs.writeFileSync(d+'queue-size-fix-job.json',JSON.stringify(jobs));console.log(JSON.stringify({labels:commands.length,exports:jobs.filter(j=>j.name==='export').length}));
