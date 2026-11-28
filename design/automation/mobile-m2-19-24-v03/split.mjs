import fs from 'node:fs';
const base='design/automation/mobile-m2-19-24-v03/',q=JSON.parse(fs.readFileSync(base+'refine-request.json')),last={};
function refs(x,i){if(!x||typeof x!=='object')return;if(x.$ref)last[x.$ref]=i;for(const v of Object.values(x))refs(v,i);}
q.commands.forEach(refs);
let start=0,aliases=[],bytes=0;const chunks=[];
for(let i=0;i<q.commands.length;i++){
 const c=q.commands[i];bytes+=JSON.stringify(c).length;if(c.as)aliases.push(c.as);
 if(((i-start>=59||bytes>=18000)&&aliases.every(k=>(last[k]??i)<=i))||i===q.commands.length-1){
  const file='refine-chunk-'+chunks.length+'.json';
  fs.writeFileSync(base+file,JSON.stringify({...q,commands:q.commands.slice(start,i+1),label:q.label+' · '+(chunks.length+1)}));
  chunks.push({file,start,end:i,commands:i-start+1,bytes:fs.statSync(base+file).size});start=i+1;aliases=[];bytes=0;
 }
}
fs.writeFileSync(base+'refine-chunks.json',JSON.stringify(chunks));console.log(JSON.stringify({chunks:chunks.length,largest:Math.max(...chunks.map(c=>c.bytes))}));
