import fs from 'node:fs';
const b='design/automation/mobile-m2-19-24-v03/',r=JSON.parse(fs.readFileSync(b+'screen-ids-pending.json')),chunks=JSON.parse(fs.readFileSync(b+'refine-chunks.json')),aliases={};
for(let i=0;i<chunks.length;i++){
 const q=JSON.parse(fs.readFileSync(b+chunks[i].file)),z=JSON.parse(fs.readFileSync(b+'refine-chunk-'+i+'-results.json'));
 if(z.isError)throw Error('Failed chunk '+i);
 const results=JSON.parse(z.content.filter(c=>c.type==='text').map(c=>c.text).join(''));
 q.commands.forEach((c,k)=>{if(c.as)aliases[c.as]=results[k];});
}
function resolve(x){if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref){let v=aliases[x.$ref];if(!v)throw Error('Unresolved alias '+x.$ref);if(x.field)for(const k of x.field.split('/'))v=v[k];else v=v.id;return v;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return x;}
const out=resolve(r);out.documentPath='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.3.figcraft';fs.writeFileSync(b+'screen-ids.json',JSON.stringify(out,null,2));
const d=JSON.parse(fs.readFileSync(b+'native-layout.json'));
const desc=id=>[d.nodes[id],...(d.nodes[id]?.children??[]).flatMap(desc)].filter(Boolean);
for(const id of ['20','21','23','24']){
 const s=out.main[id],nodes=desc(s.root),body=d.nodes[s.body];console.log(JSON.stringify({screen:id,root:s.root,viewport:d.nodes[s.viewport]?.height,bodyHeight:body?.height,bodyY:body?.transform?.[5],groups:body?.children.filter(k=>d.nodes[k].visible!==false).map(k=>({id:k,name:d.nodes[k].name,y:d.nodes[k].transform?.[5],h:d.nodes[k].height}))}));
 if(id==='24'){const receipt=nodes.find(n=>n.name==='Receipt and payment details');console.log('Receipt',receipt.id,receipt.transform,receipt.height);}
}
console.log('Materialized',Object.keys(aliases).length,'native nodes',Object.keys(d.nodes).length);
