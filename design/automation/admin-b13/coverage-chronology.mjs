import fs from 'node:fs';
import {connect} from '../admin-b02/transport.mjs';
const p='design/automation/admin-b13/',m=JSON.parse(fs.readFileSync(p+'model.json')),t=JSON.parse(fs.readFileSync(p+'bounded-trees.json'));
const walk=n=>[n,...(n.children||[]).flatMap(walk)],nodes=[...new Map(Object.values(t).flatMap(walk).map(n=>[n.id,n])).values()],commands=[];
for(const n of nodes)for(let index=0;index<(n.interactions||[]).length;index++){
  const original=JSON.stringify(n.interactions[index].actions),updated=original.replaceAll('18 Feb 15:00 · Overdue staff follow-up','19 Feb 13:15 · Overdue staff follow-up').replaceAll('18 February 2027 · 15:00 · Overdue as of 19 February 13:30','19 February 2027 · 13:15 · Overdue as of 19 February 13:30');
  if(original!==updated)commands.push({command:'proto.interaction.set',params:{id:n.id,index,actions:JSON.parse(updated)}});
}
if(!commands.length)throw Error('No pre-correction chronology found; inspect before repeating');
const c=await connect();async function call(name,args){const r=await c.rpc('tools/call',{name,arguments:args});if(r.isError)throw Error(r.content[0].text);return JSON.parse(r.content[0].text)}
try{
  for(let i=0;i<commands.length;i+=8)await call('batch',{document:m.document,label:'B13 F1 recorded follow-up chronology '+i,onError:'abort',commands:commands.slice(i,i+8)});
  const ids=[...new Set(commands.map(x=>x.params.id))],ix=new Map(nodes.map(n=>[n.id,n]));
  for(let i=0;i<ids.length;i+=6){const ns=await call('batch',{document:m.document,commands:ids.slice(i,i+6).map(id=>({command:'node.get',params:{id,fields:['interactions']}})),onError:'abort'});ns.forEach((n,j)=>ix.get(ids[i+j]).interactions=n.interactions)}
  fs.writeFileSync(p+'bounded-trees.json',JSON.stringify(t));
  const evidence={changedCallbacks:commands.length,actualReadback:true,caseReported:'2027-02-19T13:00:00Z',staffFollowup:'2027-02-19T13:15:00Z',fixtureClock:'2027-02-19T13:30:00Z',policyDeadline:false};
  fs.writeFileSync(p+'coverage-chronology.json',JSON.stringify(evidence,null,2));console.log(JSON.stringify(evidence));
}finally{c.close()}
