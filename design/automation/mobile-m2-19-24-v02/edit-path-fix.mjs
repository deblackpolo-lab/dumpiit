import fs from 'node:fs';
const dir='design/automation/mobile-m2-19-24-v02/',r=JSON.parse(fs.readFileSync(dir+'screen-ids.json')),q=JSON.parse(fs.readFileSync(dir+'refine-request.json')).arguments.commands,z=JSON.parse(JSON.parse(fs.readFileSync(dir+'refine-results.json'))[0].content[0].text),aliases={};q.forEach((c,i)=>{if(c.as)aliases[c.as]=z[i];});
function resolve(x){if(Array.isArray(x))return x.map(resolve);if(x&&typeof x==='object'){if(x.$ref){let a=aliases[x.$ref];if(x.field)for(const k of x.field.split('/'))a=a[k];else a=a.id;return a;}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]));}return x;}
const commands=[];let flags=0,grammar=0;
for(const c of q.filter(c=>['proto.interaction.add','proto.interaction.set'].includes(c.command))){const p=resolve(c.params);let changed=false;
 const walk=list=>list.map(a=>{const n=structuredClone(a);if(n.blocks)for(const b of n.blocks)b.actions=walk(b.actions);if(p.id===r.old.state.main13.actions.next&&n.type==='setVariable'&&n.variable===r.vars.Editing&&n.value===false){n.value=true;flags++;changed=true;}
  if(n.type==='setVariable'&&n.variable===r.vars.WashingText&&n.expression?.includes('bin(s)')){grammar++;changed=true;return{type:'conditional',blocks:[{expression:'bkWashCount == 1',actions:[{type:'setVariable',variable:r.vars.WashingText,expression:"'1 bin · GH₵' + bkWashFee"}]},{actions:[{type:'setVariable',variable:r.vars.WashingText,expression:"'' + bkWashCount + ' bins · GH₵' + bkWashFee"}]}]};}return n;});
 p.actions=walk(p.actions);if(changed)commands.push({command:'proto.interaction.set',params:{...p,index:0}});
}
if(flags!==1)throw Error('Unexpected editing-flag count '+flags);
const file='C:/Users/Nana Kwadwo/Documents/DumpiiT/design/DumpIt-mobile-M2-19-24-v0.2.figcraft';fs.writeFileSync(dir+'edit-path-fix-request.json',JSON.stringify([{name:'batch',arguments:{document:file,label:'Playback fix · retain edit context through bins and waste; singular washing quantity',commands}},{name:'save_file',arguments:{document:file,path:file}}],null,2));console.log({commands:commands.length,flags,grammar});
