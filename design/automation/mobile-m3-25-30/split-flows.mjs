import fs from 'node:fs';
const base='design/automation/mobile-m3-25-30/',q=JSON.parse(fs.readFileSync(base+'flows-request.json'));let first=0,bytes=0;const chunks=[];
for(let i=0;i<q.commands.length;i++){bytes+=JSON.stringify(q.commands[i]).length;if(bytes>=18000||i-first>=30||i===q.commands.length-1){const file='flows-chunk-'+chunks.length+'.json';fs.writeFileSync(base+file,JSON.stringify({...q,label:q.label+' · '+(chunks.length+1),commands:q.commands.slice(first,i+1)}));chunks.push({file,first,end:i});first=i+1;bytes=0;}}
fs.writeFileSync(base+'flows-chunks.json',JSON.stringify(chunks));console.log({chunks:chunks.length,commands:q.commands.length});
