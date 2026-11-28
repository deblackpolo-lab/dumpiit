import fs from 'node:fs';const p='design/automation/mobile-m5-52-57/',d=JSON.parse(fs.readFileSync(p+'native-current.json')),m=JSON.parse(fs.readFileSync(p+'model-resolved.json')),map=JSON.parse(fs.readFileSync(p+'refine-resolved.json'));
function resolve(x){if(!x||typeof x!=='object')return x;if(Array.isArray(x))return x.map(resolve);if(x.$ref){let v=map[x.$ref];if(x.field)for(const k of x.field.split('/'))v=v[k];return v.id??v}return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,resolve(v)]))}
const calc=[...m.calc,...resolve(JSON.parse(fs.readFileSync(p+'extra-calc-aliases.json')))];
function inject(xs){return(xs||[]).flatMap(x=>{if(x.type==='conditional')return[{...x,blocks:x.blocks.map(b=>({...b,actions:inject(b.actions)}))}];if(['navigate','openOverlay'].includes(x.type))return[...calc,x];return[x]})}
const commands=[];for(const n of Object.values(d.nodes).filter(n=>n.id>=54489&&n.interactions?.some(i=>i.trigger.type==='onClick'))){commands.push({command:'proto.interaction.clear',params:{ids:[n.id]}});for(const i of n.interactions)commands.push({command:'proto.interaction.add',params:{id:n.id,...i,actions:[...i.actions,...calc]}});}
fs.writeFileSync(p+'refresh-actions.json',JSON.stringify(commands));console.log(JSON.stringify({commands:commands.length}));

