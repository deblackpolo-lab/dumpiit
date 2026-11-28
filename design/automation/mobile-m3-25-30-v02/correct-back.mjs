import fs from 'node:fs';
const b='design/automation/mobile-m3-25-30-v02/',r=JSON.parse(fs.readFileSync(b+'screen-ids.json')),d=JSON.parse(fs.readFileSync(b+'native-render.json')),commands=[],names=Object.fromEntries(d.variables.variables.map(v=>[v.id,v.name]));
const op={add:'+',multiply:'*',subtract:'-',equals:'==',notEqual:'!=',greater:'>',less:'<',greaterOrEqual:'>=',and:'&&',or:'||'};
function expr(e){if(e.value)return e.value.type==='alias'?names[e.value.value]:JSON.stringify(e.value.value);return e.op.op==='not'?'(!'+expr(e.op.args[0])+')':'('+e.op.args.map(expr).join(' '+op[e.op.op]+' ')+')';}
function action(a){a=structuredClone(a);if(a.expr){a.expression=expr(a.expr);delete a.expr;delete a.value;}if(a.type==='conditional')a.blocks=a.blocks.map(b=>{if(b.condition){b.expression=expr(b.condition);delete b.condition;}b.actions=b.actions.map(action);return b;});return a;}
const old='Change cancelled · original unchanged';
for(const n of Object.values(d.nodes).filter(n=>n.id>=14919)){
 if(n.type==='text'&&n.characters===old)commands.push({command:'node.set',params:{ids:[n.id],props:{characters:'Change cancelled'}}});
 for(const [index,i]of (n.interactions??[]).entries()){
  function walk(actions,prefix=[]){actions.forEach((a,j)=>{const path=[...prefix,j];if(a.type==='setVariable'&&a.variable===r.vars.AmendStatus&&a.value===old)commands.push({command:'proto.action.set',params:{id:n.id,index,path,action:{type:'setVariable',variable:r.vars.AmendStatus,value:'Change cancelled'}}});if(a.type==='conditional')a.blocks.forEach((b,k)=>walk(b.actions,[...path,k]));});}walk(i.actions);
 }
}
const back=r.main['27'].actions.back,oldActions=d.nodes[back].interactions[0].actions;
if(oldActions[0].type!=='setVariable'||oldActions[0].variable!==r.vars.AmendDeclined)throw Error('Unexpected Back action');
commands.push({command:'proto.interaction.set',params:{id:back,index:0,actions:oldActions.slice(1).map(action)}});
const entry=r.compatibleLinks.amendment,entryId=typeof entry==='number'?entry:19825;
commands.push({command:'proto.interaction.set',params:{id:entryId,index:0,actions:[{type:'setVariable',variable:r.vars.AmendDeclined,value:false},...d.nodes[entryId].interactions[0].actions.map(action)]}});
for(const s of r.screens)if(s.f?.AmendStatus===old)s.f.AmendStatus='Change cancelled';
fs.writeFileSync(b+'screen-ids.json',JSON.stringify(r,null,2));fs.writeFileSync(b+'correct-back-request.json',JSON.stringify({document:r.documentPath,label:'Preserve amendment draft on Back and fit cancelled state label',commands}));console.log({commands:commands.length,back,entryId});
