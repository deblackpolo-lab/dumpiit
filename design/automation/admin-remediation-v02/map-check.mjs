import fs from'node:fs';import{readNative}from'../admin-acceptance/archive.mjs';
const p='design/automation/admin-remediation-v02/',s=JSON.parse(fs.readFileSync(p+'payload.json')),d=readNative('design/checkpoints/admin-acceptance-v02/imported-before-remediation.figcraft'),r=JSON.parse(fs.readFileSync(p+'import-result.json'));
const src=Object.values(s.nodes).filter(n=>n.type!=='page'),act=Object.values(d.nodes).filter(n=>n.type!=='page'),map={},mismatch=[];
src.forEach((n,i)=>{const b=act[i];map[n.id]=b.id;if(n.name!==b.name||n.type!==b.type)mismatch.push([n.id,b.id,n.name,b.name]);});s.pages.forEach((id,i)=>map[id]=r.pages[i]);
function tree(doc,id,depth=0){let n=doc.nodes[id];return{id,name:n.name,type:n.type,source:n.source,component:n.component,xy:n.transform?.slice(4),children:depth<3?(n.children||[]).map(x=>tree(doc,x,depth+1)):(n.children||[]).length}}
console.log(JSON.stringify({src:src.length,actual:act.length,mismatch:mismatch.length,examples:mismatch.slice(0,10),source:tree(s,335),actualNode:tree(d,map[335])},null,1));fs.writeFileSync(p+'direct-map.json',JSON.stringify(map));
