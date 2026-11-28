import fs from 'node:fs';import{d,walk,old}from './common.mjs';
const mode=process.argv[2];
if(mode==='links')for(const n of Object.values(d.nodes)){const s=JSON.stringify(n.interactions||[]);if(s.includes('COL-FEB-02')&&s.includes('"dest":8998'))console.log(n.id,n.name,s.length)}
if(mode==='actions')for(const id of process.argv.slice(3).map(Number))console.log(id,JSON.stringify(old(id)));
if(mode==='nodes')for(const id of process.argv.slice(3).map(Number))console.log(JSON.stringify(walk(id).map(n=>({id:n.id,p:n.parent,n:n.name,t:n.characters,b:n.bound,xy:n.transform?.slice(4),sz:[n.width,n.height],font:n.style?.font_size,c:n.component,a:n.interactions?.length}))))
if(mode==='reviews')for(const p of ['design/M1-review.md','design/M2-07-12-review.md','design/M3-31-36-review.md','design/M4-37-42-review.md'])if(fs.existsSync(p))console.log(p+'\n'+fs.readFileSync(p,'utf8').split('\n').slice(0,28).join('\n'));
